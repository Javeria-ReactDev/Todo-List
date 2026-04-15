const mongoose = require("mongoose");

const todoSchema = new mongoose.Schema({
     task: {
    type: String,
    },

    done:{
      type: Boolean,
      default: false
    }
})

const todoModel = mongoose.model("todos" , todoSchema);
module.exports = todoModel;