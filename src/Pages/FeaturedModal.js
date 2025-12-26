import "./FeaturedModal.css";

const FeaturedModal = ({ piece, onClose }) => {
  if (!piece) return null;

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div
        className="modal"
        onClick={(e) => e.stopPropagation()}
      >
        <button className="close-btn" onClick={onClose}>
          ×
        </button>

        <div className="modal-image">
          <img src={piece.image} alt={piece.title} />
        </div>

        <div className="modal-content">
          <h2>{piece.title}</h2>
          <span className="artist">{piece.artist}</span>

          <div className="divider" />

          <p>{piece.description}</p>

          <a href="#" className="read-more">
            Read More
          </a>
        </div>
      </div>
    </div>
  );
};

export default FeaturedModal;
