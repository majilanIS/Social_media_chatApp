const { Schema, model } = require('mongoose');

const postSchema = new Schema({
    title: {type: String, required: true, trim: true},
    image: {type: String, default: '' },
    description: { type: String, required: true  },
    author: {type: Schema.Types.ObjectId, ref: 'User',required: true},
    likes: [{ type: Schema.Types.ObjectId, ref: 'User'}],
    comments: [{ type: Schema.Types.ObjectId, ref: 'Comment'}]
}, { timestamps: true });

module.exports = model('Post', postSchema);