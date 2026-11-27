import { useState, useContext } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { FiRefreshCw, FiArrowRight } from 'react-icons/fi';
import { AppContext } from '../../context/AppContext';
import './ServerError.css';

const ServerError = ({ onRetry }) => {
  const [isRetrying, setIsRetrying] = useState(false);
  const context = useContext(AppContext);
  const location = useLocation();

  const handleRetry = async () => {
    setIsRetrying(true);
    try {
      if (typeof onRetry === 'function') {
        await onRetry();
      } else if (context?.obtenerProductos && location.pathname === '/') {
        await context.obtenerProductos();
      } else {
        setTimeout(() => {
          window.location.reload();
        }, 900);
        return;
      }
    } finally {
      setTimeout(() => {
        setIsRetrying(false);
      }, 900);
    }
  };

  return (
    <div className="server-error-container">
      <div
        className={`se-stage animate-fade-in ${isRetrying ? 'is-reconnecting' : ''}`}
      >
        <div className="se-grid">
          {/* Columna izquierda: Identidad tipográfica y acciones */}
          <div className="se-copy">
            <span className="se-eyebrow">
              BloqueMundo · Estado del catálogo
            </span>

            <h1 className="se-title">
              Se desconectó una pieza del{' '}
              <span className="se-title-highlight">catálogo</span>
            </h1>

            <p className="se-desc">
              No pudimos establecer conexión con el servidor de productos en
              este momento. Tu sesión y las piezas de tu carrito siguen
              guardadas.
            </p>

            <div className="se-actions">
              <button
                type="button"
                className={`se-retry-btn ${isRetrying ? 'loading' : ''}`}
                onClick={handleRetry}
                disabled={isRetrying}
              >
                <FiRefreshCw
                  className={`se-retry-icon ${isRetrying ? 'spinning' : ''}`}
                  size={18}
                  aria-hidden="true"
                />
                <span>
                  {isRetrying
                    ? 'Encastrando conexión...'
                    : 'Reintentar conexión'}
                </span>
              </button>

              {location.pathname !== '/' && (
                <Link to="/" className="se-home-link">
                  <span>Volver al inicio</span>
                  <FiArrowRight size={16} aria-hidden="true" />
                </Link>
              )}
            </div>

            <div className="se-status-strip" aria-live="polite">
              <span
                className={`se-status-stud ${isRetrying ? 'retrying' : ''}`}
                aria-hidden="true"
              />
              <span className="se-status-text">
                {isRetrying
                  ? 'Verificando disponibilidad de la base de datos...'
                  : 'Servidor de catálogo en mantenimiento o sin respuesta'}
              </span>
            </div>
          </div>

          {/* Columna derecha: Diorama táctil de ensamblaje LEGO */}
          <div className="se-blueprint" aria-hidden="true">
            <div className="se-blueprint-header">
              <span className="se-step-number">PASO 01</span>
              <span className="se-part-code">CONEXIÓN · 2×4</span>
            </div>

            <div className="se-diorama">
              <svg
                viewBox="0 0 360 230"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                className="se-brick-svg"
              >
                {/* Sombra sobre la placa base */}
                <ellipse
                  cx="180"
                  cy="192"
                  rx="132"
                  ry="10"
                  fill="rgba(0, 0, 0, 0.38)"
                />

                {/* Placa Base LEGO Gris Oscura */}
                <g className="se-baseplate">
                  <rect
                    x="36"
                    y="174"
                    width="288"
                    height="16"
                    rx="4"
                    fill="#2b2b2e"
                  />
                  <rect
                    x="36"
                    y="184"
                    width="288"
                    height="6"
                    rx="2"
                    fill="#1f1f22"
                  />
                  {[56, 84, 112, 140, 168, 196, 224, 252, 280, 304].map(
                    (cx) => (
                      <rect
                        key={cx}
                        x={cx - 7}
                        y="168"
                        width="14"
                        height="6"
                        rx="2"
                        fill="#3a3a3f"
                      />
                    )
                  )}
                </g>

                {/* Bloque Inferior Fijo: Amarillo LEGO (#FFD700) */}
                <g className="se-brick-bottom">
                  {/* Studs del bloque amarillo */}
                  {[108, 156, 204, 252].map((cx) => (
                    <g key={cx}>
                      <rect
                        x={cx - 12}
                        y="112"
                        width="24"
                        height="10"
                        rx="3"
                        fill="#FFD700"
                      />
                      <rect
                        x={cx - 12}
                        y="112"
                        width="10"
                        height="10"
                        rx="2"
                        fill="#FFE34D"
                      />
                    </g>
                  ))}
                  {/* Cuerpo principal amarillo */}
                  <rect
                    x="80"
                    y="120"
                    width="200"
                    height="48"
                    rx="5"
                    fill="#FFD700"
                  />
                  {/* Bisel inferior de volumen 3D */}
                  <rect
                    x="80"
                    y="156"
                    width="200"
                    height="12"
                    rx="3"
                    fill="#CCA600"
                  />
                  {/* Reflejo superior */}
                  <rect
                    x="86"
                    y="125"
                    width="188"
                    height="3"
                    rx="1.5"
                    fill="#FFF099"
                    fillOpacity="0.65"
                  />
                </g>

                {/* Guías de encastre (Manual de instrucciones LEGO) */}
                <g className="se-snap-guides">
                  <line
                    x1="108"
                    y1="78"
                    x2="108"
                    y2="110"
                    stroke="#FFD700"
                    strokeWidth="2"
                    strokeDasharray="4 4"
                    strokeOpacity="0.55"
                  />
                  <line
                    x1="252"
                    y1="78"
                    x2="252"
                    y2="110"
                    stroke="#FFD700"
                    strokeWidth="2"
                    strokeDasharray="4 4"
                    strokeOpacity="0.55"
                  />
                </g>

                {/* Bloque Superior Desacoplado: Rojo LEGO (#E3000B) */}
                <g className="se-brick-top">
                  {/* Studs del bloque rojo */}
                  {[108, 156, 204, 252].map((cx) => (
                    <g key={cx}>
                      <rect
                        x={cx - 12}
                        y="22"
                        width="24"
                        height="10"
                        rx="3"
                        fill="#E3000B"
                      />
                      <rect
                        x={cx - 12}
                        y="22"
                        width="10"
                        height="10"
                        rx="2"
                        fill="#FF3B47"
                      />
                    </g>
                  ))}
                  {/* Cuerpo principal rojo */}
                  <rect
                    x="80"
                    y="30"
                    width="200"
                    height="48"
                    rx="5"
                    fill="#E3000B"
                  />
                  {/* Bisel inferior de volumen 3D */}
                  <rect
                    x="80"
                    y="66"
                    width="200"
                    height="12"
                    rx="3"
                    fill="#A80008"
                  />
                  {/* Reflejo superior */}
                  <rect
                    x="86"
                    y="35"
                    width="188"
                    height="3"
                    rx="1.5"
                    fill="#FF8A90"
                    fillOpacity="0.55"
                  />
                </g>
              </svg>
            </div>

            <div className="se-blueprint-footer">
              <span>SERVIDOR</span>
              <span className="se-blueprint-divider" />
              <span>{isRetrying ? 'ENCASTRANDO...' : 'DESACOPLADO'}</span>
              <span className="se-blueprint-divider" />
              <span>CATÁLOGO</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ServerError;
