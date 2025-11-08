import mongoose from "mongoose";
const payoutSchema = new mongoose.Schema({
  user:{type:mongoose.Schema.Types.ObjectId,ref:"User",required:true},
  amount:{type:Number,required:true},
  method:{type:String,required:true},
  status:{type:String,enum:["pending","processing","sent","failed"],default:"pending"},
  adminNotes:String,
  providerPayoutId:String,
  createdAt:{type:Date,default:Date.now}
});
export default mongoose.model("Payout", payoutSchema);
