
const mongoose = require('mongoose');
const Schema = mongoose.Schema;

const DOCUMENT_NAME = 'Todo';
const COLLECTION_NAME = 'todos';

const todoSchema = new Schema({
  title: { type: String, required: true },
  userId: { type: Schema.Types.ObjectId, ref: 'User' }
}, {
  timestamps: true,
  collection: COLLECTION_NAME // chỉ định collection
});

// Chỉ định database `user_data` khi kết nối MongoDB trong app.js hoặc index.js
// mongoose.connect('mongodb://localhost:27017/user_data');

module.exports = mongoose.model(DOCUMENT_NAME, todoSchema, COLLECTION_NAME);

