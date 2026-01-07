const express = require("express");
const upload = require("../utils/audioUtils");
const { convertSpeechToText } = require("../controllers/speechController");

const router = express.Router();

router.post("/convert", upload.single("audio"), convertSpeechToText);

module.exports = router;
