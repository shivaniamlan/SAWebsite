import React, { useState, useEffect } from 'react';
import './index.css';

const App = () => {
  const calculateTimeLeft = () => {
    // Target: 16 January 2026 at 00:00:00
    const targetDate = new Date("2026-01-16T00:00:00");
    const now = new Date();
    const difference = targetDate - now;

    if (difference <= 0) {
      return null;
    }

    return {
      days: Math.floor(difference / (1000 * 60 * 60 * 24)),
      hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
      minutes: Math.floor((difference / 1000 / 60) % 60),
      seconds: Math.floor((difference / 1000) % 60),
    };
  };

  const [timeLeft, setTimeLeft] = useState(calculateTimeLeft());

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(calculateTimeLeft());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  return (
    <div className="app">
      <div className="bg-pattern"></div>
      
      <div className="card">
        {/* Decorative Top Border */}
        <div className="border-deco top"></div>

        {/* Tagline Pill */}
        <div className="tagline-wrapper">
          <div className="tagline">प्रेम • प्रकृति • पृथ्वी</div>
        </div>

        {/* Main Content */}
        <div className="content">
          <h1 className="names">
            Shivani <span className="amp">&</span> Amlan
          </h1>
          
          <h2 className="subheading">WEDDING CELEBRATIONS</h2>
          
          <div className="divider">
            <span className="diamond">❖</span>
          </div>

          <div className="details">
            <p className="date">16 January 2026</p>
            <p className="venue">Crescent Spa & Resort, Indore</p>
          </div>

          {/* Countdown Section */}
          <div className="countdown-section">
            {!timeLeft ? (
              <div className="arrived-message">The big day has arrived!</div>
            ) : (
              <div className="countdown-grid">
                <div className="time-box">
                  <span className="time-number">{timeLeft.days}</span>
                  <span className="time-label">Days</span>
                </div>
                <div className="time-box">
                  <span className="time-number">{timeLeft.hours}</span>
                  <span className="time-label">Hours</span>
                </div>
                <div className="time-box">
                  <span className="time-number">{timeLeft.minutes}</span>
                  <span className="time-label">Mins</span>
                </div>
                <div className="time-box">
                  <span className="time-number">{timeLeft.seconds}</span>
                  <span className="time-label">Secs</span>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Decorative Bottom Border */}
        <div className="border-deco bottom"></div>
      </div>
    </div>
  );
};

export default App;