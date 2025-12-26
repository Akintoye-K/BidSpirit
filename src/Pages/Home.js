import "./Home.css";
import logo from "../Assets/logo2.png";
import heroLogo from "../Assets/logo3.png";
import heroArt from "../Assets/hero-art.jpg";
import girlPearl from "../Assets/girl-pearl.jpg";
import lostAtSea from "../Assets/lost-at-sea.jpg";
import victorianTable from "../Assets/victorian-table.jpg";
import user from "../Assets/Profile.png"
import stopwatch from "../Assets/Stopwatch.png"
import like from "../Assets/Favorite.png"
import dropdown from "../Assets/Expand Arrow.png"
import calendar from "../Assets/Calendar.png"
import location from "../Assets/Location.png"
import instagram from "../Assets/Instagram.png"
import x from "../Assets/X.png"
import facebook from "../Assets/Facebook.png"
import linkedin from "../Assets/LinkedIn.png"
import address from "../Assets/Address.png"
import clock from "../Assets/Clock.png"
import mail from "../Assets/Mail.png"
import phone from "../Assets/Phone.png"
import FeaturedModal from "./FeaturedModal";
import BidModal from "./BidModal";
import EventModal from './EventModal';
import event_location from "../Assets/Event-Location.jpg"
import {useState} from "react"

const Home = ({ userName }) => {  // Add userName prop here

  const [selectedCategory, setSelectedCategory] = useState('Paintings');
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [selectedPiece, setSelectedPiece] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedBidPiece, setSelectedBidPiece] = useState(null);
  const [isBidModalOpen, setIsBidModalOpen] = useState(false);
  const [selectedEvent, setSelectedEvent] = useState(null);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const categories = ['Paintings', 'Sculptures', 'Photography', 'Digital Art', 'Mixed Media'];

  
  // Featured pieces data
  const featuredPieces = [
  {
    img: girlPearl,
    alt: "Girl With a Pearl Earring",
    title: "Girl With a Pearl Earring",
    author: "J. Vermeer",
    description: "This iconic 17th-century masterpiece by J. Vermeer showcases his exquisite use of light, color, and texture to capture the delicate beauty of the subject. The piece has been sold recently, adding another chapter to its fascinating provenance."
  },
  {
    img: lostAtSea,
    alt: "Lost at Sea",
    title: "Lost at Sea",
    author: "V. Van Gogh",
    description: "A deeply emotive work by V. Van Gogh that captures the turbulent and haunting beauty of the ocean. Every brushstroke communicates motion and emotion, making it a timeless expression of Van Gogh's genius. This artwork has been sold recently, continuing its journey into a new collection."
  },
  {
    img: victorianTable,
    alt: "Victorian Table",
    title: "Victorian Table",
    author: "Marcus Crawford",
    description: "An elegantly crafted Victorian-style table by Marcus Crawford, featuring intricate carvings and meticulous attention to detail. This functional piece of art has been admired by collectors and was sold recently, finding a new home to appreciate its craftsmanship."
  }
];


  // Available pieces data
  const availablePieces = [
    {
      id: 1,
      title: 'Self Portrait',
      artist: 'J. Vermeer',
      image: girlPearl,
      currentBid: '$20,000,000',
      currentBidValue: 20000000,
      timeLeft: '2:00:59',
      category: 'Paintings',
      description: 'A masterful self-portrait showcasing exceptional technique and introspection, created by a mind that exceeds imagination. This piece has been admired for its subtlety, depth, and the timeless quality of Vermeer’s brushwork, making it a captivating treasure for any collector.'
    },
    {
      id: 2,
      title: 'Mona Lisa',
      artist: 'L. Da Vinci',
      image: lostAtSea,
      currentBid: '$150,000,000',
      currentBidValue: 150000000,
      timeLeft: '2:00:59',
      category: 'Paintings',
      description: 'Leonardo Da Vinci’s legendary Mona Lisa captivates viewers with her enigmatic expression and impeccable artistry. This masterpiece has recently changed hands, continuing its journey through the hands of collectors and art lovers who marvel at its historical and aesthetic significance.'
    },
    {
      id: 3,
      title: 'The Kiss',
      artist: 'Gustav Klimt',
      image: victorianTable,
      currentBid: '$16,000,000',
      currentBidValue: 16000000,
      timeLeft: '2:00:59',
      category: 'Paintings',
      description: 'Gustav Klimt’s The Kiss is a breathtaking celebration of love and intimacy, adorned with intricate patterns and shimmering gold leaf. The piece has recently been sold, adding another chapter to its remarkable provenance and continuing to inspire admiration worldwide.'
    },
    {
      id: 4,
      title: 'Starry Night',
      artist: 'Vincent van Gogh',
      image: heroArt,
      currentBid: '$25,000,000',
      currentBidValue: 25000000,
      timeLeft: '1:30:45',
      category: 'Paintings',
      description: 'Van Gogh’s Starry Night mesmerizes with swirling skies and vibrant energy, embodying the artist’s intense emotional expression. Recently sold, it now enriches the collection of a new owner while continuing to captivate the imagination of viewers everywhere.'
    },
    {
      id: 5,
      title: 'The Scream',
      artist: 'Edvard Munch',
      image: girlPearl,
      currentBid: '$18,500,000',
      currentBidValue: 18500000,
      timeLeft: '3:15:20',
      category: 'Paintings',
      description: 'Edvard Munch’s The Scream powerfully conveys existential angst through bold colors and dramatic composition. This iconic work has recently been acquired by a collector, ensuring its haunting beauty remains preserved and appreciated.'
    },
    {
      id: 6,
      title: 'Water Lilies',
      artist: 'Claude Monet',
      image: lostAtSea,
      currentBid: '$12,000,000',
      currentBidValue: 12000000,
      timeLeft: '4:45:12',
      category: 'Paintings',
      description: 'Claude Monet’s Water Lilies series captures the serene beauty of nature with delicate brushwork and light reflections. Recently sold, this painting continues to bring tranquility and inspiration to its new collector’s space.'
    },
    // sculptures
  {
    id: 7,
    title: 'The Thinker',
    artist: 'Auguste Rodin',
    image: victorianTable,
    currentBid: '$8,000,000',
    timeLeft: '5:20:30',
    category: 'Sculptures'
  },
  {
    id: 8,
    title: 'David',
    artist: 'Michelangelo',
    image: heroArt,
    currentBid: '$45,000,000',
    timeLeft: '2:45:15',
    category: 'Sculptures'
  },
  // photography
  {
    id: 9,
    title: 'Moonrise',
    artist: 'Ansel Adams',
    image: girlPearl,
    currentBid: '$3,500,000',
    timeLeft: '1:15:45',
    category: 'Photography'
  }
  ];

  // Upcoming events data
  const upcomingEvents = [
    {
      id: 1,
      title: 'Open Air Art Exhibition',
      date: '30th September',
      location: 'Austin, Tx.',
      ticketsSold: 30,
      totalTickets: 60,
      status: 'available',
      description: 'Step into an open art exhibition where creativity flows without boundaries. This space brings together diverse artists, styles, and perspectives, inviting visitors to explore, interpret, and connect with art in their own way. From bold, contemporary pieces to subtle expressions of emotion, the exhibition celebrates imagination, dialogue, and the shared experience of art in an open, welcoming environment.',
      address: '7423 Willow Creek Drive, Austin, TX 78745',
      mapImage: event_location
    },
    {
      id: 2,
      title: 'Nigerian Art Meet',
      date: '15th October',
      location: 'Lagos, Ng.',
      ticketsSold: 40,
      totalTickets: 60,
      status: 'available',
      description: 'Join us for an inspiring gathering celebrating Nigerian contemporary art and culture. Experience vibrant works from emerging and established artists, engage in meaningful conversations about art\'s role in society, and connect with fellow art enthusiasts. This event showcases the rich diversity and creative excellence of Nigeria\'s art scene.',
      address: '25 Muritala Eletu Way, Osapa, Lagos 1500, Ng.',
      mapImage: event_location
    },
    {
      id: 3,
      title: 'National Museum, Belgrade',
      date: '3rd November',
      location: 'Belgrade, C.',
      ticketsSold: 60,
      totalTickets: 60,
      status: 'sold-out',
      description: 'An exclusive tour of the National Museum\'s latest exhibition featuring masterpieces from Serbian and international artists. This curated experience offers deep insights into the historical and cultural significance of each piece, guided by expert curators who bring the stories behind the art to life.',
      address: 'Trg Republike 1a, Belgrade 11000, Serbia',
      mapImage: event_location
    },
    {
      id: 4,
      title: 'Public Art Festival',
      date: '20th December',
      location: 'London, UK',
      ticketsSold: 10,
      totalTickets: 60,
      status: 'available',
      description: 'Experience art in unexpected places at London\'s premier Public Art Festival. This outdoor celebration transforms the city into an open-air gallery, featuring installations, performances, and interactive exhibitions that challenge perceptions and bring communities together through creative expression.',
      address: 'Trafalgar Square, London WC2N 5DN, United Kingdom',
      mapImage: event_location
    }
  ];
  
  // Art News Data
  const artNews = [
    {
      id: 1,
      category: 'Art and Science',
      title: 'How Art helps in psychology',
      author: 'Linda Howard',
      image: girlPearl,
      featured: false
    },
    {
      id: 2,
      category: 'Art History',
      title: 'The Evolution of Modern Art',
      author: 'Linda Howard',
      image: lostAtSea,
      featured: false
    },
    {
      id: 3,
      category: 'Art Events',
      title: 'How to Find Inspiration for Art',
      author: 'Keryx Akintoye',
      image: victorianTable,
      featured: false
    },
    {
      id: 4,
      category: 'Art and Science',
      title: 'Physicians are using Art to train dogs',
      author: 'Ivan Romanoff',
      image: heroArt,
      featured: true
    },
    {
      id: 5,
      category: 'Art and Finance',
      title: 'First AI artwork sells for $150 million!',
      author: 'Christian Pullisic',
      image: null,
      featured: true
    }
  ];
  

  return (
    <div className="home">

      {/* NAVBAR */}
      <header className="header">
        <div className="header-left">
            <img src={logo} className="logo"/>
            <input className="search" placeholder="Find a Piece"/>
            <div className="header-left-links">
                <a href="#">Sell</a>
                <a href="#">About Us</a>
            </div>
            
            {/* Hamburger Menu Button */}
            <button 
              className="hamburger-menu" 
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              <span></span>
              <span></span>
              <span></span>
            </button>
            
            <div className={`header-right ${isMenuOpen ? 'mobile-menu-open' : ''}`}>
              <h3>{userName}</h3> 
              <img src={user}/>
              <button>Sign Out</button>
            </div>
        </div>
      </header>

        <hr/>
        
      <header>
        <nav className={`sub-nav ${isMenuOpen ? 'mobile-menu-open' : ''}`}>
          <div className="sub-nav-container">
            <a href="#">Popular</a>
            <a href="#">Available</a>
            <a href="#">Events</a>
            <a href="#">News</a>
            <a href="#">Contact</a>
            <a href="#">Newsletter</a>
            <a href="#">Sign Out</a>
          </div>
        </nav>
      </header>

      <hr/>

      {/* HERO */}
      <section className="hero">
        <img src={heroLogo} alt="logo" className="hero-logo" />

        <h1>
          Where <span>Timeless Art</span> <br/> meets <br />
          <strong>Modern</strong> Collectors
        </h1>

        <p>
          Explore a curated selection of remarkable artworks <br />
          and elevate your personal collection.
        </p>
      </section>

      {/* HERO IMAGE */}
      <div className="hero-image">
        <img src={heroArt} alt="Featured artwork" />
      </div>

      <hr/>
      
      {/* FEATURED */}
    <section className="featured">
      <div className="featured-header">
        <h2>Featured Pieces</h2>
        <a href="#">See More</a>
      </div>

      <div className="featured-grid">
        {featuredPieces.map((piece, index) => (
          <div
            key={index}
            className="card"
            onClick={() => {
              setSelectedPiece({
                image: piece.img, 
                title: piece.title,
                artist: piece.author,
                description: piece.description,
              });
              setIsModalOpen(true);
            }}
          >
            <img src={piece.img} alt={piece.alt} />
            <h3>{piece.title}</h3>
            <span>{piece.author}</span>
          </div>
        ))}
      </div>

    </section>
    
    {isModalOpen && (
      <FeaturedModal
        piece={selectedPiece}
        onClose={() => setIsModalOpen(false)}
      />
    )}


      <hr/>


    {/* AVAILABLE PIECES */}
    <section className="available">
      <div className="available-header">
        <h2>Available Pieces</h2>
        <div className="category-dropdown">
          <button 
            className="dropdown-button"
            onClick={() => setIsDropdownOpen(!isDropdownOpen)}
          >
            {selectedCategory}
            <img 
              src={dropdown} 
              style={{ transform: isDropdownOpen ? 'rotate(180deg)' : 'rotate(0deg)' }}
            />
          </button>
          
          {isDropdownOpen && (
            <div className="dropdown-menu">
              {categories.map((category) => (
                <div
                  key={category}
                  className={`dropdown-item ${selectedCategory === category ? 'active' : ''}`}
                  onClick={() => {
                    setSelectedCategory(category);
                    setIsDropdownOpen(false);
                  }}
                >
                  {category}
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

        <div className="available-grid">
          {availablePieces
            .filter(piece => piece.category === selectedCategory) 
            .map((piece) => (
              <div key={piece.id} className="auction-card">
                <img 
                  src={piece.image} 
                  alt={piece.title}
                  className="auction-image"
                />
                <button className="favorite-button">
                  <img src={like}/>
                </button>
                <div className="auction-overlay">
                  <div className="top-part">
                    <h3 className="auction-title">{piece.title}</h3>
                    <div className="time-left">
                          <img src={stopwatch} />
                          {piece.timeLeft}
                        </div>
                    </div>
                  
                  <p className="auction-artist">{piece.artist}</p>
                  <div className="auction-info">
                    <div className="bidding-section">
                      <div className="bid-label">Current Bid</div>
                      <div className="bid-amount">{piece.currentBid}</div>
                      
                    </div>
                    <button 
                      className="bid-button"
                      onClick={() => {
                        setSelectedBidPiece(piece);
                        setIsBidModalOpen(true);
                      }}
                      >
                      Bid
                    </button>
                  </div>
                </div>
              </div>
            ))}
        </div>
      </section>

      {isBidModalOpen && (
        <BidModal
          piece={selectedBidPiece}
          onClose={() => setIsBidModalOpen(false)}
        />
      )}

      <hr/>
      
      {/* UPCOMING EVENTS */}
        <section className="events">
        <div className="events-header">
          <h2>Upcoming Events</h2>
        </div>

        <div className="events-list">
          {upcomingEvents.map((event) => {
            const ticketPercentage = (event.ticketsSold / event.totalTickets) * 100;
            const isSoldOut = event.status === 'sold-out';

            return (
              <div key={event.id} className="event-card" onClick={() => setSelectedEvent(event)}>
                <div className="event-main">
                  <h3 className="event-title">{event.title}</h3>
                  
                  <div className="event-details">
                    <div className="event-detail-item">
                      <img src={calendar}/>
                      <span>{event.date}</span>
                    </div>
                    <div className="event-detail-item">
                    <img src={location}/>
                      <span>{event.location}</span>
                    </div>
                  </div>
                </div>

                <div className="event-tickets">
                  <div className="tickets-info">
                    {isSoldOut ? (
                      <span className="sold-out-text">Sold Out</span>
                    ) : (
                      <span className="tickets-text">
                        {event.ticketsSold}/{event.totalTickets} tickets sold
                      </span>
                    )}
                  </div>
                  <div className="progress-bar">
                    <div 
                      className="progress-fill" 
                      style={{ width: `${ticketPercentage}%` }}
                    ></div>
                  </div>
                </div>

                <div className="event-actions">
                  <div className="social-icons">
                    <button className="social-icon">
                      <img src={instagram}/>
                    </button>
                    <button className="social-icon">
                      <img src={facebook}/>
                    </button>
                    <button className="social-icon">
                      <img src={x}/>
                    </button>
                    <button className="social-icon">
                      <img src={linkedin}/>
                    </button>
                  </div>
                  <button 
                    className={`register-button ${isSoldOut ? 'disabled' : ''}`}
                    disabled={isSoldOut}
                  >
                    Register Now
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        <div className="events-footer">
          <a href="#" className="see-more-link">See More</a>
        </div>
      </section>

      <EventModal 
        event={selectedEvent} 
        onClose={() => setSelectedEvent(null)} 
      />
            
      
      <hr/>

      {/* ART NEWS */}

      <div className="bg"> 
      <section className="news">
        <div className="news-header">
          <h2>Art News</h2>
        </div>

        <div className="news-container">
          {/* Left Column - Small Articles */}
          <div className="news-left">
            {artNews
              .filter(article => !article.featured)
              .map((article) => (
                <div key={article.id} className="news-card-small">
                  <div className="news-image-small">
                    <img src={article.image} alt={article.title} />
                  </div>
                  <div className="news-content-small">
                    <span className="news-category">{article.category}</span>
                    <h3 className="news-title-small">{article.title}</h3>
                    <p className="news-author">By {article.author}</p>
                  </div>
                </div>
              ))}
          </div>

          {/* Right Column - Featured Articles */}
          <div className="news-right">
            {artNews
              .filter(article => article.featured)
              .map((article, index) => (
                <div key={article.id} className={`news-card-large ${index === 0 ? 'main-feature' : ''}`}>
                  {article.image && (
                    <div className="news-image-large">
                      <img src={article.image} alt={article.title} />
                    </div>
                  )}
                  <div className="news-content-large">
                    <span className="news-category">{article.category}</span>
                    <h3 className="news-title-large">{article.title}</h3>
                    <p className="news-author">By {article.author}</p>
                  </div>
                </div>
              ))}
          </div>
        </div>

        <div className="news-footer">
          <a href="#" className="see-more-link">See More</a>
        </div>
      </section>
      </div>
      
      {/* Contact Us */}

      <section className="contact-section">
        <div className="left-part">
          <div className="text-section">
              <h1>Contact Us</h1>
              <p>If you have any questions, feel free to contact us via any of these lines</p>
          </div>
          <div className="contact-details">
              <div className="contact">
                <img src={phone}/>
                <p>+234 903 332 5497</p>
              </div>
              <div className="contact">
                <img src={mail}/>
                <p>bidspirit@gmail.com</p>
              </div>
              <div className="contact">
                <img src={address}/>
                <p>25 Muritala Eletu Way, Osapa, Lagos 1500, Ng.</p>
              </div>
              <div className="contact">
                <img src={clock}/>
                <p>Mondays to Fridays: <br/>
                8:30am - 5:00pm</p>
              </div>
          </div>
        </div>
        <div className="right-part">
          <img src={girlPearl}/>
        </div>
        
      </section>
      
      {/* Newsletter Section */}
      <section className="newsletter-section">
        <div className="newsletter-content">
          <h1>Stay connected with the Art World</h1>
          <p>
            Sign up for our newsletter to get automatic daily updates<br />
            so you can know what's going on
          </p>
          <div className="newsletter-form">
            <input type="email" placeholder="Enter your Email" />
            <button>Sign Up</button>
          </div>
        </div>
      </section>

      {/* Footer Section */}
      <footer className="footer-section">
        <div className="footer-content">
          <div className="footer-column">
            <h3>Company</h3>
            <ul>
              <li>About Us</li>
              <li>Our History</li>
              <li>Careers</li>
              <li>Contact</li>
              <li>Register</li>
            </ul>
          </div>

          <div className="footer-column">
            <h3>Resources</h3>
            <ul>
              <li>Open Source</li>
              <li>Blog</li>
              <li>The Open Art Project</li>
            </ul>
          </div>

          <div className="footer-column">
            <h3>Our Partnerships</h3>
            <ul>
              <li>London Institute of Art</li>
              <li>Nigerian Government</li>
              <li>University of Texas</li>
              <li>Nike Art Gallery</li>
              <li>Akintoye Institute of the Arts</li>
            </ul>
          </div>

          <div className="footer-column">
            <h3>Social Media Links</h3>
            <div className="social-icons">
              <div className="social-icon"><img src={facebook}/></div>
              <div className="social-icon"><img src={instagram}/></div>
              <div className="social-icon"><img src={x}/></div>
              <div className="social-icon"><img src={linkedin}/></div>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <p className="copyright">© 2025 BidSpirit</p>
          <div className="footer-links">
            <span>Legal</span>
            <span>Support</span>
            <span>Affiliates</span>
            <span>Other Services</span>
          </div>
        </div>
      </footer>

    </div>
  );
};

export default Home;