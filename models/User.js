const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
    guild: String,
    user: String,
    characters: Array
}, { strict: false });

// نستخدم نفس اسم الـ collection في MongoDB (عادة يكون 'users')
module.exports = mongoose.model('User', userSchema, 'users');