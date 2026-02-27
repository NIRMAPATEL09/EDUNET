import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';

function App() {
  return (
    <Router>
      <div className="flex flex-col min-h-screen">
        <Navbar />
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<Home />} />
            {/* Placeholders for now */}
            <Route path="/login" element={<div className="pt-32 text-center">Login Page Coming Soon</div>} />
            <Route path="/register" element={<div className="pt-32 text-center">Register Page Coming Soon</div>} />
            <Route path="/how-it-works" element={<div className="pt-32 text-center">How It Works Page Coming Soon</div>} />
            <Route path="/emergency" element={<div className="pt-32 text-center text-red-500 font-bold">EMERGENCY PAGE</div>} />
            <Route path="*" element={<div className="pt-32 text-center">404 - Page Not Found</div>} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
}

export default App;
