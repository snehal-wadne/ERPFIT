const express = require('express');
const router = express.Router();
const workspaceController = require('../controllers/workspaceController');

// Workspace contextual endpoints
router.get('/organizations', workspaceController.getOrganizations);
router.get('/branches', workspaceController.getBranches);
router.get('/departments', workspaceController.getDepartments);
router.get('/academic-years', workspaceController.getAcademicYears);
router.post('/select', workspaceController.selectWorkspace);

module.exports = router;
