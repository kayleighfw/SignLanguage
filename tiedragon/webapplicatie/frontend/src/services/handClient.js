
export async function recognizeHand(landmarks) {
  console.log("[Frontend] Verstuur landmarks naar backend:", landmarks);

  const response = await fetch("http://localhost:5188/api/hand/recognize", { 
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(landmarks)
  });

  const data = await response.json();
  console.log("[Frontend] Response van backend:", data.gestures);
  return data.gestures;
}
