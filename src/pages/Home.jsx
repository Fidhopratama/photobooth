import { useState } from "react";
import Camera from "../components/Camera";
import Gallery from "../components/Gallery";

function Home() {
  const [photos, setPhotos] = useState([]);

  const addPhoto = (photo) => {
    setPhotos((prev) => [photo, ...prev]);
  };

  return (
    <div className="home">
      {/* BACKGROUND DECOR */}
      <div className="bg-circle bg-circle-1"></div>
      <div className="bg-circle bg-circle-2"></div>

      {/* HERO */}
      <header className="hero">
        <div className="hero-badge">
          VINTAGE PHOTO EXPERIENCE
        </div>
        <h1 className="hero-title">
          Dine Photobooth
        </h1>
        <p className="hero-desc">
          Capture timeless memories with aesthetic vintage vibes.
        </p>
      </header>

      {/* CAMERA */}
      <section className="camera-section">
        <div className="camera-section-top">
          <div>
            <p className="camera-label">
              LIVE CAMERA
            </p>
            <h2 className="camera-title">
              Ready to Capture
            </h2>
          </div>
          <div className="camera-status">
            ● Online
          </div>
        </div>

        <Camera addPhoto={addPhoto} />
      </section>

      {/* EMPTY STATE */}
      {photos.length === 0 && (
        <div className="empty-state">
          <div className="empty-icon">
            📸
          </div>
          <h3>
            No Photos Yet
          </h3>
          <p>
            Start capturing your first vintage memory.
          </p>
        </div>
      )}

      {/* GALLERY COLLECTION (ANTI GEPENG & RAPI) */}
      {photos.length > 0 && (
        <section className="gallery-section">
          {/* Cukup panggil Gallery komponen baru yang rasionya sudah dikunci rapi */}
          <Gallery photos={photos} />
        </section>
      )}

      {/* FOOTER */}
      <footer className="footer">
        <p>
          © 2026 Dine Photobooth — Designed by Fidho
        </p>
      </footer>
    </div>
  );
}

export default Home;