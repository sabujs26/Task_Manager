const { successResponse, errorResponse } = require('../helpers/responsehelper');
const { validateTask } = require('../helpers/validationHelper');

let tasks = [];
let nextId = 1;

exports.getAllTasks = (req, res) => {
  return successResponse(res, tasks, "All tasks fetched");
};

exports.getTaskById = (req, res) => {
  const task = tasks.find(t => t.id === parseInt(req.params.id));
  if (!task) return errorResponse(res, "Task not found", 404);
  return successResponse(res, task, "Task fetched successfully");
};

exports.createTask = (req, res) => {
  const { title, description, status } = req.body;

  const error = validateTask({ title, description, status });
  if (error) return errorResponse(res, error, 400);

  const task = {
    id: nextId++,
    title,
    description: description || '',
    status: status || 'To Do'
  };

  tasks.push(task);
  return successResponse(res, task, "Task created successfully");
};

exports.updateTask = (req, res) => {
  const task = tasks.find(t => t.id === parseInt(req.params.id));
  if (!task) return errorResponse(res, "Task not found", 404);

  const { title, description, status } = req.body;

  const error = validateTask({ title: title || task.title, description, status: status || task.status });
  if (error) return errorResponse(res, error, 400);

  if (title) task.title = title;
  if (description) task.description = description;
  if (status) task.status = status;

  return successResponse(res, task, "Task updated successfully");
};

exports.deleteTask = (req, res) => {
  const index = tasks.findIndex(t => t.id === parseInt(req.params.id));
  if (index === -1) return errorResponse(res, "Task not found", 404);

  tasks.splice(index, 1);
  return successResponse(res, null, "Task deleted successfully");
};
