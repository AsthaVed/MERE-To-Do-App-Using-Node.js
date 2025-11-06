import mongoose from "mongoose";

const todoSchema = new mongoose.Schema({
    title: String,
    description: String,
    completed: {type: Boolean, default: false},
    createdAt: {type: Date, default: Date.now}
})

const Todo = mongoose.model('Todo', todoSchema, 'myTodos');
// Creates a model called Todo. Models are used to create, read, update, delete (CRUD) data in MongoDB.

// Mongoose automatically pluralizes the model name to create a collection in MongoDB.
// if you want to do custom collection name then do this 
// const Todo = mongoose.model('Todo', todoSchema, 'myTodos');

export default Todo;