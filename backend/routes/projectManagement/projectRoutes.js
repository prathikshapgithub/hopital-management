import express from 'express';
import {
  createProject,
  getAllProjects,
  getProjectByKey,
  updateProject,
  deleteProject,
  getProjectStats,
  addProjectMember,
  removeProjectMember
} from '../../controllers/projectManagement/ProjectController.js';

const router = express.Router();

// Create a new project
router.post('/', createProject);

// Get all projects
router.get('/', getAllProjects);

// Get project by key
router.get('/:key', getProjectByKey);

// Update project
router.put('/:key', updateProject);

// Delete project
router.delete('/:key', deleteProject);

// Get project statistics
router.get('/:key/stats', getProjectStats);

// Add member to project
router.post('/:key/members', addProjectMember);

// Remove member from project
router.delete('/:key/members/:memberId', removeProjectMember);

export default router; 