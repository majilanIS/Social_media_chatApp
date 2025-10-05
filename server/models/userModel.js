const { Schema, model } = require('mongoose');

const userSchema = new Schema({
    fullName: { type: String, required: true },
    email: { type: String, required: true, unique: true},
    password: { type: String, required: true },
    profilePhoto: {
        type: String,
        default: ('https://res.cloudinary.com/dtrkptfvg/image/upload/v1757244292/7ae28c97-cb1f-4d1d-b74c-4db76b2081ad_uiazkv.jpg')
    },
    bio: { type: String, default: 'No bio yet' },
    followers: [{ type: Schema.Types.ObjectId, ref: 'User' }],
    following: [{ type: Schema.Types.ObjectId, ref: 'User' }],
    bookmarks: [{ type: Schema.Types.ObjectId, ref: 'Post' }],
    posts: [{ type: Schema.Types.ObjectId, ref: 'Post' }],
}, { timestamps: true })

module.exports = model('User', userSchema); 
