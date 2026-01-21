import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import logo from '../assets/LogoUfficialeTrasp.png';
import './SplashScreen.css';

const SplashScreen = () => {
  const navigate = useNavigate();

  useEffect(() => {
    // Dopo 5 secondi passa automaticamente alla schermata di login
    const timer = setTimeout(() => {
      navigate('/signin');
    }, 5000);

    return () => clearTimeout(timer);
  }, [navigate]);

  return (
    <div className="splash-screen">
      <div className="splash-content">
        <div className="logo-splash">
          <img src={logo} alt="Guidely" className="logo-image-splash" />
        </div>
        <div className="splash-tagline">
          <h2>Guide Management Simplified</h2>
        </div>
      </div>
    </div>
  );
};

export default SplashScreen;
