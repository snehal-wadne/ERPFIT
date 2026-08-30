const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const crypto = require('crypto');
const config = require('../config/env');
const db = require('../config/db');

// Helper: Generate JWT Token
const generateToken = (user) => {
  return jwt.sign(
    {
      id: user.id,
      email: user.email,
      accountType: user.account_type,
      roles: user.roles || [user.account_type],
    },
    config.JWT_SECRET,
    { expiresIn: config.JWT_EXPIRES_IN }
  );
};

// 1. POST /api/auth/register
const register = async (req, res, next) => {
  try {
    const { fullName, email, mobile, password, accountType } = req.body;

    // Validation
    if (!fullName || !email || !password || !accountType) {
      return res.status(400).json({
        success: false,
        message: 'Full name, email, password, and account type are required.',
      });
    }

    // Restrict public sign up roles
    const allowedSignupTypes = ['Student', 'Faculty', 'Administrative Staff'];
    if (!allowedSignupTypes.includes(accountType)) {
      return res.status(400).json({
        success: false,
        message: `Account type must be one of: [${allowedSignupTypes.join(', ')}]. Administrative roles are assigned via RBAC.`,
      });
    }

    // Validate email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return res.status(400).json({
        success: false,
        message: 'Please provide a valid email address.',
      });
    }

    // Validate password length
    if (password.length < 6) {
      return res.status(400).json({
        success: false,
        message: 'Password must be at least 6 characters long.',
      });
    }

    // Hash password with bcrypt
    const salt = await bcrypt.genSalt(10);
    const passwordHash = await bcrypt.hash(password, salt);

    if (db.getIsConnected()) {
      // Check existing email in PostgreSQL
      const existing = await db.query('SELECT id FROM users WHERE email = $1', [email.toLowerCase().trim()]);
      if (existing && existing.rows.length > 0) {
        return res.status(409).json({
          success: false,
          message: 'An account with this email address already exists.',
        });
      }

      // Insert new user
      const insertUserRes = await db.query(
        `INSERT INTO users (full_name, email, mobile, password_hash, account_type)
         VALUES ($1, $2, $3, $4, $5)
         RETURNING id, full_name, email, mobile, account_type, is_active, created_at`,
        [fullName.trim(), email.toLowerCase().trim(), mobile ? mobile.trim() : null, passwordHash, accountType]
      );

      const newUser = insertUserRes.rows[0];

      // Assign default role matching account type
      const roleRes = await db.query('SELECT id FROM roles WHERE name = $1', [accountType]);
      if (roleRes && roleRes.rows.length > 0) {
        await db.query('INSERT INTO user_roles (user_id, role_id) VALUES ($1, $2) ON CONFLICT DO NOTHING', [
          newUser.id,
          roleRes.rows[0].id,
        ]);
      }

      newUser.roles = [accountType];
      const token = generateToken(newUser);

      return res.status(201).json({
        success: true,
        message: 'Registration successful! Welcome to Flora Institute of Technology CAS.',
        data: {
          user: {
            id: newUser.id,
            fullName: newUser.full_name,
            email: newUser.email,
            mobile: newUser.mobile,
            accountType: newUser.account_type,
            roles: newUser.roles,
            createdAt: newUser.created_at,
          },
          token,
        },
      });
    } else {
      // In-memory fallback
      const existing = db.inMemoryStore.users.find(
        (u) => u.email.toLowerCase() === email.toLowerCase().trim()
      );

      if (existing) {
        return res.status(409).json({
          success: false,
          message: 'An account with this email address already exists.',
        });
      }

      const newId = db.inMemoryStore.users.length + 1;
      const newUser = {
        id: newId,
        full_name: fullName.trim(),
        email: email.toLowerCase().trim(),
        mobile: mobile ? mobile.trim() : null,
        password_hash: passwordHash,
        account_type: accountType,
        roles: [accountType],
        is_active: true,
        created_at: new Date().toISOString(),
      };

      db.inMemoryStore.users.push(newUser);
      const token = generateToken(newUser);

      return res.status(201).json({
        success: true,
        message: 'Registration successful! Welcome to Flora Institute of Technology CAS.',
        data: {
          user: {
            id: newUser.id,
            fullName: newUser.full_name,
            email: newUser.email,
            mobile: newUser.mobile,
            accountType: newUser.account_type,
            roles: newUser.roles,
            createdAt: newUser.created_at,
          },
          token,
        },
      });
    }
  } catch (error) {
    next(error);
  }
};

// 2. POST /api/auth/login
const login = async (req, res, next) => {
  try {
    const { email, identifier, password } = req.body;
    const userIdentifier = (email || identifier || '').toLowerCase().trim();

    if (!userIdentifier || !password) {
      return res.status(400).json({
        success: false,
        message: 'Email address or ID and password are required.',
      });
    }

    let user = null;

    if (db.getIsConnected()) {
      const userRes = await db.query(
        `SELECT u.id, u.full_name, u.email, u.mobile, u.password_hash, u.account_type, u.is_active,
                ARRAY_AGG(r.name) FILTER (WHERE r.name IS NOT NULL) AS roles
         FROM users u
         LEFT JOIN user_roles ur ON u.id = ur.user_id
         LEFT JOIN roles r ON ur.role_id = r.id
         WHERE LOWER(u.email) = $1
         GROUP BY u.id`,
        [userIdentifier]
      );

      if (userRes && userRes.rows.length > 0) {
        user = userRes.rows[0];
      }
    } else {
      user = db.inMemoryStore.users.find(
        (u) => u.email.toLowerCase() === userIdentifier
      );
    }

    // Check user exists
    if (!user) {
      return res.status(401).json({
        success: false,
        message: 'Invalid credentials. Please check your email/ID and password.',
      });
    }

    if (!user.is_active) {
      return res.status(403).json({
        success: false,
        message: 'Your account has been deactivated. Please contact CAS administration.',
      });
    }

    // Verify password with bcrypt
    const isPasswordValid = await bcrypt.compare(password, user.password_hash);
    if (!isPasswordValid) {
      return res.status(401).json({
        success: false,
        message: 'Invalid credentials. Please check your email/ID and password.',
      });
    }

    const token = generateToken(user);

    return res.status(200).json({
      success: true,
      message: 'Login successful! Welcome back.',
      data: {
        user: {
          id: user.id,
          fullName: user.full_name,
          email: user.email,
          mobile: user.mobile,
          accountType: user.account_type,
          roles: user.roles || [user.account_type],
        },
        token,
      },
    });
  } catch (error) {
    next(error);
  }
};

// 3. POST /api/auth/forgot-password
const forgotPassword = async (req, res, next) => {
  try {
    const { email } = req.body;
    if (!email) {
      return res.status(400).json({
        success: false,
        message: 'Email address is required.',
      });
    }

    const resetToken = crypto.randomBytes(32).toString('hex');
    const resetExpires = new Date(Date.now() + 3600000); // 1 hour

    if (db.getIsConnected()) {
      await db.query(
        'UPDATE users SET reset_password_token = $1, reset_password_expires = $2 WHERE LOWER(email) = $3',
        [resetToken, resetExpires, email.toLowerCase().trim()]
      );
    }

    return res.status(200).json({
      success: true,
      message: 'If that email exists in the CAS directory, a password reset token has been issued.',
      data: {
        resetToken, // Provided for easy API testing in development
        expiresIn: '1 hour',
      },
    });
  } catch (error) {
    next(error);
  }
};

// 4. POST /api/auth/reset-password
const resetPassword = async (req, res, next) => {
  try {
    const { token, newPassword } = req.body;

    if (!token || !newPassword) {
      return res.status(400).json({
        success: false,
        message: 'Reset token and new password are required.',
      });
    }

    if (newPassword.length < 6) {
      return res.status(400).json({
        success: false,
        message: 'New password must be at least 6 characters long.',
      });
    }

    const salt = await bcrypt.genSalt(10);
    const passwordHash = await bcrypt.hash(newPassword, salt);

    if (db.getIsConnected()) {
      const updateRes = await db.query(
        `UPDATE users
         SET password_hash = $1, reset_password_token = NULL, reset_password_expires = NULL, updated_at = NOW()
         WHERE reset_password_token = $2 AND reset_password_expires > NOW()
         RETURNING id, email`,
        [passwordHash, token]
      );

      if (!updateRes || updateRes.rows.length === 0) {
        return res.status(400).json({
          success: false,
          message: 'Invalid or expired password reset token.',
        });
      }
    }

    return res.status(200).json({
      success: true,
      message: 'Password has been successfully updated. You may now login.',
    });
  } catch (error) {
    next(error);
  }
};

// 5. GET /api/auth/me (Protected)
const getMe = async (req, res, next) => {
  try {
    return res.status(200).json({
      success: true,
      data: {
        user: req.user,
      },
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  register,
  login,
  forgotPassword,
  resetPassword,
  getMe,
};
