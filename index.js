const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());

app.get("/", (req, res) => {
  res.send("KdramaEditStudio API Running");
});

app.get("/api/download", async (req, res) => {
  const url = req.query.url;

  if (!url) {
    return res.json({
      status: false,
      message: "Instagram URL required"
    });
  }

  return res.json({
    status: true,
    video_url: url,
    thumbnail: "",
    caption: "API Working"
  });
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log("Server running");
});