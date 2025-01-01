import mongoose from "mongoose";

const urlSchema = new mongoose.Schema({
  shortUrl: {
    type: String,
    required: true,
    unique: true,
  },
  actualUrl: {
    type: String,
    required: true,
  },
  totalClicks: {
    type: Number,
    default: 0,
  },
  clickHistory: {
    type: [Date],
    default: [],
  },
});

const URL = mongoose.model("url", urlSchema);

export { URL };
