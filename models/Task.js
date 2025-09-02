const mongoose = require("mongoose");
const validator = require("validator");
const { required } = require("yargs");

const TaskSchema = mongoose.Schema({
  date: {
    type: Date,
    required: true,
  },
  name: {
    type: String,
    require: true,
  },
  phone: {
    type: String,
    required: true,
  },
  problem: {
    type: String,
    required: false,
  },
});

const Task = mongoose.model("Task", TaskSchema);

module.exports = Task;
