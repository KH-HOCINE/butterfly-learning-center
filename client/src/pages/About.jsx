import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, BookOpen, Users, Star } from 'lucide-react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import { useSettings } from '../context/SettingsContext';
import './About.css';

const About = () => {
  const { t } = useSettings();

  return (
    <div className="about-page">
      <Header />

      <main className="about-container">
        <div className="about-header">
          <Link to="/" className="back-home-btn">
            <ArrowLeft size={18} /> {t('about.back')}
          </Link>
          <h1>{t('about.title')}</h1>
          <p className="about-subtitle">{t('about.subtitle')}</p>
        </div>

        <div className="about-content">
          <section className="about-section text-section">
            <h2>{t('about.mission.title')}</h2>
            <p>
              {t('about.mission1')}
              <strong>Butterfly Learning Center</strong>
              {t('about.mission2')}
            </p>
          </section>

          <section className="about-features">
            <div className="feature-card">
              <div className="feature-icon"><BookOpen size={28} /></div>
              <h3>{t('about.f1.title')}</h3>
              <p>{t('about.f1.text')}</p>
            </div>

            <div className="feature-card">
              <div className="feature-icon"><Users size={28} /></div>
              <h3>{t('about.f2.title')}</h3>
              <p>{t('about.f2.text')}</p>
            </div>

            <div className="feature-card">
              <div className="feature-icon"><Star size={28} /></div>
              <h3>{t('about.f3.title')}</h3>
              <p>{t('about.f3.text')}</p>
            </div>
          </section>

          <section className="about-section text-section">
            <h2>{t('about.history.title')}</h2>
            <p>{t('about.history.text')}</p>
          </section>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default About;
