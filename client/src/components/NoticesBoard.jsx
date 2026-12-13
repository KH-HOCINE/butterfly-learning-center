import React, { useCallback, useEffect, useState, useRef } from 'react';
import axios from 'axios';
import { AlertCircle, ChevronLeft, ChevronRight } from 'lucide-react';
import NoticeModal from './NoticeModal';
import { useSettings } from '../context/SettingsContext';
import './NoticesBoard.css';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';

const NoticesBoard = () => {
  const { t, tCategory, formatDate } = useSettings();
  const [notices, setNotices] = useState([]);
  const scrollRef = useRef(null);
  const [selectedNotice, setSelectedNotice] = useState(null);
  const closeModal = useCallback(() => setSelectedNotice(null), []);

  useEffect(() => {
    axios.get(`${API_URL}/api/notices`)
      .then((response) => {
        setNotices(response.data);
      })
      .catch((error) => {
        console.error('Erreur lors du chargement des annonces :', error);
      });
  }, []);

  const scroll = (direction) => {
    if (scrollRef.current) {
      const cardWidth = 350 + 24; 
      scrollRef.current.scrollBy({
        left: direction === 'left' ? -cardWidth : cardWidth,
        behavior: 'smooth'
      });
    }
  };

  return (
    <section className="notices-section" id="notices">
      <div className="notices-container">
        <div className="notices-title-wrapper">
          <h2>{t('notices.title')}</h2>
        </div>
        <p className="section-subtitle">{t('notices.subtitle')}</p>
        
        <div className="notices-carousel-wrapper">
          {notices.length > 0 && (
            <button onClick={() => scroll('left')} className="scroll-btn scroll-btn-left" title={t('notices.prev')}>
              <ChevronLeft size={24} />
            </button>
          )}

          <div className="notices-slider-wrapper">
            <div className="notices-slider-container" ref={scrollRef}>
              <div className="notices-track">
                {notices.length > 0 ? (
                  notices.map((notice) => (
                    <div 
                      key={notice._id} 
                      className={`notice-card ${notice.category ? notice.category.toLowerCase() : 'information'}`}
                      onClick={() => setSelectedNotice(notice)}
                      onKeyDown={(e) => e.key === 'Enter' && setSelectedNotice(notice)}
                      role="button"
                      tabIndex={0}
                      style={{ cursor: 'pointer' }}
                    >
                      <div className="notice-header">
                        <span className="notice-category">{tCategory(notice.category)}</span>
                        <span className="notice-date">{formatDate(notice.createdAt)}</span>
                      </div>
                      {notice.title && <h3>{notice.title}</h3>}
                      {notice.content && <p>{notice.content.substring(0, 100)}...</p>}
                      {notice.imageUrl && (
                        <div className="notice-image-container">
                          {/* Force l'URL en HTTPS */}
                          <img src={notice.imageUrl.replace('http://', 'https://')} alt={t('notices.imageAlt')} className="notice-img" />
                          <div className="image-overlay-hint">{t('notices.hint')}</div>
                        </div>
                      )}
                    </div>
                  ))
                ) : (
                  <div className="no-notices">
                    <AlertCircle size={24} />
                    <p>{t('notices.empty')}</p>
                  </div>
                )}
              </div>
            </div>
          </div>

          {notices.length > 0 && (
            <button onClick={() => scroll('right')} className="scroll-btn scroll-btn-right" title={t('notices.next')}>
              <ChevronRight size={24} />
            </button>
          )}
        </div>
      </div>

      {selectedNotice && <NoticeModal notice={selectedNotice} onClose={closeModal} />}
    </section>
  );
};

export default NoticesBoard;