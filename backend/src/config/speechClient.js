const speech = require("@google-cloud/speech");

const client = new speech.SpeechClient({
 keyFilename: process.env.GOOGLE_APPLICATION_CREDENTIALS

});


module.exports = client;
