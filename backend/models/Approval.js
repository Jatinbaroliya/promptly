import mongoose from "mongoose";

const approvalSchema = new mongoose.Schema({
  scenario: String,
  approvedAt: { type: Date, default: Date.now }
});

export default mongoose.model("Approval", approvalSchema);
