import { useEffect, useState, type CSSProperties } from 'react';

const revealItems = [
  {
    title: 'Описание',
    text: 'Романтична почивка на едно прекрасно и спокойно място в Гърция, чакащо само поканените да се насладят на изживяването',
  },
  {
    title: 'Поканени:',
    isGuests: true,
  },
  {
    title: 'Дати',
    detailLines: [
      { label: 'Заминаваме на:', value: '17 Юли 2026' },
      { label: 'Връщане на:', value: '21 Юли 2026' },
    ],
  },
  {
    title: 'Транспортно средство',
    isTransport: true,
  },
  {
    title: 'Град',
    text: 'Polykhrono, Greece',
  },
  {
    title: 'Къде ще прекараме вечерите си (повечето време):',
    text: 'Roditsa Patritsia Apartments',
    isApartment: true,
  },
  {
    title: 'Приемате ли поканата?',
    isDecision: true,
  },
];

const floatingEmojis = ['💙', '💖', '🏖️', '🏝️', '⛱️', '🌊', '💕', '☀️', '💘', '🐚'];
const mainTitle = 'Тържествена покана';
const titleWords = mainTitle.split(' ');
const confettiColors = ['#ff7aa2', '#ffd166', '#7bdff2', '#b2f7ef', '#f7aef8', '#9bf6ff'];

function App() {
  const [showHeartbreak, setShowHeartbreak] = useState(false);
  const [celebrationPhase, setCelebrationPhase] = useState<'idle' | 'drop' | 'dance'>('idle');
  const [showConfetti, setShowConfetti] = useState(false);

  useEffect(() => {
    if (celebrationPhase !== 'drop') {
      return;
    }

    const danceTimer = window.setTimeout(() => {
      setCelebrationPhase('dance');
    }, 1600);

    return () => {
      window.clearTimeout(danceTimer);
    };
  }, [celebrationPhase]);

  useEffect(() => {
    if (celebrationPhase === 'idle') {
      document.body.style.overflow = '';
      return;
    }

    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = '';
    };
  }, [celebrationPhase]);

  const handleYes = () => {
    setShowHeartbreak(false);
    setShowConfetti(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setCelebrationPhase('drop');
  };

  const handleNo = () => {
    setCelebrationPhase('idle');
    setShowConfetti(false);
    setShowHeartbreak(true);
  };

  const handleRetry = () => {
    setShowHeartbreak(false);
  };

  if (showHeartbreak) {
    return (
      <main className="heartbreak-screen">
        <h1>Разби ми сърцето 💔</h1>
        <button type="button" className="retry-button" onClick={handleRetry}>
          Давам ти шанс да размислиш
        </button>
      </main>
    );
  }

  return (
    <main className="page">
      <div className="background-layer background-layer--one" />
      <div className="background-layer background-layer--two" />
      <div className="emoji-rain" aria-hidden="true">
        {Array.from({ length: 36 }).map((_, index) => (
          <span
            className="emoji-float"
            key={`emoji-${index}`}
            style={{
              '--x': `${(index * 11) % 100}%`,
              '--delay': `${(index % 7) * 0.7}s`,
              '--duration': `${8 + (index % 6) * 1.4}s`,
              '--size': `${1 + (index % 3) * 0.25}rem`,
            } as CSSProperties}
          >
            {floatingEmojis[index % floatingEmojis.length]}
          </span>
        ))}
      </div>

      <section
        className={`invite-card ${celebrationPhase === 'idle' ? '' : 'invite-card--hidden'}`}
      >
        <header className="hero-title">
          <h1 aria-label={mainTitle}>
            {titleWords.map((word, wordIndex) => (
              <span className="title-word" key={`${word}-${wordIndex}`}>
                {word.split('').map((char, charIndex) => {
                  const delay = (wordIndex * 5 + charIndex) * 0.08;
                  return (
                    <span
                      key={`${char}-${charIndex}`}
                      className="title-letter"
                      style={{ animationDelay: `${delay}s` }}
                    >
                      {char}
                    </span>
                  );
                })}
              </span>
            ))}
          </h1>
        </header>

        {revealItems.map((item, index) => (
          <article
            className="reveal-block"
            key={item.title}
            style={{ animationDelay: `${0.8 + index * 1.2}s` }}
          >
            <h2>{item.title}</h2>

            {item.isGuests ? (
              <div className="guest-frames">
                <div className="guest-frame">
                  <img
                    src="/b4426898-d707-40d1-827e-14e7f87cc6f9.jfif"
                    alt="Guest 1"
                    className="guest-image"
                  />
                </div>
                <div className="guest-frame">
                  <img
                    src="/e73e0f41-75e2-4baf-8f94-2d9af3e0be62.jfif"
                    alt="Guest 2"
                    className="guest-image"
                  />
                </div>
              </div>
            ) : item.isTransport ? (
              <div className="transport-frame">
                <img src="/db56c1a3-73cd-4f8a-8b58-194e81110cb7.jfif" alt="Транспортно средство" className="transport-image" />
              </div>
            ) : item.isApartment ? (
              <>
                <p>{item.text}</p>
                <div className="apartment-frame">
                  <img
                    src="/241396568.jpg"
                    alt="Roditsa Patritsia Apartments"
                    className="apartment-image"
                  />
                </div>
              </>
            ) : item.isDecision ? (
              <div className="decision-buttons">
                <button
                  type="button"
                  className="decision-button decision-button--yes"
                  onClick={handleYes}
                >
                  Да
                </button>
                <button
                  type="button"
                  className="decision-button decision-button--no"
                  onClick={handleNo}
                >
                  Не
                </button>
              </div>
            ) : (
              <>
                <p>{item.text}</p>
                {item.detailLines ? (
                  <div className="details-text">
                    {item.detailLines.map((line) => (
                      <p key={line.label}>
                        <strong>{line.label}</strong> {line.value}
                      </p>
                    ))}
                  </div>
                ) : null}
              </>
            )}
          </article>
        ))}
      </section>

      <section
        className={`celebration-layer ${
          celebrationPhase === 'idle' ? '' : `celebration-layer--${celebrationPhase}`
        }`}
        aria-hidden={celebrationPhase === 'idle'}
      >
        <div className="celebration-content">
          <div className="dance-couple">
            <div className="dance-person">
              <div className="person-head">
                <img src="/b4426898-d707-40d1-827e-14e7f87cc6f9.jfif" alt="Танцуваща снимка 1" />
              </div>
              <span className="person-body" />
              <span className="person-arm person-arm--left" />
              <span className="person-arm person-arm--right" />
              <span className="person-leg person-leg--left" />
              <span className="person-leg person-leg--right" />
            </div>
            <div className="dance-person">
              <div className="person-head">
                <img src="/e73e0f41-75e2-4baf-8f94-2d9af3e0be62.jfif" alt="Танцуваща снимка 2" />
              </div>
              <span className="person-body" />
              <span className="person-arm person-arm--left" />
              <span className="person-arm person-arm--right" />
              <span className="person-leg person-leg--left" />
              <span className="person-leg person-leg--right" />
            </div>
          </div>

          <p className="dance-caption">Много хапи да водя преговори с вас ❤️</p>

          {showConfetti ? (
            <div className="confetti-wrap">
              {Array.from({ length: 140 }).map((_, index) => (
                <span
                  className="confetti-piece"
                  key={`confetti-${index}`}
                  style={
                    {
                      '--x': `${(index * 17) % 100}%`,
                      '--delay': `${(index % 12) * 0.03}s`,
                      '--duration': `${1.8 + (index % 7) * 0.22}s`,
                      '--rotate': `${index % 2 === 0 ? 1 : -1}`,
                      '--drift': `${(index % 2 === 0 ? -1 : 1) * (8 + (index % 5) * 3)}px`,
                      '--confetti-color': confettiColors[index % confettiColors.length],
                    } as CSSProperties
                  }
                />
              ))}
            </div>
          ) : null}
        </div>
      </section>
    </main>
  );
}

export default App;
