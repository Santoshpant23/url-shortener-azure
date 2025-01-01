import express from "express";
import zod from "zod";
import { URL } from "../model/model";
import shortId from "shorthash2";
// var strShorten = require("str_shorten");

const short = express.Router();

const urlSchema = zod.string().url();

function validateLinks(req: any, res: any, next: any) {
  try {
    const link = req.body.link;
    const checkUrl = urlSchema.safeParse(link);
    console.log(checkUrl);
    if (!checkUrl.success) {
      return res.json({
        success: false,
        message: "Invalid URL provided",
      });
    }
    next();
  } catch (e: any) {
    return res.json({
      success: false,
      message: e.message,
    });
  }
}

short.post("/", validateLinks, async (req: any, res: any) => {
  try {
    const url = req.body.link;
    const getRandom = shortId(url);
    console.log(getRandom);

    const searchDb = await URL.findOne({
      shortUrl: getRandom,
    });

    if (!searchDb) {
      const newURL = new URL({
        shortUrl: getRandom,
        actualUrl: url,
      });
      await newURL.save();
    }

    const newUrl = "http://localhost:3003/" + getRandom;
    console.log(url);
    return res.json({
      success: true,
      url: newUrl,
    });
  } catch (e: any) {
    return res.json({
      success: false,
      message: e.message,
    });
  }
});

export default short;
