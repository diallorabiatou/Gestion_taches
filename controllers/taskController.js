const Task = require('../models/Task');
const paginate = require('../utils/paginate');

// Create task
exports.createTask = async (req, res) => {
  try {
    const data = req.body;
    const task = await Task.create(data);
    res.status(201).json(task);
  } catch (err) {
    res.status(500).json({ erreur: err.message });
  }
};

// Update task
exports.updateTask = async (req, res) => {
  try {
    const task = await Task.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!task) return res.status(404).json({ erreur: 'Tâche introuvable' });
    res.json(task);
  } catch (err) {
    res.status(500).json({ erreur: err.message });
  }
};

// Delete task
exports.deleteTask = async (req, res) => {
  try {
    const task = await Task.findByIdAndDelete(req.params.id);
    if (!task) return res.status(404).json({ erreur: 'Tâche introuvable' });
    res.json({ message: 'Tâche supprimée' });
  } catch (err) {
    res.status(500).json({ erreur: err.message });
  }
};

// Get tasks with pagination and filters
exports.getTasks = async (req, res) => {
  try {
    const { page = 1, limit = 10, priority, status, assignedTo, sortBy } = req.query;
    const { skip, limit: lim } = paginate(null, { page, limit });

    const filter = {};
    if (priority) filter.priority = priority; // 'high' | 'medium' | 'low'
    if (status) filter.status = status; // 'todo' | 'in_progress' | 'done'
    if (assignedTo) filter.assignedTo = assignedTo; // user id

    let query = Task.find(filter).populate('assignedTo', '-password');
    if (sortBy) {
      const sort = {};
      // ex: sortBy=createdAt:desc or sortBy=priority:asc
      const [field, order] = sortBy.split(':');
      sort[field] = order === 'desc' ? -1 : 1;
      query = query.sort(sort);
    } else {
      query = query.sort({ createdAt: -1 });
    }

    const total = await Task.countDocuments(filter);
    const tasks = await query.skip(skip).limit(lim);

    res.json({ total, page: parseInt(page, 10), limit: lim, tasks });
  } catch (err) {
    res.status(500).json({ erreur: err.message });
  }
};

// Get single task
exports.getTask = async (req, res) => {
  try {
    const task = await Task.findById(req.params.id).populate('assignedTo', '-password');
    if (!task) return res.status(404).json({ erreur: 'Tâche introuvable' });
    res.json(task);
  } catch (err) {
    res.status(500).json({ erreur: err.message });
  }
};