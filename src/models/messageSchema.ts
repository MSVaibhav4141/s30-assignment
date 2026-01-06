import { Schema } from "mongoose";

const messageSchema = new Schema({
  conversationId: {
    type: Schema.Types.ObjectId,
    ref: "Connection"
  },
  senderId: {
    type: Schema.Types.ObjectId,
    ref: "User"
  },
  senderRole: {type: String, enum:["admin","supervisor","agent","candidate"], required: true},
  content: {type: String, required: true},

  createdAt: {type: Date}

})