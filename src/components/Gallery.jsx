import { Download } from "lucide-react";

function Gallery({ photos }) {
  if (photos.length === 0) return null;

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
      style={{ 
        width: "100%", 
        maxWidth: "1000px", 
        margin: "60px auto", 
        padding: "0 24px",
        fontFamily: "'Plus Jakarta Sans', sans-serif"
      }}
    >
      {/* 1. Header Galeri (Captured Moments & Jumlah Strip) */}
      <div 
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "flex-end",
          borderBottom: "1px solid #EBE5DF",
          paddingBottom: "16px",
          marginBottom: "40px"
        }}
      >
        <div>
          <p 
            style={{ 
              fontSize: "11px", 
              letterSpacing: "3px", 
              color: "#8A8580", 
              fontWeight: "600",
              margin: 0,
              textTransform: "uppercase"
            }}
          >
            MEMORY COLLECTION
          </p>
          <h2 
            style={{ 
              fontSize: "32px", 
              fontWeight: "600", 
              color: "#2D2B2A",
              margin: "4px 0 0 0",
              fontFamily: "'Playfair Display', serif"
            }}
          >
            Captured Moments
          </h2>
        </div>

        <div 
          style={{
            fontSize: "12px",
            color: "#8A8580",
            background: "#EBE5DF",
            padding: "4px 12px",
            borderRadius: "999px",
            fontWeight: "500"
          }}
        >
          {photos.length} {photos.length === 1 ? "Strip" : "Strips"}
        </div>
      </div>

      {/* 2. Container Flexbox - MEMASTIKAN ITEM SELALU DI TENGAH */}
      <div 
        style={{
          display: "flex",
          flexWrap: "wrap",
          gap: "40px",
          justifyContent: "center", /* Membuat strip foto ke tengah jika cuma ada 1 */
          alignItems: "start",
          width: "100%"
        }}
      >
        {photos.map((photo, index) => (
          <div 
            key={index}
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              width: "240px" /* Kunci lebar wrapper item agar serasi dengan tombol */
            }}
          >
            {/* Box Foto Strip dengan Rasio 2:3 Pas */}
            <div 
              style={{
                width: "100%",
                aspectRatio: "2 / 3",
                borderRadius: "16px",
                overflow: "hidden",
                boxShadow: "0 15px 35px rgba(0,0,0,0.06)",
                border: "1px solid #EBE5DF",
                background: "#ffffff"
              }}
            >
              <img
                src={photo}
                alt={`Photobooth Result ${index + 1}`}
                style={{
                  width: "100%",
                  height: "100%",
                  objectFit: "contain",
                  display: "block"
                }}
              />
            </div>

            {/* Tombol Simpan - Lebarnya Sekarang Pas Menyesuaikan Foto */}
            <button 
              onClick={() => handleDownload(photo, index)}
              style={{
                width: "100%",
                border: "none",
                background: "#2D2B2A",
                color: "#ffffff",
                padding: "12px 0",
                borderRadius: "12px",
                fontSize: "13px",
                fontWeight: "600",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                gap: "8px",
                cursor: "pointer",
                marginTop: "16px",
                boxShadow: "0 4px 12px rgba(45, 43, 42, 0.15)",
                transition: "all 0.2s ease"
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = "translateY(-2px)";
                e.currentTarget.style.background = "#403E3C";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = "translateY(0)";
                e.currentTarget.style.background = "#2D2B2A";
              }}
            >
              <Download size={14} />
              Save to Device
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Gallery;