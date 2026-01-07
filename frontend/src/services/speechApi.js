export async function convertSpeech(audioBlob) {
  const formData = new FormData();
  formData.append("audio", audioBlob);

  const res = await fetch("http://localhost:5000/api/speech/convert", {
    method: "POST",
    body: formData,
  });

  if (!res.ok) {
    throw new Error("Speech conversion failed");
  }

  return res.json();
}
