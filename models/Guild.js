const mongoose = require('mongoose');

const guildSchema = new mongoose.Schema({
    guild: String,
    joins: Array,
    guild_items: Array,
    inv_log: String
}, { strict: false });

// إذا كان اسم الكوليكشن في قاعدة البيانات 'guildbases' أو 'guilds' سنضبطه حسب الموجود عندك
module.exports = mongoose.model('Guild', guildSchema, 'guildbases');