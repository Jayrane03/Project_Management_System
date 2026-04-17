const mongoose = require("mongoose")

const schema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    description: String,

    user_id: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true
    }
  },
  { timestamps: true }
)

module.exports = mongoose.model("Project", schema)