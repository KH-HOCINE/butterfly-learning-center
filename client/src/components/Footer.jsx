import React from 'react';
import { MapPin, Phone, Mail } from 'lucide-react';
import { FaFacebook, FaInstagram, FaTiktok } from 'react-icons/fa';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer" id="footer">
      <div className="footer-container">
        {/* Colonne 1 : Infos & Logo */}
        <div className="footer-col">
          <h3>Butterfly Learning Center 🦋 </h3>
          <p>
            École de langues et de formations professionnelles pour enfants et adultes. 
            Développez vos compétences et évoluez avec confiance.
          </p>
        </div>

        {/* Colonne 2 : Localisation & Contact */}
        <div className="footer-col">
          <h4>Contact</h4>
        
          <p>
            <a href="tel:0555805807" style={{ color: 'inherit', textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '8px' }}>
              <Phone size={16} /> 0555 80 58 07
            </a>
          </p>
          <p>
            <a
              href="https://mail.google.com/mail/?view=cm&fs=1&to=butterflylearningcenter.2013@gmail.com"
              target="_blank"
              rel="noopener noreferrer"
              style={{ color: 'inherit', textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '8px' }}
            >
              <Mail size={16} /> butterflylearningcenter.2013@gmail.com
            </a>
          </p>
        </div>

        {/* Colonne 3 : Réseaux Sociaux */}
        <div className="footer-col">
          <h4>Suivez-nous</h4>
          <div className="social-icons">
            <a 
              href="https://www.facebook.com/ButterflyLearningCenter?locale=fr_FR" 
              target="_blank" 
              rel="noopener noreferrer" 
              title="Facebook"
            >
              <FaFacebook size={18} />
            </a>
            <a 
              href="https://www.instagram.com/ecole.butterfly_cherrak/" 
              target="_blank" 
              rel="noopener noreferrer" 
              title="Instagram"
            >
              <FaInstagram size={18} />
            </a>
            <a 
              href="https://www.tiktok.com/@butterflylc2013?_r=1&_t=ZS-99Vnt2LtfvA" 
              target="_blank" 
              rel="noopener noreferrer" 
              title="TikTok"
            >
              <FaTiktok size={18} />
            </a>
          </div>
        </div>

        {/* Colonne 4 : Carte Google Maps */}
        <div className="footer-col">
          <h4>Localisation</h4>
          <div className="footer-map">
            <iframe
              title="Localisation Butterfly Learning Center"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3198.1878949963375!2d4.0511887!3d36.7180484!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x128dc700115b112b%3A0x7eac73981d469aa4!2sButterfly%20Learning%20Center!5e0!3m2!1sfr!2sdz!4v1797085284318!5m2!1sfr!2sdz"
              width="100%"
              height="200"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="strict-origin-when-cross-origin"
            ></iframe>
          </div>
        </div>
      </div>
      
      <div className="footer-bottom">
        <p>&copy; {new Date().getFullYear()} Butterfly Learning Center. Tous droits réservés.</p>
      </div>
    </footer>
  );
};

export default Footer;