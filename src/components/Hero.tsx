import { useEffect, useRef, useState } from 'react';
import { SERVICES } from '../config';
import { Img } from './ui';

export default function Hero({ onScreening }: { onScreening: () => void }) {
  const [index, setIndex] = useState(0);
  const [videoOn, setVideoOn] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const timer = window.setInterval(() => setIndex((i) => (i + 1) % SERVICES.length), 5500);
    return () => window.clearInterval(timer);
  }, []);

  useEffect(() => {
    const v = videoRef.current;
    if (v) {
      v.muted = true;
      v.play().catch(() => {});
    }
  }, []);

  return (
    <section id="home" className={'hero' + (videoOn ? ' has-video' : '')}>
      <video
        ref={videoRef}
        className={'hero-video' + (videoOn ? ' on' : '')}
        src="/images/hero.mp4"
        muted
        loop
        autoPlay
        playsInline
        preload="auto"
        onCanPlay={() => setVideoOn(true)}
        onError={() => setVideoOn(false)}
        aria-hidden="true"
      />
      {SERVICES.map((s, i) => (
        <div key={s.title} className={'slide' + (i === index ? ' active' : '')} aria-hidden={i !== index}>
          <Img src={s.hero} alt="" className="slide-img" />
          <div className="slide-shade" />
          <div className="wrap slide-content">
            <p className="eyebrow">HopeBridge Residential Care LLC · Utah</p>
            <h1>Empowering Individuals Through Person-Centered Care</h1>
            <p>
              We believe in the dignity, independence, and potential of every individual with intellectual and
              developmental disabilities. <strong>Featured:</strong> {s.title} — {s.text}
            </p>
            <div className="hero-actions">
              <a className="btn" href="#contact">
                Contact us
              </a>
              <button className="btn btn-light" onClick={onScreening}>
                Check eligibility
              </button>
            </div>
          </div>
        </div>
      ))}
      <div className="dots" role="tablist" aria-label="Slides">
        {SERVICES.map((s, i) => (
          <button
            key={s.title}
            role="tab"
            aria-selected={i === index}
            aria-label={'Show ' + s.title}
            className={'dot' + (i === index ? ' active' : '')}
            onClick={() => setIndex(i)}
          />
        ))}
      </div>
    </section>
  );
}
