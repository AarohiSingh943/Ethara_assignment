import { Router } from 'express';
import { Task } from '../models/Task';
import { authenticate, authorize, AuthRequest } from '../middleware/auth';

const taskRouter = Router();

// Get tasks for a project
taskRouter.get('/project/:projectId', authenticate, async (req: AuthRequest, res) => {
  try {
    const tasks = await Task.find({ project: req.params.projectId })
      .populate('assignedTo', 'name email')
      .populate('creator', 'name email');
    res.json(tasks);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching tasks' });
  }
});

// Create new task
taskRouter.post('/', authenticate, authorize(['Admin']), async (req: AuthRequest, res) => {
  try {
    const { title, description, status, priority, dueDate, project, assignedTo } = req.body;
    const task = new Task({
      title,
      description,
      status,
      priority,
      dueDate,
      project,
      assignedTo,
      creator: req.user?.id
    });
    await task.save();
    res.status(201).json(task);
  } catch (error) {
    res.status(500).json({ message: 'Error creating task' });
  }
});

// Update task status (Admin and Assigned User)
taskRouter.patch('/:id', authenticate, async (req: AuthRequest, res) => {
  try {
    const { status } = req.body;
    const task = await Task.findById(req.params.id);
    if (!task) return res.status(404).json({ message: 'Task not found' });

    // Permissions: Admin or the user the task is assigned to
    const isAdmin = req.user?.role === 'Admin';
    const isAssigned = task.assignedTo?.toString() === req.user?.id;

    if (!isAdmin && !isAssigned) {
      return res.status(403).json({ message: 'Not authorized to update this task' });
    }

    task.status = status;
    await task.save();
    res.json(task);
  } catch (error) {
    res.status(500).json({ message: 'Error updating task' });
  }
});

export { taskRouter };
