function Gallery({ photos }) {
  if (photos.length === 0) return null;

  return (
    <div className="gallery-wrapper">

      <div className="gallery-header">

        <div>
          <p className="gallery-label">
            MEMORY COLLECTION
          </p>

          <h2 className="gallery-title">
            Captured Moments
          </h2>
        </div>

        <div className="gallery-count">
          {photos.length} Photos
        </div>

      </div>

      <div className="gallery-grid">

        {photos.map((photo, index) => (
          <div className="gallery-card" key={index}>

            <div className="gallery-image-wrapper">

              <img
                src={photo}
                alt="capture"
                className="gallery-image"
              />

              <div className="gallery-overlay"></div>

            </div>

            <div className="gallery-info">

              <div>
                <p className="gallery-card-title">
                  Vintage Shot
                </p>

                <p className="gallery-card-subtitle">
                  Frame #{index + 1}
                </p>
              </div>

              <button className="gallery-download">
                Save
              </button>

            </div>

          </div>
        ))}

      </div>

    </div>
  );
}

export default Gallery;