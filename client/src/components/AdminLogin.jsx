import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Lock, Eye, EyeOff, ArrowLeft, ShieldCheck, AlertCircle } from 'lucide-react';
import logoImage from '../assets/logo.png';
import './AdminLogin.css';

const AdminLogin = ({ password, setPassword, onSubmit, errorMsg, loading }) => {
  const [showPassword, setShowPassword] = useState(false);

  return (
    <div className="login-page">
      <div className="login-card">
        {/* Panneau décoratif (masqué sur petit écran) */}
        <aside className="login-aside">
          <div className="login-aside-bubble bubble-1" />
          <div className="login-aside-bubble bubble-2" />
          <div className="login-aside-inner">
            <img src={logoImage} alt="Logo Butterfly" className="login-aside-logo" />
            <h2>Butterfly Learning Center</h2>
            <p>Gérez vos annonces et les avis des parents en toute simplicité.</p>
            <div className="login-aside-badge">
              <ShieldCheck size={16} /> Espace sécurisé
            </div>
          </div>
        </aside>

        {/* Formulaire */}
        <section className="login-form-panel">
          <Link to="/" className="login-back">
            <ArrowLeft size={16} /> Retour au site
          </Link>

          <img src={logoImage} alt="" className="login-mobile-logo" />

          <h1>Bon retour 👋</h1>
          <p className="login-subtitle">Connectez-vous pour accéder à l'administration.</p>

          <form onSubmit={onSubmit} className="login-modern-form">
            <label htmlFor="admin-password">Mot de passe</label>
            <div className={`login-input-wrap ${errorMsg ? 'has-error' : ''}`}>
              <Lock size={18} className="login-input-icon" />
              <input
                id="admin-password"
                type={showPassword ? 'text' : 'password'}
                placeholder="Entrez votre mot de passe"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                autoComplete="current-password"
                autoFocus
                required
              />
              <button
                type="button"
                className="login-toggle"
                onClick={() => setShowPassword((v) => !v)}
                aria-label={showPassword ? 'Masquer le mot de passe' : 'Afficher le mot de passe'}
              >
                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>

            {errorMsg && (
              <div className="login-error" role="alert">
                <AlertCircle size={16} /> {errorMsg}
              </div>
            )}

            <button type="submit" className="login-submit" disabled={loading}>
              {loading ? <span className="login-spinner" /> : 'Se connecter'}
            </button>
          </form>
        </section>
      </div>
    </div>
  );
};

export default AdminLogin;