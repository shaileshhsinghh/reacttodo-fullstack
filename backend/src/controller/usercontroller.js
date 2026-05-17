const Todo = require('../db/schema/userschema');

const savetodo = async(req,res,next)=>{
    const {title,description}  = req.body;
    try{
        const display = await Todo.create({title,description});
        res.status(200).json({
            message:"success",
            data:display
        });
    }catch(err){
        next(console.error('Data not saved'));
    }
}

const seealltodo = async(req,res,next)=>{
    try{
        const todos = await Todo.find();

        res.status(200).json({
            message:"true",
            data:todos
        });
    }catch(err){
        next(console.error('unable to fetch data'));
    }
}

module.exports = {savetodo,seealltodo};