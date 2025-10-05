const { Schema, model } = require('mongoose');

const messageSchema = new Schema(
  {
    sender: {
      type: Schema.Types.ObjectId,
      ref: "User", // reference to User model
      required: true,
    },
    receiver: {
      type: Schema.Types.ObjectId,
      ref: "User", // reference to User model
      required: true,
    },
    content: {
      type: String,
      trim: true,
      required: true,
    },
    isRead: {
      type: Boolean,
      default: false,
    }
  },
  { timestamps: true } // automatically adds createdAt & updatedAt
);

module.exports = model("Message", messageSchema);
