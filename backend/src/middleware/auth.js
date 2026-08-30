const jwt = require('jsonwebtoken');
const config = require('../config/env');
const db = require('../config/db');

// Authentication Middleware: Validates JWT token from Bearer header
const authMiddleware = async (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return res.status(401).json({
        success: false,
        message: 'Authentication required. Please provide a valid Bearer token.',
      });
    }

    const token = authHeader.split(' ')[1];
    if (!token) {
      return res.status(401).json({
        success: false,
        message: 'Authentication token missing.',
      });
    }

    // Verify token
    let decoded;
    try {
      decoded = jwt.verify(token, config.JWT_SECRET);
    } catch (err) {
      if (err.name === 'TokenExpiredError') {
        return res.status(401).json({
          success: false,
          message: 'Your session has expired. Please log in again.',
        });
      }
      return res.status(401).json({
        success: false,
        message: 'Invalid authentication token.',
      });
    }

    // Find user in database or fallback in-memory store
    if (db.getIsConnected()) {
      const userRes = await db.query(
        `SELECT u.id, u.full_name, u.email, u.mobile, u.account_type, u.is_active,
                ARRAY_AGG(r.name) FILTER (WHERE r.name IS NOT NULL) AS roles
         FROM users u
         LEFT JOIN user_roles ur ON u.id = ur.user_id
         LEFT JOIN roles r ON ur.role_id = r.id
         WHERE u.id = $1
         GROUP BY u.id`,
        [decoded.id]
      );

      if (!userRes || userRes.rows.length === 0 || !userRes.rows[0].is_active) {
        return res.status(401).json({
          success: false,
          message: 'User account not found or deactivated.',
        });
      }

      req.user = userRes.rows[0];
    } else {
      const user = db.inMemoryStore.users.find((u) => u.id === decoded.id && u.is_active);
      if (!user) {
        return res.status(401).json({
          success: false,
          message: 'User account not found or deactivated.',
        });
      }
      req.user = {
        id: user.id,
        full_name: user.full_name,
        email: user.email,
        mobile: user.mobile,
        account_type: user.account_type,
        roles: user.roles || [user.account_type],
        is_active: user.is_active,
      };
    }

    next();
  } catch (error) {
    console.error('[Auth Middleware Error]:', error);
    return res.status(500).json({
      success: false,
      message: 'Internal server error during authentication.',
    });
  }
};

// RBAC Role Authorization Middleware
const requireRoles = (...allowedRoles) => {
  return (req, res, next) => {
    if (!req.user) {
      return res.status(401).json({
        success: false,
        message: 'Unauthorized access.',
      });
    }

    const userRoles = req.user.roles || [req.user.account_type];
    const hasRole = allowedRoles.some((role) =>
      userRoles.map((r) => r.toLowerCase()).includes(role.toLowerCase())
    );

    // Super Admin or Organization Head has universal operational access
    const isSuperPrivileged = userRoles.some((r) =>
      ['super admin', 'organization head', 'admin'].includes(r.toLowerCase())
    );

    if (!hasRole && !isSuperPrivileged) {
      return res.status(403).json({
        success: false,
        message: `Forbidden: Requires one of the following roles: [${allowedRoles.join(', ')}]`,
      });
    }

    next();
  };
};

module.exports = {
  authMiddleware,
  requireRoles,
};
