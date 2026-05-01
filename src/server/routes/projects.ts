import { Router } from 'express';
import { Project } from '../models/Project';
import { authenticate, authorize, AuthRequest } from '../middleware/auth';

const projectRouter = Router();

// Get all projects the user is part of
projectRouter.get('/', authenticate, async (req: AuthRequest, res) => {
  try {
    const projects = await Project.find({
      $or: [
        { admin: req.user?.id },
        { members: req.user?.id }
      ]
    }).populate('admin', 'name email').populate('members', 'name email');
    res.json(projects);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching projects' });
  }
});

// Create new project (Admin only)
projectRouter.post('/', authenticate, authorize(['Admin']), async (req: AuthRequest, res) => {
  try {
    const { name, description, members } = req.body;
    const project = new Project({
      name,
      description,
      admin: req.user?.id,
      members: members || []
    });
    await project.save();
    res.status(201).json(project);
  } catch (error) {
    res.status(500).json({ message: 'Error creating project' });
  }
});

// Get single project details
projectRouter.get('/:id', authenticate, async (req: AuthRequest, res) => {
  try {
    const project = await Project.findById(req.params.id)
      .populate('admin', 'name email')
      .populate('members', 'name email');
    
    if (!project) return res.status(404).json({ message: 'Project not found' });
    
    // Check if user has access
    const isMember = project.members.some((m: any) => m._id.toString() === req.user?.id);
    const isAdmin = project.admin._id.toString() === req.user?.id;
    
    if (!isMember && !isAdmin) {
      return res.status(403).json({ message: 'Access denied' });
    }

    res.json(project);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching project' });
  }
});

export { projectRouter };
