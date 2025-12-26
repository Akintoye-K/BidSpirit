import { useState } from "react";
import "./Prompt.css";
import logo from "../Assets/logo.png";

const NamePage = ({ onSubmit }) => {
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault(); // 🚨 stops page reload

    if (!firstName.trim() || !lastName.trim()) return;

    onSubmit(firstName, lastName); // 🚀 switch to Home
  };

  return (
    <div className="name-page">
      <div className="card">
        <img src={logo} alt="BidSpirit logo" className="prompt-logo" />

        <h1>Let’s start with your name.</h1>
        <p className="subtitle">
          Our app requires a users name to function properly.
        </p>

        <form className="form" onSubmit={handleSubmit}>
          <input
            type="text"
            placeholder="First Name"
            value={firstName}
            onChange={(e) => setFirstName(e.target.value)}
          />

          <input
            type="text"
            placeholder="Last Name"
            value={lastName}
            onChange={(e) => setLastName(e.target.value)}
          />

          <button type="submit">CONTINUE</button>
        </form>

        <footer>© 2025 BidSpirit</footer>
      </div>
    </div>
  );
};

export default NamePage;
