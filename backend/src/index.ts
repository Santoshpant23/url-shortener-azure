import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import short from "./Shortner/shortUrl";
const PORT = 3003;
const app = express();
import { URL } from "./model/model";
import dotenv from "dotenv";
dotenv.config();
app.use(express.json());
app.use(cors());

const url: string = process.env.URL || "";

mongoose.connect(url);

app.get("/:shortId", async (req: any, res: any) => {
  try {
    const url = req.params.shortId;
    console.log(url);
    if (!url) {
      return res.json({
        success: false,
        message: "Invalid URL provided",
      });
    }
    const searchDb = await URL.findOne({
      shortUrl: url,
    });

    if (!searchDb) {
     return res.redirect("/");
    }

    const fetchData = await URL.findOneAndUpdate(
      {
        shortUrl: url,
      },
      {
        $push: { clickHistory: Date.now() },
        $inc: { totalClicks: 1 },
      }
    );

    return res.redirect(fetchData?.actualUrl);
  } catch (e: any) {
    return res.json({
      success: false,
      message: e.message,
    });
  }
});

app.use("/url", short);

app.listen(PORT, () => {
  console.log("Healthy " + PORT);
});
