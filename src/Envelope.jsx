import React, { useState } from 'react';
import './Envelope.css';

const Envelope = ({ onOpen, onMusicStart, guestName }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [isExtracted, setIsExtracted] = useState(false);

  const handleOpen = () => {
    if (isOpen) return;

    setIsOpen(true);
    onMusicStart();
    setTimeout(() => {
      setIsExtracted(true);
      setTimeout(() => {
        onOpen();
      }, 1000); 
    }, 800); 
  };

  return (
    <div className="envelope-screen">
      <div className={`envelope-container ${isOpen ? 'open' : ''}`}>
        <div className={`envelope ${isOpen ? 'open' : ''}`}>
          
          <div className="envelope-front">
            <h1 className="envelope-title">Sammy Dakota</h1>
            <p className="envelope-subtitle">Tienes una invitación especial</p>
          </div>
          
          <div className="envelope-flap"></div>
          
          {/* Mover el sello después de la solapa en el JSX asegura que se renderice encima */}
          <div className="wax-seal" onClick={handleOpen}>
            SD
          </div>
          
          <div className={`card ${isExtracted ? 'extracted' : ''}`}>
             <div className="card-inner">
                <p>Invitación para:</p>
                <h2>{guestName || "Nuestro Invitado Especial"}</h2>
             </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Envelope;
