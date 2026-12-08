const mongoose = require('mongoose');
const folderSchema = new mongoose.Schema(
    {
    
        name: {
            type : String,
            required : true,
            trim : true  

        },
        userId : {
            type : String,
            required : true,
            index : true
        }
    }
        {timestamps:true , toJSON :{virtuals:true}}
    });
    module.exports = mongoose.model('Folder', folderSchema);
