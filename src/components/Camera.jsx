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

  // ========================================================
  // FIX FINAL: STRIP RETRO BERSIH TANPA GARIS HITAM BOCOR
  // ========================================================
  const createPhotobooth = async (photos) => {
    const canvas = document.createElement("canvas");
    const ctx = canvas.getContext("2d");

    // Mengunci dimensi standar gambar mbul1.png (1000 x 1500 px)
    const canvasWidth = 1000;
    const canvasHeight = 1500;
    canvas.width = canvasWidth;
    canvas.height = canvasHeight;

    // Latar belakang putih bersih
    ctx.fillStyle = "#FFFFFF";
    ctx.fillRect(0, 0, canvasWidth, canvasHeight);

    // Kunci posisi koordinat lubang frame asli mbul1.png
    const slots = [
      { x: 37, y: 101, w: 426, h: 278 },
      { x: 537, y: 101, w: 426, h: 278 },
      { x: 37, y: 425, w: 426, h: 278 },
      { x: 537, y: 425, w: 426, h: 278 },
      { x: 37, y: 749, w: 426, h: 278 },
      { x: 537, y: 749, w: 426, h: 278 },
    ];

    // Mengambil template frame mbul1.png
    const frame = new Image();
    frame.src = template1;
    await new Promise((resolve) => {
      frame.onload = resolve;
    });

    // Melakukan perulangan gambar kiriman dari webcam
    for (let i = 0; i < photos.length; i++) {
      if (i >= slots.length) break;

      const img = new Image();
      img.src = photos[i];
      await new Promise((resolve) => {
        img.onload = resolve;
      });

      const slot = slots[i];

      ctx.save();

      // Perhitungan Crop Center agar gambar proporsional (Anti-Gepeng)
      const imgRatio = img.width / img.height;
      const slotRatio = slot.w / slot.h;

      let sWidth = img.width;
      let sHeight = img.height;
      let sx = 0;
      let sy = 0;

      if (imgRatio > slotRatio) {
        sWidth = img.height * slotRatio;
        sx = (img.width - sWidth) / 2;
      } else {
        sHeight = img.width / slotRatio;
        // Menggeser fokus bidikan kamera agak ke atas (15% dari batas atas) agar kepala tidak terpotong
        sy = (img.height - sHeight) * 0.15;
      }

      // Proses pencerminan gambar (Horizontal Mirroring)
      ctx.translate(slot.x + slot.w, 0);
      ctx.scale(-1, 1);

      // Menggambar gambar jepretan kamera murni ke dalam canvas
      ctx.drawImage(
        img, 
        sx, sy, sWidth, sHeight, 
        0, slot.y, slot.w, slot.h
      );
      
      ctx.restore(); 
    }

    // LAYER PALING ATAS: Menimpa tumpukan foto dengan template mbul1.png
    // Bingkai ini akan otomatis menutupi pinggiran potongan foto dengan sempurna
    ctx.drawImage(frame, 0, 0, canvasWidth, canvasHeight);

    return canvas.toDataURL("image/png", 1.0);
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

  const previewSlots = [
    { top: "6.73%", left: "3.7%", width: "42.6%", height: "18.53%" }, 
    { top: "6.73%", left: "53.7%", width: "42.6%", height: "18.53%" }, 
    { top: "28.33%", left: "3.7%", width: "42.6%", height: "18.53%" }, 
    { top: "28.33%", left: "53.7%", width: "42.6%", height: "18.53%" }, 
    { top: "49.93%", left: "3.7%", width: "42.6%", height: "18.53%" }, 
    { top: "49.93%", left: "53.7%", width: "42.6%", height: "18.53%" }, 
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
                width: slot.width,   
                height: slot.height,
                overflow: "hidden",
                borderRadius: "12px"
              }}
            >
              {previewPhotos[index] ? (
                <img
                  src={previewPhotos[index]}
                  alt={`Slot ${index + 1}`}
                  className="slot-image"
                  style={{ width: "100%", height: "100%", objectFit: "cover", transform: "scaleX(-1)" }}
                />
              ) : currentSlot === index ? (
                <Webcam
                  ref={webcamRef}
                  mirrored
                  audio={false}
                  screenshotFormat="image/png"
                  className="webcam-preview"
                  style={{ width: "100%", height: "100%", objectFit: "cover" }}
                />
              ) : null}
            </div>
          ))}

          <img src={template1} alt="frame" className="frame-overlay" style={{ pointerEvents: "none" }} />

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