import { useState, useEffect } from 'react';
import VideoBackground from './components/VideoBackground';
import MusicWidget from './components/MusicWidget';
import Keyboard from './components/Keyboard';
import SocialIcons from './components/SocialIcons';
import { IconLightning, IconInfo, IconDocument, IconKeyboard, IconPeople } from './components/Icons';
import { config } from './config';
import './App.css';

function App() {
  const [loadFraction, setLoadFraction] = useState(0);
  const [statusText, setStatusText] = useState('Initializing FiveM...');
  const [resourceCount, setResourceCount] = useState(0);
  const [showKeybinds, setShowKeybinds] = useState(false);
  const [keybindDialog, setKeybindDialog] = useState(null);
  const [showRules, setShowRules] = useState(false);
  const [showChangelogs, setShowChangelogs] = useState(false);
  const [showStaff, setShowStaff] = useState(false);
  const [staffIndex, setStaffIndex] = useState(0);
  const [logoError, setLogoError] = useState(false);

  // Apply theme colours from config to CSS variables
  useEffect(() => {
    const root = document.documentElement;
    const colors = config.colors || {};
    const map = {
      bgDark: '--bg-dark',
      bgPanel: '--bg-panel',
      bgCard: '--bg-card',
      border: '--border',
      accent: '--accent',
      accentDim: '--accent-dim',
      accentHover: '--accent-hover',
      text: '--text',
      textMuted: '--text-muted',
      success: '--success',
      error: '--error',
      gradientAccent: '--gradient-accent',
    };
    Object.entries(map).forEach(([key, cssVar]) => {
      if (colors[key] != null && colors[key] !== '') {
        root.style.setProperty(cssVar, colors[key]);
      }
    });
  }, []);

  useEffect(() => {
    const onMessage = (event) => {
      const { eventName, loadFraction: fraction } = event.data || {};
      if (eventName === 'loadProgress' && typeof fraction === 'number') {
        setLoadFraction(fraction);
        if (fraction >= 1) setStatusText('Loading complete');
        else if (fraction > 0.7) setStatusText('Almost there...');
        else if (fraction > 0.3) setStatusText('Loading server resources...');
        else setStatusText('Initializing FiveM...');
      }
      if (eventName === 'onDataFileEntry') {
        setResourceCount((c) => c + 1);
      }
      if (eventName === 'startDataFileEntries') {
        setResourceCount(0);
      }
    };
    window.addEventListener('message', onMessage);
    return () => window.removeEventListener('message', onMessage);
  }, []);

  const openLink = (url) => {
    if (url && url !== '#') window.open(url, '_blank');
  };

  const handleKeybindsClick = () => {
    if (config.links.keybinds && config.links.keybinds !== '#') {
      window.open(config.links.keybinds, '_blank');
    } else {
      setShowKeybinds(true);
    }
  };

  const handleRulesClick = () => {
    if (config.links.rules && config.links.rules !== '#') {
      window.open(config.links.rules, '_blank');
    } else {
      setShowRules(true);
    }
  };

  const handleChangelogsClick = () => {
    if (config.links.changelogs && config.links.changelogs !== '#') {
      window.open(config.links.changelogs, '_blank');
    } else {
      setShowChangelogs(true);
    }
  };

  return (
    <div className="app">
      {config.videoEnabled !== false && (
        <VideoBackground
          source={config.videoSource}
          type={config.videoType}
          muted={config.videoMuted}
          className="app__video"
        />
      )}
      <div className="colour-overlay" aria-hidden />

      <header className="header">
        <div className="header__logo">
          {logoError ? (
            <span className="header__logo-icon">W</span>
          ) : (
            <>
              <img
                src="./images/logo.png"
                alt=""
                className="header__logo-img--sr"
                onError={() => setLogoError(true)}
              />
              <div className="header__logo-gradient" aria-hidden />
            </>
          )}
        </div>
        {config.brandingEnabled !== false && (
          <div className="header__branding">
            <span className="header__branding-server">{config.serverName}</span>
            <span className="header__branding-tagline">{config.tagline}</span>
            <span className="header__branding-community">{config.communityName}</span>
            <span className="header__branding-slogan">{config.slogan}</span>
          </div>
        )}
      </header>

      <div className="header-right">
        {config.socialEnabled !== false && (
          <SocialIcons social={config.social || {}} />
        )}
        {config.staffEnabled !== false && (
          <button
            type="button"
            className="nav__btn header-right__staff"
            onClick={() => { setShowStaff(true); setStaffIndex(0); }}
          >
            <IconPeople className="nav__btn-icon" size={18} />
            Staff
          </button>
        )}
      </div>

      <main className="main">
        <div className="panel">
          <div className="loading-section">
            <div className="loading-section__row">
              <span className="loading-section__label">
                <IconLightning className="loading-section__icon" size={18} />
                Initializing server {Math.round(loadFraction * 100)}%
              </span>
            </div>
            <p className="loading-section__status">{statusText}</p>
            <p className="loading-section__resources">
              Loading server resources...
              <span className="loading-section__count">{resourceCount} resources processed</span>
            </p>
            <div className="progress-bar">
              <div className="progress-bar__fill" style={{ width: `${loadFraction * 100}%` }} />
            </div>
          </div>

          {config.tipEnabled !== false && <p className="tip">{config.tip}</p>}

          <nav className="panel-nav">
            {config.rulesEnabled !== false && (
              <button type="button" className="nav__btn" onClick={handleRulesClick}>
                <IconInfo className="nav__btn-icon" size={18} />
                View Server Rules
              </button>
            )}
            {config.changelogsEnabled !== false && (
              <button type="button" className="nav__btn" onClick={handleChangelogsClick}>
                <IconDocument className="nav__btn-icon" size={18} />
                View Change Logs
              </button>
            )}
            {config.keybindsEnabled !== false && (
              <button type="button" className="nav__btn" onClick={handleKeybindsClick}>
                <IconKeyboard className="nav__btn-icon" size={18} />
                View Keybinds
              </button>
            )}
          </nav>
        </div>
      </main>

      {config.musicEnabled !== false && (
        <aside className="music-widget-wrap">
          <MusicWidget tracks={config.musicTracks} volume={config.musicVolume} />
        </aside>
      )}

      {config.rulesEnabled !== false && showRules && (
        <div
          className="modal-overlay"
          role="dialog"
          aria-label="Server Rules"
          onClick={(e) => e.target === e.currentTarget && setShowRules(false)}
        >
          <div className="modal-panel" onClick={(e) => e.stopPropagation()}>
            <div className="modal-panel__header">
              <h2 className="modal-panel__title">Server Rules</h2>
              <button type="button" className="modal-panel__back" onClick={() => setShowRules(false)}>
                Back to Loading
              </button>
            </div>
            <ul className="modal-list">
              {(config.rules || []).map((rule, i) => (
                <li key={i}>{rule}</li>
              ))}
            </ul>
          </div>
        </div>
      )}

      {config.changelogsEnabled !== false && showChangelogs && (
        <div
          className="modal-overlay"
          role="dialog"
          aria-label="Change Logs"
          onClick={(e) => e.target === e.currentTarget && setShowChangelogs(false)}
        >
          <div className="modal-panel" onClick={(e) => e.stopPropagation()}>
            <div className="modal-panel__header">
              <h2 className="modal-panel__title">Change Logs</h2>
              <button type="button" className="modal-panel__back" onClick={() => setShowChangelogs(false)}>
                Back to Loading
              </button>
            </div>
            <div className="changelogs-list">
              {(config.changelogs || []).map((entry, i) => (
                <div key={i} className="changelogs-entry">
                  <div className="changelogs-entry__head">
                    <span className="changelogs-entry__version">{entry.version}</span>
                    <span className="changelogs-entry__date">{entry.date}</span>
                  </div>
                  <ul className="changelogs-entry__items">
                    {(entry.items || []).map((item, j) => (
                      <li key={j}>{item}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {config.keybindsEnabled !== false && showKeybinds && (
        <div
          className="modal-overlay"
          role="dialog"
          aria-label="Keybinds"
          onClick={(e) => e.target === e.currentTarget && setShowKeybinds(false)}
        >
          <div className="keybinds-panel modal-panel" onClick={(e) => e.stopPropagation()}>
            <div className="keybinds-panel__header modal-panel__header">
              <h2 className="keybinds-panel__title modal-panel__title">Keybinds</h2>
              <button
                type="button"
                className="keybinds-panel__back modal-panel__back"
                onClick={() => setShowKeybinds(false)}
              >
                Back to Loading
              </button>
            </div>
            <Keyboard
              keys={config.keys}
              onKeyClick={(id, info) => setKeybindDialog({ id, info })}
            />
            {keybindDialog && (
              <div
                className="keybind-dialog-overlay"
                role="dialog"
                aria-label="Keybind"
                onClick={() => setKeybindDialog(null)}
              >
                <div
                  className="keybind-dialog modal-panel"
                  onClick={(e) => e.stopPropagation()}
                >
                  <div className="keybind-dialog__header">
                    <kbd className="keybind-dialog__key">{keybindDialog.id}</kbd>
                    <button
                      type="button"
                      className="keybind-dialog__close"
                      onClick={() => setKeybindDialog(null)}
                      aria-label="Close"
                    >
                      ×
                    </button>
                  </div>
                  <p className="keybind-dialog__desc">
                    {keybindDialog.info || 'No keybind assigned'}
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {config.staffEnabled !== false && showStaff && (() => {
        const staffList = (config.staff || []).map((entry) => {
          if (typeof entry === 'string') return { name: entry, role: '', photo: '' };
          return {
            name: entry.name || entry.role || '',
            role: entry.role || '',
            photo: entry.photo || '',
          };
        });
        const hasMultiple = staffList.length > 1;
        return (
          <div
            className="modal-overlay"
            role="dialog"
            aria-label="Staff"
            onClick={(e) => e.target === e.currentTarget && setShowStaff(false)}
          >
            <div className="modal-panel staff-modal" onClick={(e) => e.stopPropagation()}>
              <div className="modal-panel__header">
                <h2 className="modal-panel__title">Staff</h2>
                <button type="button" className="modal-panel__back" onClick={() => setShowStaff(false)}>
                  Back to Loading
                </button>
              </div>
              <div className="staff-slider">
                <div
                  className="staff-slider__track"
                  style={{ transform: `translateX(-${staffIndex * 100}%)` }}
                >
                  {staffList.map((entry, i) => (
                    <div key={i} className="staff-slider__slide">
                      <div className="staff-card">
                        <div className="staff-card__photo-wrap">
                          {entry.photo && entry.photo.trim() ? (
                            <img
                              src={entry.photo}
                              alt=""
                              className="staff-card__photo"
                              onError={(e) => { e.target.style.display = 'none'; e.target.nextElementSibling?.classList.add('staff-card__placeholder--show'); }}
                            />
                          ) : null}
                          <div className={`staff-card__placeholder ${!(entry.photo && entry.photo.trim()) ? 'staff-card__placeholder--show' : ''}`}>
                            <span className="staff-card__placeholder-text">
                              {(entry.name || '?').trim().slice(0, 2).toUpperCase()}
                            </span>
                          </div>
                        </div>
                        <h3 className="staff-card__name">{entry.name || '—'}</h3>
                        {entry.role ? <p className="staff-card__role">{entry.role}</p> : null}
                      </div>
                    </div>
                  ))}
                </div>
                {hasMultiple && (
                  <>
                    <button
                      type="button"
                      className="staff-slider__btn staff-slider__btn--prev"
                      onClick={() => setStaffIndex((i) => Math.max(0, i - 1))}
                      aria-label="Previous staff"
                    >
                      ‹
                    </button>
                    <button
                      type="button"
                      className="staff-slider__btn staff-slider__btn--next"
                      onClick={() => setStaffIndex((i) => Math.min(staffList.length - 1, i + 1))}
                      aria-label="Next staff"
                    >
                      ›
                    </button>
                    <div className="staff-slider__dots">
                      {staffList.map((_, i) => (
                        <button
                          key={i}
                          type="button"
                          className={`staff-slider__dot ${i === staffIndex ? 'staff-slider__dot--active' : ''}`}
                          onClick={() => setStaffIndex(i)}
                          aria-label={`Go to staff ${i + 1}`}
                        />
                      ))}
                    </div>
                  </>
                )}
              </div>
            </div>
          </div>
        );
      })()}
    </div>
  );
}

export default App;
