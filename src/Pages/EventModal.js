// EventModal.js - Create this as a new component
import "./EventModal.css";
import calendar from "../Assets/Calendar.png"
import location from "../Assets/Location.png"
import instagram from "../Assets/Instagram.png"
import x from "../Assets/X.png"
import facebook from "../Assets/Facebook.png"
import linkedin from "../Assets/LinkedIn.png"

const EventModal = ({ event, onClose }) => {
  if (!event) return null;

  const ticketPercentage = (event.ticketsSold / event.totalTickets) * 100;
  const isSoldOut = event.status === 'sold-out';

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <button className="modal-close" onClick={onClose}>✕</button>
        
        <h2 className="modal-title">{event.title}</h2>
        
        <div className="modal-info">
          <div className="modal-info-item">
            <img src={calendar} alt="Calendar" />
            <span>{event.date}</span>
          </div>
          <div className="modal-info-item">
            <img src={location} alt="Location" />
            <span>{event.location}</span>
          </div>
        </div>

        <div className="modal-tickets">
          {isSoldOut ? (
            <span className="modal-sold-out">Sold Out</span>
          ) : (
            <span className="modal-tickets-text">
              {event.ticketsSold}/{event.totalTickets} tickets sold
            </span>
          )}
          <div className="modal-progress-bar">
            <div 
              className="modal-progress-fill" 
              style={{ width: `${ticketPercentage}%` }}
            ></div>
          </div>
        </div>

        <div className="modal-description">
          <p>{event.description}</p>
        </div>

        <div className="modal-location">
          <h3>Event Location</h3>
          <p className="modal-address">{event.address}</p>
          {event.mapImage && (
            <div className="modal-map">
              <img src={event.mapImage} alt="Event location map" />
            </div>
          )}
        </div>

        <div className="modal-footer">
          <button 
            className={`modal-register-button ${isSoldOut ? 'disabled' : ''}`}
            disabled={isSoldOut}
          >
            Register Now
          </button>
          <div className="modal-social-icons">
            <button className="modal-social-icon">
              <img src={instagram} alt="Instagram" />
            </button>
            <button className="modal-social-icon">
              <img src={facebook} alt="Facebook" />
            </button>
            <button className="modal-social-icon">
              <img src={x} alt="X" />
            </button>
            <button className="modal-social-icon">
              <img src={linkedin} alt="LinkedIn" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EventModal;