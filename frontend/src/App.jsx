import React, { useEffect, useRef, useState } from "react";
import * as faceapi from "face-api.js";

export default function FaceDetection() {
  const videoRef = useRef();
  const [modelsLoaded, setModelsLoaded] = useState(false);

  // Load models
  useEffect(() => {
    const loadModels = async () => {
      const MODEL_URL = "/models";
      await Promise.all([
        faceapi.nets.tinyFaceDetector.loadFromUri(MODEL_URL),
        faceapi.nets.faceExpressionNet.loadFromUri(MODEL_URL),
      ]);
          console.log("Models loaded");

      setModelsLoaded(true);
    };
    loadModels();
  }, []);


  // Start webcam
  useEffect(() => {
    if (modelsLoaded) {
      navigator.mediaDevices.getUserMedia({ video: true }).then((stream) => {
        videoRef.current.srcObject = stream;
      });
    }
  }, [modelsLoaded]);

  // Detect faces
  // const handleVideoPlay = () => {
  //   setInterval(async () => {
  //     const detections = await faceapi
  //       .detectAllFaces(videoRef.current, new faceapi.TinyFaceDetectorOptions())
  //       .withFaceExpressions();

  //     const sorted = Object.entries(detections[0].expressions).sort(
  //       (a, b) => b[1] - a[1]
  //     );; // sorting by acceding order jo value big hogi wo aygi 

  //     console.log("Most likely expression: ", sorted[0]);
  //   }, 3000);
  // };
  const CaptureMood=async()=>{
     const detections = await faceapi
        .detectAllFaces(videoRef.current, new faceapi.TinyFaceDetectorOptions())
        .withFaceExpressions();

      const sorted = Object.entries(detections[0].expressions).sort(
        (a, b) => b[1] - a[1]
      );; 

      console.log("Most likely expression: ", sorted[0]);
  }

  return (
    <div style={{ textAlign: "center" }}>
      <h2>Face Detection</h2>
      <video
        ref={videoRef}
        width="640"
        height="480"
        autoPlay
        muted
      />
      <button onClick={CaptureMood}>CApture Mood</button>
    </div>
  );
}
///Object.entries

// const car = {
//   brand: "Toyota",
//   model: "Corolla",
//   year: 2023
// };

// const entries = Object.entries(car);
// console.log(entries);
//[
//   ["brand", "Toyota"],
//   ["model", "Corolla"],
//   ["year", 2023]
// ]