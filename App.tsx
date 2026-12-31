import { useState, useEffect } from 'react';
import type { CSSProperties } from 'react';
import './App.css';

type Screen = 'question' | 'battery' | 'walking' | 'message' | 'newyear';

type BatteryInfo = EventTarget & {
  level: number;
  charging: boolean;
};

function App() {
  const [battery, setBattery] = useState<number | null>(null);
  const [charging, setCharging] = useState(false);
  const [screen, setScreen] = useState<Screen>('question');

  // 💌 CUSTOMIZE YOUR PERSONAL MESSAGE HERE
  const customMessage = ` 

I made this little sunflower world  for you! 🌻

Some people are like sunshine.
They make everything around them brighter.

thanks for being you with me 

Just like sunflowers follow the sunshine,
I hope happiness always follows you.

Never forget how special you are.

Keep smiling, my little Sister 🐧🌻

`;

  // 🎆 CUSTOMIZE YOUR NEW YEAR MESSAGE HERE
  const newYearMessage = `

  Cannot send you virtual sweets tho

Happy New Year 2027! 🎆

A new year, a new beginning,
and another 365 days of beautiful possibilities.

May your days be filled with sunshine,
your heart with happiness,
and your life with countless reasons to smile.

I hope this year brings you closer
to every dream you've been wishing for.

Keep shining and smiling , Dear sisterrrrrrrrrrrr 🌻💛
`;

  // 🔋 READ REAL DEVICE BATTERY
  useEffect(() => {
    let active = true;
    let manager: BatteryInfo | null = null;

    const updateBattery = () => {
      if (!active || !manager) return;

      setBattery(Math.round(manager.level * 100));
      setCharging(manager.charging);
    };

    const loadBattery = async () => {
      const batteryNavigator = navigator as Navigator & {
        getBattery?: () => Promise<BatteryInfo>;
      };

      if (!batteryNavigator.getBattery) return;

      try {
        const result = await batteryNavigator.getBattery();

        if (!active) return;

        manager = result;
        updateBattery();

        result.addEventListener('levelchange', updateBattery);
        result.addEventListener('chargingchange', updateBattery);
      } catch {
        console.log('Battery information unavailable');
      }
    };

    loadBattery();

    return () => {
      active = false;

      if (manager) {
        manager.removeEventListener('levelchange', updateBattery);
        manager.removeEventListener('chargingchange', updateBattery);
      }
    };
  }, []);

  // 🐧 WALKING PENGUIN TIMER
  useEffect(() => {
    if (screen !== 'walking') return;

    const timer = window.setTimeout(() => {
      setScreen('message');
    }, 5000);

    return () => {
      window.clearTimeout(timer);
    };
  }, [screen]);

  return (
    <main className="app">
      {/* 🌻 SLOW SUNFLOWER SWIRL */}
      <div className="sunflower-swirl" aria-hidden="true">
        {Array.from({ length: 16 }, (_, i) => (
          <span
            key={i}
            className="swirl-flower"
            style={
              {
                '--delay': `${i * -1.875}s`,
              } as CSSProperties
            }
          >
            🌻
          </span>
        ))}
      </div>

      {/* 💛 QUESTION SCREEN */}
      {screen === 'question' && (
        <section className="question-screen">
          <div className="question-flower">🌻</div>

          <h1>Hey ghostyyyy💛</h1>

          <div className="question-card">
            <h2>A unique greeting for 2027 💛</h2>

            <p>From your brother 🌻</p>

            <div className="question-options">
              <button type="button" onClick={() => setScreen('battery')}>
                exited?
              </button>

              <button type="button" onClick={() => setScreen('battery')}>
                ✨ yk its already boring 😂
              </button>

              <button type="button" onClick={() => setScreen('battery')}>
                💛 getting annoyed already?
              </button>
            </div>
          </div>
        </section>
      )}

      {/* 🔋 BATTERY SCREEN */}
      {screen === 'battery' && (
        <section className="battery-screen">
          <h1> Your fruit brand is hacked 👻</h1>

          <p> you dont trust me ?? Look at your battery % ⚡💛</p>

          <div className="battery">
            <div
              className="battery-fill"
              style={{
                height: `${battery ?? 0}%`,
              }}
            />

            <div className="battery-content">
              <h2>{battery === null ? '🔋' : `${battery}%`}</h2>

              <p>
                {battery === null
                  ? 'Battery unavailable'
                  : charging
                  ? '⚡ Charging'
                  : '⚡ Energy Level 💛'}
              </p>

              <button
                type="button"
                className="battery-button"
                onClick={() => setScreen('walking')}
              >
                Guess what
              </button>
            </div>
          </div>

          <p>
            I wish I could make you 100% happy every single day! Unlike your
            mobile charge 🙂
          </p>
        </section>
      )}

      {/* 🐧 WALKING PENGUIN SCREEN */}
      {screen === 'walking' && (
        <section className="walking-screen">
          <h1>ohh someone is Coming... 💛</h1>

          <div className="walking-area">
            <div className="walking-penguin">
              <span className="penguin-body">🐧</span>

              <span className="held-sunflower">🌻</span>
            </div>
          </div>

          <h2>Waddle... Waddle... 🐧🌻</h2>

          <p>Bringing a little surprise for you!</p>
        </section>
      )}

      {/* 💌 PERSONAL MESSAGE SCREEN */}
      {screen === 'message' && (
        <section className="message-screen">
          <div className="sunflower">🌻</div>

          <h1> Sisterrrrrrrrrrrrrrr 💛</h1>

          <div className="message-card">
            <p>{customMessage}</p>
          </div>

          <div className="flowers">🌻 💛 🌼 🐧 🌼 💛 🌻</div>

          <button
            type="button"
            className="newyear-button"
            onClick={() => setScreen('newyear')}
          >
            🎁 Click for New Year Surprise 🎆
          </button>
        </section>
      )}

      {/* 🎆 NEW YEAR SURPRISE SCREEN */}
      {screen === 'newyear' && (
        <section className="newyear-screen">
          {/* EXPLOSION */}
          <div className="love-explosion" aria-hidden="true">
            {Array.from({ length: 35 }, (_, i) => (
              <span
                key={i}
                className="love-heart"
                style={
                  {
                    '--x': `${(i * 37) % 100}%`,
                    '--delay': `${(i % 12) * 0.3}s`,
                    '--duration': `${3 + (i % 5)}s`,
                    '--size': `${20 + (i % 4) * 10}px`,
                  } as CSSProperties
                }
              >
                {['🎈', '✨', '🎉', '🎊', '👻'][i % 5]}
              </span>
            ))}
          </div>
          <div className="newyear-fireworks">🎆 ✨ 🎇 ✨ 🎆</div>

          <h1>🎉 Happy New Year 2027! 🎉</h1>

          <h2>To My kindesttttt sister 💛</h2>

          <div className="newyear-card">
            <p>{newYearMessage}</p>
          </div>

          <div className="flowers">🌻 🎆 💛 🐧 💛 🎆 🌻</div>

          <button
            type="button"
            className="back-button"
            onClick={() => setScreen('question')}
          >
            🌻 Start Again 💛
          </button>
        </section>
      )}
    </main>
  );
}

export default App;
