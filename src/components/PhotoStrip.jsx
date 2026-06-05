function PhotoStrip({ photos }) {
  if (photos.length === 0) return null;

  return (
    <div className="strip-section">
      <h2 className="section-title">Vintage Photo Strip</h2>

      <div className="photo-strip">
        <div className="strip-logo">Vintage Cam</div>

        {photos.slice(-4).map((photo, index) => (
          <div className="strip-image-wrapper" key={index}>
            <img src={photo} alt="strip" className="strip-image" />
          </div>
        ))}

        <div className="strip-footer">
          <p>MEMORIES NEVER FADE</p>
        </div>
      </div>
    </div>
  );
}

export default PhotoStrip;