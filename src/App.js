import { useState } from 'react';
import NamePage from './Pages/Prompt';
import Home from './Pages/Home';
import './App.css';

function App() {
  const [currentPage, setCurrentPage] = useState('name'); // 'name' or 'home'
  const [userData, setUserData] = useState({ firstName: '', lastName: '' });

  const handleNameSubmit = (firstName, lastName) => {
    setUserData({ firstName, lastName });
    setCurrentPage('home');
  };

  return (
    <div className="App">
      {currentPage === 'name' && (
        <NamePage onSubmit={handleNameSubmit} />
      )}
      {currentPage === 'home' && (
        <Home userName={userData.firstName} />
      )}
    </div>
  );
}

export default App;