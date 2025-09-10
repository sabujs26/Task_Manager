exports.validateTask = (task) => {
  if (!task.title) {
    return "Title is required";
  }
  if (task.status && !["To Do", "In Progress", "Completed"].includes(task.status)) {
    return "Invalid status. Allowed: To Do, In Progress, Completed";
  }
  return null; 
};
