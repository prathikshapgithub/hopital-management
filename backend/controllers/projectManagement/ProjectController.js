import Project from '../../models/projectManagement/Project.js';
import Issue from '../../models/projectManagement/Issue.js';
import Board from '../../models/projectManagement/Board.js';
import Sprint from '../../models/projectManagement/Sprint.js';

// Create a new project
export const createProject = async (req, res) => {
  try {
    const {
      name,
      description,
      projectType,
      category,
      lead,
      members,
      settings
    } = req.body;

    // Generate project key
    const key = await Project.generateKey(name);

    // Create project
    const project = new Project({
      key,
      name,
      description,
      projectType,
      category,
      lead,
      members: members || [],
      settings: settings || {}
    });

    await project.save();

    // Create default board for the project
    const board = new Board({
      name: `${name} Board`,
      type: 'Kanban',
      project: project._id
    });
    await board.save();

    res.status(201).json({
      message: 'Project created successfully',
      project: {
        _id: project._id,
        key: project.key,
        name: project.name,
        description: project.description,
        projectType: project.projectType,
        lead: project.lead,
        status: project.status,
        createdAt: project.createdAt
      }
    });
  } catch (error) {
    console.error('Error creating project:', error);
    res.status(500).json({ error: 'Failed to create project' });
  }
};

// Get all projects
export const getAllProjects = async (req, res) => {
  try {
    const { status, lead, page = 1, limit = 10 } = req.query;
    
    const filter = {};
    if (status) filter.status = status;
    if (lead) filter.lead = lead;

    const skip = (page - 1) * limit;
    
    const projects = await Project.find(filter)
      .populate('lead', 'name email')
      .populate('members.user', 'name email')
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(parseInt(limit));

    const total = await Project.countDocuments(filter);

    res.json({
      projects,
      pagination: {
        current: parseInt(page),
        total: Math.ceil(total / limit),
        totalProjects: total
      }
    });
  } catch (error) {
    console.error('Error fetching projects:', error);
    res.status(500).json({ error: 'Failed to fetch projects' });
  }
};

// Get project by key
export const getProjectByKey = async (req, res) => {
  try {
    const { key } = req.params;
    
    const project = await Project.findOne({ key })
      .populate('lead', 'name email')
      .populate('members.user', 'name email')
      .populate('members.userModel', 'name email');

    if (!project) {
      return res.status(404).json({ error: 'Project not found' });
    }

    // Get project statistics
    const boards = await Board.find({ project: project._id, status: 'Active' });
    const activeSprints = await Sprint.find({ project: project._id, status: 'Active' });
    const recentIssues = await Issue.find({ project: project._id })
      .sort({ createdAt: -1 })
      .limit(5)
      .populate('assignee', 'name email');

    res.json({
      project,
      boards,
      activeSprints,
      recentIssues
    });
  } catch (error) {
    console.error('Error fetching project:', error);
    res.status(500).json({ error: 'Failed to fetch project' });
  }
};

// Update project
export const updateProject = async (req, res) => {
  try {
    const { key } = req.params;
    const updateData = req.body;

    const project = await Project.findOne({ key });
    if (!project) {
      return res.status(404).json({ error: 'Project not found' });
    }

    // Update project
    Object.assign(project, updateData);
    await project.save();

    res.json({
      message: 'Project updated successfully',
      project: {
        _id: project._id,
        key: project.key,
        name: project.name,
        description: project.description,
        projectType: project.projectType,
        lead: project.lead,
        status: project.status,
        updatedAt: project.updatedAt
      }
    });
  } catch (error) {
    console.error('Error updating project:', error);
    res.status(500).json({ error: 'Failed to update project' });
  }
};

// Delete project
export const deleteProject = async (req, res) => {
  try {
    const { key } = req.params;

    const project = await Project.findOne({ key });
    if (!project) {
      return res.status(404).json({ error: 'Project not found' });
    }

    // Check if project has issues
    const issueCount = await Issue.countDocuments({ project: project._id });
    if (issueCount > 0) {
      return res.status(400).json({ 
        error: 'Cannot delete project with existing issues. Please delete all issues first.' 
      });
    }

    // Delete related data
    await Board.deleteMany({ project: project._id });
    await Sprint.deleteMany({ project: project._id });

    // Delete project
    await Project.findByIdAndDelete(project._id);

    res.json({ message: 'Project deleted successfully' });
  } catch (error) {
    console.error('Error deleting project:', error);
    res.status(500).json({ error: 'Failed to delete project' });
  }
};

// Get project statistics
export const getProjectStats = async (req, res) => {
  try {
    const { key } = req.params;

    const project = await Project.findOne({ key });
    if (!project) {
      return res.status(404).json({ error: 'Project not found' });
    }

    // Update project statistics
    await project.updateStatistics();

    // Get additional statistics
    const issueStats = await Issue.aggregate([
      { $match: { project: project._id } },
      {
        $group: {
          _id: '$status',
          count: { $sum: 1 },
          storyPoints: { $sum: '$storyPoints' }
        }
      }
    ]);

    const priorityStats = await Issue.aggregate([
      { $match: { project: project._id } },
      {
        $group: {
          _id: '$priority',
          count: { $sum: 1 }
        }
      }
    ]);

    const issueTypeStats = await Issue.aggregate([
      { $match: { project: project._id } },
      {
        $group: {
          _id: '$issueType',
          count: { $sum: 1 }
        }
      }
    ]);

    res.json({
      projectStats: project.statistics,
      issueStats,
      priorityStats,
      issueTypeStats
    });
  } catch (error) {
    console.error('Error fetching project stats:', error);
    res.status(500).json({ error: 'Failed to fetch project statistics' });
  }
};

// Add member to project
export const addProjectMember = async (req, res) => {
  try {
    const { key } = req.params;
    const { userId, userModel, role } = req.body;

    const project = await Project.findOne({ key });
    if (!project) {
      return res.status(404).json({ error: 'Project not found' });
    }

    // Check if user is already a member
    const existingMember = project.members.find(m => 
      m.user.toString() === userId && m.userModel === userModel
    );

    if (existingMember) {
      return res.status(400).json({ error: 'User is already a member of this project' });
    }

    // Add member
    project.members.push({
      user: userId,
      userModel: userModel || 'Admin',
      role: role || 'Developer'
    });

    await project.save();

    res.json({
      message: 'Member added successfully',
      member: project.members[project.members.length - 1]
    });
  } catch (error) {
    console.error('Error adding project member:', error);
    res.status(500).json({ error: 'Failed to add project member' });
  }
};

// Remove member from project
export const removeProjectMember = async (req, res) => {
  try {
    const { key, memberId } = req.params;

    const project = await Project.findOne({ key });
    if (!project) {
      return res.status(404).json({ error: 'Project not found' });
    }

    // Remove member
    project.members = project.members.filter(m => m._id.toString() !== memberId);
    await project.save();

    res.json({ message: 'Member removed successfully' });
  } catch (error) {
    console.error('Error removing project member:', error);
    res.status(500).json({ error: 'Failed to remove project member' });
  }
}; 