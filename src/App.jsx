import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './components/Home';
import Footer from './components/Footer';
import './index.css';

// Placeholder components for new pages
const About = () => <div style={{ paddingTop: '100px', textAlign: 'center', height: '60vh' }}><h2>About Page (Coming Soon)</h2></div>;
const Contact = () => <div style={{ paddingTop: '100px', textAlign: 'center', height: '60vh' }}><h2>Contact Page (Coming Soon)</h2></div>;

function App() {
  return (
    <Router>
      <div className="App">
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
        <Footer />
      </div>
    </Router>
  );
}

export default App;
