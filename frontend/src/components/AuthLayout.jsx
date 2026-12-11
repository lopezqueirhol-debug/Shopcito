import BrandLogo from './BrandLogo';

// Ilustraciones del panel izquierdo del mockup, una por categoria
const HERO_TILES = [
  {
    background: '#dce6f2',
    stroke: '#1f4e79',
    paths: (
      <>
        <path d="M26 74V62a34 34 0 0 1 68 0v12" />
        <rect x="20" y="70" width="18" height="30" rx="8" />
        <rect x="82" y="70" width="18" height="30" rx="8" />
      </>
    ),
  },
  {
    background: '#f4e1d8',
    stroke: '#8f3a1d',
    paths: (
      <path d="M42 20L18 34l10 18 12-6v54h40V46l12 6 10-18-24-14c-3 8-10 12-18 12s-15-4-18-12z" />
    ),
  },
  {
    background: '#e8ebd2',
    stroke: '#4f5a1e',
    paths: (
      <>
        <path d="M38 56l12-34h20l12 34z" />
        <path d="M60 56v38M42 100h36" />
      </>
    ),
  },
  {
    background: '#ddebe3',
    stroke: '#1e5a40',
    paths: (
      <>
        <circle cx="60" cy="60" r="38" />
        <path d="M60 22v20l-18 13M60 42l18 13M42 55l7 22h22l7-22M49 77l-14 14M71 77l14 14" />
      </>
    ),
  },
];

const AuthLayout = ({ heroTitle, heroText, children }) => (
  <div className="auth-page">
    <section className="auth-page__hero">
      <BrandLogo variant="light" />
      <div className="auth-page__hero-body">
        <div className="auth-page__tiles">
          {HERO_TILES.map((tile) => (
            <div
              key={tile.background}
              className="auth-page__tile"
              style={{ background: tile.background }}
            >
              <svg
                aria-hidden="true"
                width="64"
                height="64"
                viewBox="0 0 120 120"
                fill="none"
                stroke={tile.stroke}
                strokeWidth="3"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                {tile.paths}
              </svg>
            </div>
          ))}
        </div>
        <div className="auth-page__hero-text">
          <h2 className="auth-page__hero-title">{heroTitle}</h2>
          <p className="auth-page__hero-subtitle">{heroText}</p>
        </div>
      </div>
      <span className="auth-page__hero-note">Proyecto final de Programacion Web</span>
    </section>
    <section className="auth-page__panel">{children}</section>
  </div>
);

export default AuthLayout;
