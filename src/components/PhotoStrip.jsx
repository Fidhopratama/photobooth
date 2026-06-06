import { Download } from "lucide-react";

function PhotoStrip({ photos }) {
  if (photos.length === 0) return null;

  // Fungsi instan untuk download hasil cetak photobooth
  const handleDownload = (photoUrl, index) => {
    const link = document.createElement("a");
    link.href = photoUrl;
    link.download = `photobooth-${Date.now()}-${index + 1}.png`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div 
      className="strip-section" 
      style={{ 
        padding: "80px 24px", 
        width: "100%", 
        maxWidth: "1200px", 
        margin: "0 auto" 
      }}
    >
      {/* Judul Section Estetik */}
      <h2 
        className="section-title" 
        style={{ 
          fontFamily: "'Playfair Display', serif", 
          fontSize: "36px",
          fontWeight: "600",
          textAlign: "center", 
          marginBottom: "12px",
          color: "#2D2B2A"
        }}
      >
        Your Captured Strips
      </h2>
      <p 
        style={{ 
          textAlign: "center", 
          color: "#8A8580", 
          fontSize: "14px", 
          marginBottom: "48px",
          fontFamily: "'Plus Jakarta Sans', sans-serif"
        }}
      >
        Click download to save your cinematic memories
      </p>

      {/* Grid Item - Otomatis rapi ke samping & responsif */}
      <div 
        className="photo-strip-grid"
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))",
          gap: "40px",
          justifyContent: "center",
          justifyItems: "center",
          alignItems: "start"
        }}
      >
        {photos.slice(-4).map((photo, index) => (
          <div 
            className="strip-card" 
            key={index}
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              width: "100%",
              maxWidth: "280px",
              group: "true"
            }}
          >
            {/* Image Wrapper yang mengunci Rasio 2:3 Template mbul1 */}
            <div 
              className="strip-image-container"
              style={{
                width: "100%",
                aspectRatio: "2 / 3",
                borderRadius: "20px",
                overflow: "hidden",
                boxShadow: "0 20px 40px rgba(0,0,0,0.06)",
                border: "1px solid #EBE5DF",
                background: "#ffffff",
                transition: "transform 0.3s ease, box-shadow 0.3s ease",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = "translateY(-8px)";
                e.currentTarget.style.shadow = "0 30px 50px rgba(0,0,0,0.12)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = "translateY(0)";
                e.currentTarget.style.shadow = "0 20px 40px rgba(0,0,0,0.06)";
              }}
            >
              <img 
                src={photo} 
                alt={`Photobooth Strip ${index + 1}`} 
                style={{
                  width: "100%",
                  height: "100%",
                  objectFit: "contain",
                  display: "block"
                }}
              />
            </div>

            {/* Tombol Akses Download */}
            <button
              onClick={() => handleDownload(photo, index)}
              style={{
                marginTop: "16px",
                border: "1px solid #EBE5DF",
                background: "#ffffff",
                color: "#2D2B2A",
                padding: "10px 20px",
                borderRadius: "999px",
                fontSize: "13px",
                fontWeight: "600",
                fontFamily: "'Plus Jakarta Sans', sans-serif",
                display: "flex",
                alignItems: "center",
                gap: "8px",
                cursor: "pointer",
                boxShadow: "0 4px 12px rgba(0,0,0,0.02)",
                transition: "all 0.2s ease"
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = "#2D2B2A";
                e.currentTarget.style.color = "#FDFBF7";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = "#ffffff";
                e.currentTarget.style.color = "#2D2B2A";
              }}
            >
              <Download size={14} />
              Download Strip
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default PhotoStrip;