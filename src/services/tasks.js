const Task = require('../models/Task');

async function loadTasks(userId ){
return await Task.find({userId}).sort({createdAt: 1});

}

async function addTasks(title,userId){
    return await Task.create({title,userId});
}

async function completeTask(id,done,userId){
    return await Task.findOneAndUpdate({_id: id,userId},{done},{new: true});

}
async function deleteTask(id,userId){
    return await Task.findOneAndDelete({_id: id,userId});
}


module.exports = { addTasks,completeTask,deleteTask,loadTasks };
