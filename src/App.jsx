import { useState, useEffect } from 'react'
import './App.css'
import fotoRetrato from './fotos/fotodelaniña-optimized.jpg'
import foto1 from './fotos/Marco floral transparente rosa y dorado.png'
import foto2 from './fotos/Marco dorado barroco simétrico.png'
import foto3 from './fotos/Marco floral simétrico en oro y lirios rosas.png'
import Countdown from './Countdown';
import Envelope from './Envelope';
import { MousePointer2, MapPin, MessageCircle, Gift, Shirt, Mail, Sparkles } from 'lucide-react';

export const invitados = [
  { id: 1, nombre: "SR. HECTOR AGUDELO Y SEÑORA" },
  { id: 2, nombre: "SR. HECTOR AGUDELO SEÑORA E HIJOS" },
  { id: 3, nombre: "SR. RICARDO GOMEZ Y SEÑORA" },
  { id: 4, nombre: "SRA. JOHANA ARDILA" },
  { id: 5, nombre: "SR. JORGE LOPEZ SEÑORA E HIJO" },
  { id: 6, nombre: "SR. GILBERTO CONDE Y SEÑORA" },
  { id: 7, nombre: "SR. ALEX CONDE" },
  { id: 8, nombre: "SR. GERMAN CARDENAS Y SEÑORA" },
  { id: 9, nombre: "SRA. LUISA CARDENAS" },
  { id: 10, nombre: "SR. LUIS EDUARDO CARMONA Y SEÑORA" },
  { id: 11, nombre: "SR. JEFERSON LONDOÑO SEÑORA E HIJA" },
  { id: 12, nombre: "SR. CARLOS VILLALOBOS SEÑORA E HIJAS" },
  { id: 13, nombre: "SR. LUIS ERNESTO TOVAR SEÑORA E HIJOS" },
  { id: 14, nombre: "SR. JUANCARLOS CONDE SEÑORA E HIJO" },
  { id: 15, nombre: "SR. EDISON HERNANDEZ SEÑORA E HIJA" },
  { id: 16, nombre: "SR. MAURICIO SEÑORA E HIJOS" },
  { id: 17, nombre: "SR. DARIEL ARDILA Y SEÑORA" },
  { id: 18, nombre: "SR. JOSE HORTUA SEÑORA E HIJAS" },
  { id: 19, nombre: "SRA. PATRICIA HERNANDEZ" },
  { id: 20, nombre: "SRA. BERTHA PARRADO E HIJA" },
  { id: 21, nombre: "SR. JHONATAN PARRADO SEÑORA E HIJOS" },
  { id: 22, nombre: "SR. JAVIER GALVIS SEÑORA E HIJA" },
  { id: 23, nombre: "SRA. YESSICA E HIJOS" },
  { id: 24, nombre: "SR. TITO CARDENAS Y SEÑORA" },
  { id: 25, nombre: "SR. BRAYAN SEÑORA E HIJOS" },
  { id: 26, nombre: "SRA. MAIDA SERNA E HIJA" },
  { id: 27, nombre: "SRA. ISABELLA HERNANDEZ" },
  { id: 28, nombre: "SRTA. CATTLEYA HOLGIN" },
  { id: 29, nombre: "DAVID ROBAYO" },
  { id: 30, nombre: "SRTA. LAURA PARRADO" },
  { id: 31, nombre: "FABRISIO ABRIL" },
  { id: 32, nombre: "ERIC DAVID MURILLO" },
  { id: 33, nombre: "NATHAN JEAN PAUL DEL CASTILLO" },
  { id: 34, nombre: "SR. NERARDO CARDENAS SEÑORA E HIJOS" },
  { id: 35, nombre: "SR. YESIT ARDILA" }
];

function App() {
  const [isOpened, setIsOpened] = useState(false);
  const [nombreInvitado, setNombreInvitado] = useState("");
  const [musicStarted, setMusicStarted] = useState(false);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    let id = params.get('id');

    // Si no encuentra ?id=X, intenta obtenerlo de la ruta (p.ej. /1)
    if (!id) {
      const pathParts = window.location.pathname.split('/');
      id = pathParts[1];
    }

    if (id) {
      const invitado = invitados.find(inv => inv.id === parseInt(id));
      if (invitado) {
        setNombreInvitado(invitado.nombre);
      }
    }
  }, []);

  const musicPlayer = musicStarted ? (
    <div className="music-player">
      <iframe
        src="https://www.youtube-nocookie.com/embed/miAYBACc5dw?autoplay=1&playsinline=1"
        title="Cancion de la invitacion"
        allow="autoplay; encrypted-media; picture-in-picture; web-share"
        referrerPolicy="strict-origin-when-cross-origin"
        allowFullScreen
      />
    </div>
  ) : null;

  if (!isOpened) {
    return (
      <>
        <Envelope
          onOpen={() => setIsOpened(true)}
          onMusicStart={() => setMusicStarted(true)}
          guestName={nombreInvitado}
        />
        {musicPlayer}
      </>
    );
  }

  return (
    <>
      <div className="app">
      {/* Fondo: imágenes en secuencia */}
      <div className="background">
        <img src={foto1} alt="Marco 1" className="bg-img" />
        <img src={foto2} alt="Marco 2" className="bg-img bg-img-2" />
        <img src={foto3} alt="Marco 3" className="bg-img bg-img-3" />
      </div>

      {/* Contenido: texto encima */}
      <div className="content">
        <div style={{ marginTop: '0px' }}> {/* Subido todo el contenido al quitar el margin-top */}
          <h1 className="title">Sammy Dakota</h1>
          <div className="portrait-frame">
            <img src={fotoRetrato} alt="Sammy Dakota" />
          </div>
          <h2 className="subtitle">XV AÑOS</h2>
          <p className="invitation-text">
            Celebro mis XV años con la alegría de compartir este momento especial con quienes más quiero.
            Te espero para hacer de esta noche, un recuerdo inolvidable.
          </p>

          <div className="invitation-for-section">
            <p className="invitation-for-label">INVITACION PARA:</p>
            <h2 className="guest-name" style={{ fontSize: '1.8rem', marginTop: '0' }}>{nombreInvitado || "Nuestro Invitado Especial"}</h2>
          </div>

          <div className="date">
            <span className="date-text">09 de enero</span>
            <span className="date-year">2027</span>
            <span className="time-text">7:00 pm</span>
          </div>


          <div className="dress-gifts-container">
            <div className="info-item">
              <div className="icon-wrapper-small">
                <Sparkles size={32} />
              </div>
              <p>Ellas:<br/>Vestido</p>
            </div>
            <div className="info-item">
              <div className="icon-wrapper-small">
                <Shirt size={32} />
              </div>
              <p>Ellos:<br/>Camisa, pantalón azul y zapatos cafés</p>
            </div>
            <div className="info-item">
              <div className="icon-wrapper-small">
                <Mail size={32} />
              </div>
              <p>Lluvia<br/>de sobres</p>
            </div>
          </div>

          <Countdown />
        </div>

        <div className="instructions">
          <p>Descubre los detalles de mi celebración</p>
          <MousePointer2 className="select-icon" size={28} />
        </div>

        <div className="functions">
          <a href="https://www.google.com/maps?q=4.105971813201904,-73.55353546142578&z=17&hl=es" target="_blank" rel="noopener noreferrer" className="function-link">
            <div className="icon-wrapper">
              <MapPin size={30} />
            </div>
            <p className="artistic-text">Ubicación</p>
          </a>
          <a href="https://wa.me/573143194326" target="_blank" rel="noopener noreferrer" className="function-link">
            <div className="icon-wrapper">
              <MessageCircle size={30} />
            </div>
            <p className="artistic-text">Asistencia</p>
          </a>
          <a href="#" className="function-link">
            <div className="icon-wrapper">
              <Gift size={30} />
            </div>
            <p className="artistic-text">Lluvia de sobres</p>
          </a>
        </div>

        <div className="closing-info">
          <p className="closing-message">¡Esperamos contar con tu presencia en este día tan especial!</p>
        </div>
      </div>
      </div>
      {musicPlayer}
    </>
  )
}

export default App

