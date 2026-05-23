const Todo = require("../model/todoModel");

// Create task
const createTask = async (req, res) => {
    const { title, description } = req.body; 
    if (!title || !description) {
        return res.status(400).json({ message: "Title and description are required" });
    }

    Todo.create({
        title,
        description
    })

    res.status(201).json({ message: "Task created successfully" });
}


// Get all tasks
const getAllTasks = async (req,res)=>{
    const id = req.params,id;
    const task = await Todo.findById(id);
    if(!task){
           return res.status(404).json({message: "Task not found"});
    }
}

// Get single task






















module.exports = {
    getAllTasks
}