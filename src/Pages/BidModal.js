import "./BidModal.css";
import { useState } from "react";
import stopwatch from "../Assets/Stopwatch.png";

const BiddingModal = ({ piece, onClose }) => {
    // Always call hooks
    const initialBid = piece?.currentBidValue ?? 150050000;
    const [bidAmount, setBidAmount] = useState(initialBid);
  
    // Return null early if no piece
    if (!piece) return null;
  

  const handleIncrease = () => {
    setBidAmount(prev => prev + 50000);
  };

  const handleDecrease = () => {
    if (bidAmount > piece.currentBidValue) {
      setBidAmount(prev => prev - 50000);
    }
  };

  const handleBidChange = (e) => {
    const value = e.target.value.replace(/,/g, '');
    if (!isNaN(value) && value !== '') {
      setBidAmount(parseInt(value));
    }
  };

  const formatCurrency = (amount) => {
    return amount.toLocaleString();
  };

  const handleBid = () => {
    console.log(`Placing bid of $${formatCurrency(bidAmount)} on ${piece.title}`);
    // Add your bid logic here
    onClose();
  };

  return (
    <div className="bid-modal-overlay" onClick={onClose}>
      <div className="bid-modal-content" onClick={(e) => e.stopPropagation()}>
        <button className="bid-modal-close" onClick={onClose}>×</button>
        
        <div className="bid-modal-image">
          <img src={piece.image} alt={piece.title} />
        </div>
        
        <div className="bid-modal-info">
          <div className="bid-modal-header">
            <div>
              <h2>{piece.title}</h2>
              <p className="bid-modal-artist">{piece.artist}</p>
            </div>
            <div className="bid-modal-timer">
              <img src={stopwatch} alt="time" />
              <span>{piece.timeLeft}</span>
            </div>
          </div>

          <p className="bid-modal-description">{piece.description}</p>

          <div className="bid-section">
            <div className="current-bid">
              <span className="bid-label">Current Bid Price</span>
              <span className="bid-price">${formatCurrency(piece.currentBidValue)}</span>
            </div>

            <div className="your-bid">
              <span className="bid-label">Your Bid</span>
              <div className="bid-input-group">
                <button className="bid-btn-decrease" onClick={handleDecrease}>−</button>
                <input 
                  type="text" 
                  className="bid-input"
                  value={formatCurrency(bidAmount)}
                  onChange={handleBidChange}
                />
                <button className="bid-btn-increase" onClick={handleIncrease}>+</button>
              </div>
            </div>
          </div>

          <button className="bid-submit-btn" onClick={handleBid}>
            Bid
          </button>
        </div>
      </div>
    </div>
  );
};

export default BiddingModal;