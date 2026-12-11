import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom'; // <-- Importation de Link
import Header from '../components/Header';
import NoticesBoard from '../components/NoticesBoard';
import Reviews from '../components/Reviews';
import Footer from '../components/Footer';
import eleveImage from '../assets/eleve.png'; 

const HERO_TITLE = 'Apprenez, développez vos compétences, évoluez avec confiance';

// Affiche le texte lettre par lettre, comme si on le tapait
const useTypewriter = (text, speed = 55, startDelay = 400) => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    // Respecte le réglage « réduire les animations » du système
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setCount(text.length);
      return;
    }
    let interval;
    const start = setTimeout(() => {
      interval = setInterval(() => {
        setCount((c) => {
          if (c >= text.length) {
            clearInterval(interval);
            return c;
          }
          return c + 1;
        });
      }, speed);
    }, startDelay);
    return () => {
      clearTimeout(start);
      clearInterval(interval);
    };
  }, [text, speed, startDelay]);

  return count;
};

const Home = () => {
  const typedCount = useTypewriter(HERO_TITLE);
  return (
    <div className="home-page">
      <Header />
      
      <section className="hero-section" id="home">
        <div className="hero-container-split">
          <div className="hero-content">
            
            <h1 className="typewriter-title" aria-label={HERO_TITLE}>
              {/* Texte invisible : réserve la place pour que la page ne bouge pas */}
              <span className="typewriter-ghost" aria-hidden="true">{HERO_TITLE}</span>
              <span className="typewriter-text" aria-hidden="true">
                {HERO_TITLE.slice(0, typedCount)}
                <span className="typewriter-cursor" />
              </span>
            </h1>
            <p>École de langues et de formations professionnelles pour enfants et adultes. Des programmes sur-mesure pour chaque étape de votre apprentissage.</p>
            <div className="hero-buttons">
              <a href="#notices" className="cta-primary">Voir les annonces</a>
              {/* Utilisation de <Link> au lieu de <a> pour changer de page */}
              <Link to="/about" className="cta-secondary">En savoir plus</Link>
            </div>
          </div>
          
          <div className="hero-image-wrapper">
            <div className="hero-image-backdrop"></div>
            
            <img 
              src={eleveImage} 
              alt="Élève Butterfly Learning Center" 
              className="hero-img-transparent" 
            />
          </div>
        </div>
      </section>

      <NoticesBoard />
      <Reviews />
      <Footer />
    </div>
  );
};

export default Home;