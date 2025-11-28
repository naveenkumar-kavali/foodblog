const mongoose = require('mongoose');


const PostSchema = new mongoose.Schema({
author: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
title: { type: String, required: true },
excerpt: String,
content: String, // HTML from editor
images: [String],
tags: [String],
cookingTime: String,
servings: String,
likes: [{ type: mongoose.Schema.Types.ObjectId, ref: 'User' }],
bookmarks: [{ type: mongoose.Schema.Types.ObjectId, ref: 'User' }],
published: { type: Boolean, default: true }
}, { timestamps: true });


PostSchema.index({ title: 'text', content: 'text', tags: 'text' });


module.exports = mongoose.model('Post', PostSchema);