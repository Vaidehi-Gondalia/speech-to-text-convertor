const fs = require("fs");
const client = require("../config/speechClient");

exports.convertSpeechToText = async (req, res) => {
  try {

    console.log("✅ File received:", req.file);
console.log("📂 File path:", req.file?.path);


    const filePath = req.file.path;
    const audioBytes = fs.readFileSync(filePath).toString("base64");

    const request = {
      audio: { content: audioBytes },
      config: {
        languageCode: "en-US", // Google auto-detects encoding
      },
    };

    const [response] = await client.recognize(request);

    const transcription = response.results
      .map(r => r.alternatives[0].transcript)
      .join(" ");

    fs.unlinkSync(filePath); // delete uploaded audio file

    res.json({ text: transcription });
  } catch (error) {
    console.error("🔥 FULL ERROR OBJECT:", error);
  console.error("🔥 ERROR MESSAGE:", error.message);
  console.error("🔥 ERROR DETAILS:", error.details);
 
    console.error("GCP ERROR 👉", error.message);
    res.status(500).json({ error: error.message || "Speech conversion failed" });
  }
};
