const mongoose = require('mongoose');
const taskSchema = new mongoose.Schema(
    {
    
        title: {
            type : String,
            required : true,
            trim : true  

        },
        done: {
            type : Boolean,
            default : false
        },
        userId:{
            type : String,
            required : true,
            index : true
        },
        folderId : {
            type : mongoose.Schema.Types.ObjectId,
            ref:'Folder'

        },
        deadline : {
            type : Date,
            default : null
        }
    },
        {timestamps:true , toJSON :{virtuals:true}
    });
    module.exports = mongoose.model('Task', taskSchema);
