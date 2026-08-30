const db = require('../config/db');

// 1. GET /api/workspace/organizations
const getOrganizations = async (req, res, next) => {
  try {
    if (db.getIsConnected()) {
      const result = await db.query(
        'SELECT id, name, code, address, city, state FROM organizations WHERE is_active = TRUE ORDER BY id ASC'
      );
      return res.status(200).json({
        success: true,
        data: result.rows,
      });
    }

    return res.status(200).json({
      success: true,
      data: db.inMemoryStore.organizations,
    });
  } catch (error) {
    next(error);
  }
};

// 2. GET /api/workspace/branches
const getBranches = async (req, res, next) => {
  try {
    const { organizationId } = req.query;

    if (db.getIsConnected()) {
      let queryText = 'SELECT id, organization_id, name, code, location FROM branches WHERE is_active = TRUE';
      const params = [];

      if (organizationId) {
        queryText += ' AND organization_id = $1';
        params.push(organizationId);
      }

      queryText += ' ORDER BY id ASC';
      const result = await db.query(queryText, params);

      return res.status(200).json({
        success: true,
        data: result.rows,
      });
    }

    let branches = db.inMemoryStore.branches;
    if (organizationId) {
      branches = branches.filter((b) => b.organization_id === parseInt(organizationId, 10));
    }

    return res.status(200).json({
      success: true,
      data: branches,
    });
  } catch (error) {
    next(error);
  }
};

// 3. GET /api/workspace/departments
const getDepartments = async (req, res, next) => {
  try {
    const { branchId } = req.query;

    if (db.getIsConnected()) {
      let queryText = 'SELECT id, branch_id, name, code, intake_capacity FROM departments WHERE is_active = TRUE';
      const params = [];

      if (branchId) {
        queryText += ' AND branch_id = $1';
        params.push(branchId);
      }

      queryText += ' ORDER BY id ASC';
      const result = await db.query(queryText, params);

      return res.status(200).json({
        success: true,
        data: result.rows,
      });
    }

    let departments = db.inMemoryStore.departments;
    if (branchId) {
      departments = departments.filter((d) => d.branch_id === parseInt(branchId, 10));
    }

    return res.status(200).json({
      success: true,
      data: departments,
    });
  } catch (error) {
    next(error);
  }
};

// 4. GET /api/workspace/academic-years
const getAcademicYears = async (req, res, next) => {
  try {
    if (db.getIsConnected()) {
      const result = await db.query(
        'SELECT id, year_code, is_active, start_date, end_date FROM academic_years ORDER BY year_code DESC'
      );
      return res.status(200).json({
        success: true,
        data: result.rows,
      });
    }

    return res.status(200).json({
      success: true,
      data: db.inMemoryStore.academic_years,
    });
  } catch (error) {
    next(error);
  }
};

// 5. POST /api/workspace/select
const selectWorkspace = async (req, res, next) => {
  try {
    const { organization, branch, department, academicYear } = req.body;

    if (!branch || !department || !academicYear) {
      return res.status(400).json({
        success: false,
        message: 'Branch, department, and academic year are required to select a workspace.',
      });
    }

    const selectedWorkspace = {
      organization: organization || 'Flora Institute of Technology, Pune',
      branch,
      department,
      academicYear,
      timestamp: new Date().toISOString(),
    };

    // If authenticated user is present, associate workspace context
    if (req.user) {
      selectedWorkspace.userId = req.user.id;
      db.inMemoryStore.user_workspaces[req.user.id] = selectedWorkspace;
    }

    return res.status(200).json({
      success: true,
      message: 'Workspace context initialized successfully.',
      data: {
        workspace: selectedWorkspace,
      },
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getOrganizations,
  getBranches,
  getDepartments,
  getAcademicYears,
  selectWorkspace,
};
