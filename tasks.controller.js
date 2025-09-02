const chalk = require("chalk");
const Task = require("./models/Task");

async function addTask(name, phone, problem) {
  const date = new Date();
  await Task.create({ date, name, phone, problem });
  console.log(chalk.bgGreen("Task was added"));
}

async function getTasks() {
  const tasks = await Task.find();

  return tasks;
}

async function editTask(taskData) {
  const result = await Task.updateOne(
    { _id: taskData.id },
    { name: taskData.name },
    { phone: taskData.phone },
    { problem: taskData.problem }
  );

  if (result.matchedCount === 0) {
    throw new Error("No task to edit");
  }
  console.log(chalk.bgGreen(`Task id=${taskData.id} was edited`));
}

async function removeTask(id) {
  const result = await Task.deleteOne({ _id: id });

  if (result.matchedCount === 0) {
    throw new Error("No task to delete");
  }

  console.log(chalk.bgGreen(`Task ${id} was removed`));
}

module.exports = {
  addTask,
  editTask,
  removeTask,
  getTasks,
};
