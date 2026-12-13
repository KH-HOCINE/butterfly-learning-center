import React, { useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import { X, Calendar, Tag } from 'lucide-react';
import { useSettings } from '../context/SettingsContext';
import './NoticeModal.css';

const NoticeModal = ({ notice, onClose }) => {
  const { t, tCategory, formatDate } = useSettings();
  const closeRef = useRef(null);

  useEffect(() => {
    const previousFocus = document.activeElement;
    const previousOverflow = document.body.style.overflow;
    const handleKey = (e) => {
      if (e.key === 'Escape') onClose();
    };

    document.body.style.overflow = 'hidden'; // bloque le défilement de la page
    document.addEventListener('keydown', handleKey);
    closeRef.current?.focus({ preventScroll: true });

    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener('keydown', handleKey);
      previousFocus?.focus?.({ preventScroll: true });
    };
  }, [onClose]);

  const category = notice.category || 'Information';

  return createPortal(
    <div className="notice-modal-backdrop" onClick={onClose}>
      <article
        className={`notice-modal ${category.toLowerCase()}${notice.imageUrl ? ' has-image' : ''}`}
        role="dialog"
        aria-modal="true"
        aria-label={notice.title || category}
        onClick={(e) => e.stopPropagation()}
      >
        <button ref={closeRef} type="button" className="notice-modal-close" onClick={onClose} aria-label={t('modal.close')}>
          <X size={20} />
        </button>

        <div className="notice-modal-body">
        <div className="notice-modal-header">
          <span className="notice-modal-category">
            <Tag size={14} /> {tCategory(category)}
          </span>
          <span className="notice-modal-date">
            <Calendar size={14} /> {formatDate(notice.createdAt)}
          </span>
        </div>

        {notice.title && <h3 className="notice-modal-title">{notice.title}</h3>}
        {notice.content && <p className="notice-modal-content">{notice.content}</p>}
        </div>

        {notice.imageUrl && (
          <div className="notice-modal-media">
          <img
            src={notice.imageUrl.replace('http://', 'https://')}
            alt={notice.title || t('modal.imageAlt')}
            className="notice-modal-img"
          />
          </div>
        )}
      </article>
    </div>,
    document.body
  );
};

export default NoticeModal;