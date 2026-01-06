import mongoose, { Schema, model } from 'mongoose';

const schema = new Schema({
  _id: {type: Schema.Types.ObjectId},
  name: { type: String, required: true },
  email: { type: String, unique: true, required: true},
  password: {type:String, required: true},
  role: {type:String,enum:["admin","supervisor","agent","candidate"], require: true},
  supervisorId: {type:Schema.Types.ObjectId , default:null}
});


export const UserModel = mongoose.model('User', schema);
