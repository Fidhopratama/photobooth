import Webcam from "react-webcam";
import { useRef, useState } from "react";
import { Camera } from "lucide-react";

import template1 from "../assets/mbul1.png";

function CameraComponent({ addPhoto }) {
  const webcamRef = useRef(null);

  const [isCapturing, setIsCapturing] = useState(false);
  const [countdown, setCountdown] = useState(null);
  const [flash, setFlash] = useState(false);

  const [previewPhotos, setPreviewPhotos] = useState([]);
  const [currentSlot, setCurrentSlot] = useState(0);

  const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

  const startCountdown = () => {
    return new Promise((resolve) => {
      let count = 3;
      setCountdown(count);

      const interval = setInterval(() => {
        count--;
        if (count > 0) {
          setCountdown(count);
        } else {
          clearInterval(interval);
          setCountdown(null);
          resolve();
        }
      }, 1000);
    });
  };

  const takePhoto = async () => {
    await startCountdown();

    const image = webcamRef.current?.getScreenshot();

    setFlash(true);
    setTimeout(() => {
      setFlash(false);
    }, 200);

    return image;
  };

  const createPhotobooth = async (photos) => {
    const frame = new Image();
    frame.src = template1;

    await new Promise((resolve) => {
      frame.onload = resolve;
    });

    const canvas = document.createElement("canvas");
    const ctx = canvas.getContext("2d");

    canvas.width = frame.width;
    canvas.height = frame.height;

    // Koordinat Piksel Asli
    const slots = [
      { x: 37, y: 101, w: 426, h: 278 },
      { x: 537, y: 101, w: 426, h: 278 },
      { x: 37, y: 425, w: 426, h: 278 },
      { x: 537, y: 425, w: 426, h: 278 },
      { x: 37, y: 749, w: 426, h: 278 },
      { x: 537, y: 749, w: 426, h: 278 },
    ];

    for (let i = 0; i < photos.length; i++) {
      const img = new Image();
      img.src = photos[i];

      await new Promise((resolve) => {
        img.onload = resolve;
      });

      const slot = slots[i];
      ctx.drawImage(img, slot.x, slot.y, slot.w, slot.h);
    }

    ctx.drawImage(frame, 0, 0);

    return canvas.toDataURL("image/png");
  };

  const startCapture = async () => {
    if (isCapturing) return;

    setIsCapturing(true);

    try {
      const capturedPhotos = [];

      setPreviewPhotos([]);
      setCurrentSlot(0);

      for (let i = 0; i < 6; i++) {
        setCurrentSlot(i);

        const photo = await takePhoto();

        if (photo) {
          capturedPhotos.push(photo);
          setPreviewPhotos([...capturedPhotos]);
        }

        await wait(500);
      }

      const finalImage = await createPhotobooth(capturedPhotos);
      addPhoto(finalImage);
    } catch (err) {
      console.error(err);
    }

    setIsCapturing(false);
  };

  // Koordinat Presisi berdasarkan perhitungan (x/1000) dan (y/1500)
  // Ini memastikan tampilan web 100% sama dengan hasil Canvas Render
  const previewSlots = [
    { top: "6.73%", left: "3.7%", width: "42.6%", height: "18.53%" }, // Row 1 Left
    { top: "6.73%", left: "53.7%", width: "42.6%", height: "18.53%" }, // Row 1 Right
    { top: "28.33%", left: "3.7%", width: "42.6%", height: "18.53%" }, // Row 2 Left
    { top: "28.33%", left: "53.7%", width: "42.6%", height: "18.53%" }, // Row 2 Right
    { top: "49.93%", left: "3.7%", width: "42.6%", height: "18.53%" }, // Row 3 Left
    { top: "49.93%", left: "53.7%", width: "42.6%", height: "18.53%" }, // Row 3 Right
  ];

  return (
    <div className="camera-wrapper">
      <div className="camera-frame">
        <div className="camera-screen">
          {previewSlots.map((slot, index) => (
            <div
              key={index}
              className="preview-slot"
              style={{
                top: slot.top,
                left: slot.left,
                width: slot.width,   // Lebar disuntikkan langsung agar konsisten
                height: slot.height, // Tinggi disuntikkan langsung agar konsisten
              }}
            >
              {previewPhotos[index] ? (
                <img
                  src={previewPhotos[index]}
                  alt={`Slot ${index + 1}`}
                  className="slot-image"
                />
              ) : currentSlot === index ? (
                <Webcam
                  ref={webcamRef}
                  mirrored
                  audio={false}
                  screenshotFormat="image/png"
                  className="webcam-preview"
                />
              ) : null}
            </div>
          ))}

          <img src={template1} alt="frame" className="frame-overlay" />

          {flash && <div className="flash"></div>}

          {countdown && (
            <div className="countdown-overlay">
              <div className="countdown-number">{countdown}</div>
            </div>
          )}
        </div>

        <div className="camera-bottom">
          <button
            className="capture-button"
            onClick={startCapture}
            disabled={isCapturing}
          >
            <Camera size={20} />
            {isCapturing ? `Photo ${currentSlot + 1}/6` : "Capture 6 Photos"}
          </button>
        </div>
      </div>
    </div>
  );
}

export default CameraComponent;