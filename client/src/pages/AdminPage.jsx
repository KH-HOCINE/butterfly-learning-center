import React, { useState, useEffect, useCallback } from 'react';
import axios from 'axios';
import AdminLogin from '../components/AdminLogin';
import {
  Unlock, Trash2, PlusCircle, ArrowLeft, Edit3, X,
  Megaphone, MessageSquare, KeyRound, LogOut
} from 'lucide-react';
import { Link } from 'react-router-dom';
import logoImage from '../assets/logo.png';
import './AdminPage.css';
import './AdminSidebar.css';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';
const TOKEN_KEY = 'butterfly_admin_token';

const AdminPage = () => {
  const [token, setToken] = useState(() => sessionStorage.getItem(TOKEN_KEY));
  const [password, setPassword] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [loginLoading, setLoginLoading] = useState(false);

  const [activeSection, setActiveSection] = useState('notices'); // notices | reviews | password

  const [notices, setNotices] = useState([]);
  const [reviews, setReviews] = useState([]);

  const [notice, setNotice] = useState({ title: '', content: '', category: 'Information' });
  const [imageFile, setImageFile] = useState(null);
  const [successMsg, setSuccessMsg] = useState('');
  const [editingId, setEditingId] = useState(null);
  const [previewImage, setPreviewImage] = useState(null);

  const [pwdForm, setPwdForm] = useState({ current: '', next: '', confirm: '' });
  const [pwdMsg, setPwdMsg] = useState({ type: '', text: '' });

  const isAuthenticated = !!token;
  const authHeaders = { headers: { Authorization: `Bearer ${token}` } };

  const logout = useCallback(() => {
    sessionStorage.removeItem(TOKEN_KEY);
    setToken(null);
    setPassword('');
  }, []);

  const fetchData = useCallback(async () => {
    try {
      const [noticesRes, reviewsRes] = await Promise.all([
        axios.get(`${API_URL}/api/notices`),
        axios.get(`${API_URL}/api/reviews`)
      ]);
      setNotices(noticesRes.data);
      setReviews(reviewsRes.data);
    } catch (err) {
      console.error('Erreur lors du chargement des données admin', err);
    }
  }, []);

  useEffect(() => {
    if (isAuthenticated) fetchData();
  }, [isAuthenticated, fetchData]);

  // Si le serveur répond 401 (jeton expiré/invalide), on déconnecte
  const handleAuthError = (err) => {
    if (err.response && err.response.status === 401) {
      logout();
      setErrorMsg('Session expirée, veuillez vous reconnecter.');
      return true;
    }
    return false;
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoginLoading(true);
    setErrorMsg('');
    try {
      const res = await axios.post(`${API_URL}/api/admin/login`, { password });
      sessionStorage.setItem(TOKEN_KEY, res.data.token);
      setToken(res.data.token);
      setPassword('');
    } catch (err) {
      setErrorMsg(err.response?.data?.error || 'Impossible de contacter le serveur.');
    } finally {
      setLoginLoading(false);
    }
  };

  const handleNoticeSubmit = async (e) => {
    e.preventDefault();
    const formData = new FormData();
    formData.append('title', notice.title || '');
    formData.append('content', notice.content || '');
    formData.append('category', notice.category);
    if (imageFile) formData.append('image', imageFile);

    try {
      if (editingId) {
        await axios.put(`${API_URL}/api/notices/${editingId}`, formData, authHeaders);
        setSuccessMsg('Note mise à jour avec succès !');
      } else {
        await axios.post(`${API_URL}/api/notices`, formData, authHeaders);
        setSuccessMsg('Note importante publiée avec succès !');
      }

      setNotice({ title: '', content: '', category: 'Information' });
      setImageFile(null);
      setEditingId(null);
      const fileInput = document.getElementById('notice-image-input');
      if (fileInput) fileInput.value = '';

      fetchData();
      setTimeout(() => setSuccessMsg(''), 4000);
    } catch (err) {
      if (!handleAuthError(err)) setSuccessMsg("Erreur lors de l'enregistrement.");
    }
  };

  const handleEditClick = (n) => {
    setEditingId(n._id);
    setNotice({
      title: n.title || '',
      content: n.content || '',
      category: n.category || 'Information'
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleCancelEdit = () => {
    setEditingId(null);
    setNotice({ title: '', content: '', category: 'Information' });
    setImageFile(null);
  };

  const handleDeleteNotice = async (id) => {
    if (window.confirm('Voulez-vous vraiment supprimer cette note ?')) {
      try {
        await axios.delete(`${API_URL}/api/notices/${id}`, authHeaders);
        fetchData();
      } catch (err) {
        if (!handleAuthError(err)) console.error('Erreur suppression notice', err);
      }
    }
  };

  const handleDeleteReview = async (id) => {
    if (window.confirm('Voulez-vous vraiment supprimer cet avis ?')) {
      try {
        await axios.delete(`${API_URL}/api/reviews/${id}`, authHeaders);
        fetchData();
      } catch (err) {
        if (!handleAuthError(err)) console.error('Erreur suppression review', err);
      }
    }
  };

  const handlePasswordChange = async (e) => {
    e.preventDefault();
    setPwdMsg({ type: '', text: '' });

    if (pwdForm.next.length < 8) {
      return setPwdMsg({ type: 'error', text: 'Le nouveau mot de passe doit contenir au moins 8 caractères.' });
    }
    if (pwdForm.next !== pwdForm.confirm) {
      return setPwdMsg({ type: 'error', text: 'La confirmation ne correspond pas.' });
    }

    try {
      await axios.put(
        `${API_URL}/api/admin/password`,
        { currentPassword: pwdForm.current, newPassword: pwdForm.next },
        authHeaders
      );
      setPwdForm({ current: '', next: '', confirm: '' });
      setPwdMsg({ type: 'success', text: 'Mot de passe modifié avec succès.' });
    } catch (err) {
      if (!handleAuthError(err)) {
        setPwdMsg({ type: 'error', text: err.response?.data?.error || 'Erreur lors de la modification.' });
      }
    }
  };

  const sections = [
    { id: 'notices', label: 'Annonces', icon: <Megaphone size={18} />, count: notices.length },
    { id: 'reviews', label: 'Avis des parents', icon: <MessageSquare size={18} />, count: reviews.length },
    { id: 'password', label: 'Mot de passe', icon: <KeyRound size={18} /> }
  ];

  if (!isAuthenticated) {
    return (
      <AdminLogin
        password={password}
        setPassword={setPassword}
        onSubmit={handleLogin}
        errorMsg={errorMsg}
        loading={loginLoading}
      />
    );
  }

  return (
    <div className="admin-page">
      <div className="admin-top-bar">
        <Link to="/" className="back-home-btn"><ArrowLeft size={18} /> Retour au site</Link>
      </div>

      <div className={`admin-container ${isAuthenticated ? 'wide' : ''}`}>
        {(
          <div className="admin-layout">
            <aside className="admin-sidebar">
              <div className="admin-sidebar-brand">
                <img src={logoImage} alt="Logo" />
                <span>Butterfly Admin</span>
              </div>

              <nav className="admin-sidebar-nav">
                {sections.map((s) => (
                  <button
                    key={s.id}
                    className={`sidebar-btn ${activeSection === s.id ? 'active' : ''}`}
                    onClick={() => setActiveSection(s.id)}
                  >
                    {s.icon}
                    <span>{s.label}</span>
                    {s.count !== undefined && <em className="sidebar-count">{s.count}</em>}
                  </button>
                ))}
              </nav>

              <button className="sidebar-btn sidebar-logout" onClick={logout}>
                <LogOut size={18} /> <span>Se déconnecter</span>
              </button>
            </aside>

            <section className="admin-content">
              <div className="admin-header-title">
                <h2><Unlock size={24} /> Gestion du Butterfly Learning Center</h2>
              </div>

              {successMsg && <p className="admin-success">{successMsg}</p>}

              {/* ===== ANNONCES ===== */}
              {activeSection === 'notices' && (
                <>
                  <form onSubmit={handleNoticeSubmit} className="admin-form">
                    <h3>
                      <PlusCircle size={18} />
                      {editingId ? "Modifier l'annonce" : "Publier une note importante (Champs optionnels)"}
                    </h3>

                    <input
                      type="text"
                      placeholder="Titre de l'annonce (optionnel)"
                      value={notice.title}
                      onChange={(e) => setNotice({ ...notice, title: e.target.value })}
                    />
                    <textarea
                      placeholder="Contenu de la note (optionnel)..."
                      value={notice.content}
                      onChange={(e) => setNotice({ ...notice, content: e.target.value })}
                    />

                    <div style={{ display: 'flex', flexDirection: 'column', gap: '5px' }}>
                      <label style={{ fontSize: '0.85rem', color: '#64748b' }}>
                        {editingId ? "Remplacer l'image (optionnel) :" : "Ajouter une image depuis l'ordinateur (optionnel) :"}
                      </label>
                      <input
                        id="notice-image-input"
                        type="file"
                        accept="image/*"
                        onChange={(e) => setImageFile(e.target.files[0])}
                        style={{ border: '1px solid #cbd5e1', padding: '0.5rem', borderRadius: '8px', background: '#fff' }}
                      />
                    </div>

                    <select
                      value={notice.category}
                      onChange={(e) => setNotice({ ...notice, category: e.target.value })}
                    >
                      <option value="Information">Information</option>
                      <option value="Urgent">Urgent</option>
                      <option value="Inscription">Inscription</option>
                      <option value="Événement">Événement</option>
                    </select>

                    <div style={{ display: 'flex', gap: '10px' }}>
                      <button type="submit" style={{ flex: 1 }}>
                        {editingId ? "Mettre à jour l'annonce" : "Publier l'annonce"}
                      </button>
                      {editingId && (
                        <button type="button" onClick={handleCancelEdit} style={{ background: '#64748b', flex: 1 }}>
                          Annuler
                        </button>
                      )}
                    </div>
                  </form>

                  <div className="management-section">
                    <h3>Notes importantes publiées</h3>
                    <div className="manage-list">
                      {notices.length > 0 ? (
                        notices.map((n) => (
                          <div key={n._id} className="manage-item" style={{ alignItems: 'flex-start' }}>
                            <div style={{ display: 'flex', gap: '15px', alignItems: 'flex-start', flex: 1 }}>
                              {n.imageUrl && (
                                <img
                                  src={n.imageUrl.replace('http://', 'https://')}
                                  alt="Miniature"
                                  onClick={() => setPreviewImage(n.imageUrl.replace('http://', 'https://'))}
                                  style={{ width: '60px', height: '60px', objectFit: 'cover', borderRadius: '8px', cursor: 'pointer', border: '1px solid #cbd5e1' }}
                                  title="Cliquez pour ouvrir l'image"
                                />
                              )}
                              <div>
                                <strong>{n.title || '(Sans titre)'}</strong> <span className="badge">{n.category}</span>
                                <p style={{ marginTop: '5px', color: '#475569' }}>{n.content}</p>
                              </div>
                            </div>

                            <div style={{ display: 'flex', gap: '8px' }}>
                              <button onClick={() => handleEditClick(n)} className="edit-btn" title="Modifier" style={{ background: '#e0f2fe', color: '#0284c7', border: 'none', padding: '10px', borderRadius: '8px', cursor: 'pointer' }}>
                                <Edit3 size={18} />
                              </button>
                              <button onClick={() => handleDeleteNotice(n._id)} className="delete-btn" title="Supprimer">
                                <Trash2 size={18} />
                              </button>
                            </div>
                          </div>
                        ))
                      ) : (
                        <p style={{ color: '#64748b' }}>Aucune note publiée.</p>
                      )}
                    </div>
                  </div>
                </>
              )}

              {/* ===== AVIS ===== */}
              {activeSection === 'reviews' && (
                <div className="management-section">
                  <h3>Avis des parents affichés</h3>
                  <div className="manage-list">
                    {reviews.length > 0 ? (
                      reviews.map((r) => (
                        <div key={r._id} className="manage-item">
                          <div>
                            <strong>{r.parentName}</strong> ({r.rating} ⭐)
                            <p>"{r.comment}"</p>
                          </div>
                          <button onClick={() => handleDeleteReview(r._id)} className="delete-btn" title="Supprimer">
                            <Trash2 size={18} />
                          </button>
                        </div>
                      ))
                    ) : (
                      <p style={{ color: '#64748b' }}>Aucun avis enregistré.</p>
                    )}
                  </div>
                </div>
              )}

              {/* ===== MOT DE PASSE ===== */}
              {activeSection === 'password' && (
                <form onSubmit={handlePasswordChange} className="admin-form">
                  <h3><KeyRound size={18} /> Modifier mon mot de passe</h3>

                  <input
                    type="password"
                    placeholder="Mot de passe actuel"
                    value={pwdForm.current}
                    onChange={(e) => setPwdForm({ ...pwdForm, current: e.target.value })}
                    required
                    autoComplete="current-password"
                  />
                  <input
                    type="password"
                    placeholder="Nouveau mot de passe (8 caractères minimum)"
                    value={pwdForm.next}
                    onChange={(e) => setPwdForm({ ...pwdForm, next: e.target.value })}
                    required
                    autoComplete="new-password"
                  />
                  <input
                    type="password"
                    placeholder="Confirmer le nouveau mot de passe"
                    value={pwdForm.confirm}
                    onChange={(e) => setPwdForm({ ...pwdForm, confirm: e.target.value })}
                    required
                    autoComplete="new-password"
                  />

                  {pwdMsg.text && (
                    <p className={pwdMsg.type === 'error' ? 'error-msg' : 'admin-success'} style={{ margin: 0 }}>
                      {pwdMsg.text}
                    </p>
                  )}

                  <button type="submit">Enregistrer le nouveau mot de passe</button>
                </form>
              )}
            </section>
          </div>
        )}
      </div>

      {previewImage && (
        <div className="image-modal-backdrop" onClick={() => setPreviewImage(null)} style={{ position: 'fixed', top: 0, left: 0, width: '100vw', height: '100vh', background: 'rgba(0,0,0,0.8)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 2000, padding: '2rem' }}>
          <div style={{ position: 'relative', maxWidth: '90%', maxHeight: '90vh' }} onClick={(e) => e.stopPropagation()}>
            <button onClick={() => setPreviewImage(null)} style={{ position: 'absolute', top: '-40px', right: '0', background: 'white', border: 'none', borderRadius: '50%', width: '36px', height: '36px', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <X size={20} />
            </button>
            <img src={previewImage} alt="Agrandissement" style={{ width: '100%', height: 'auto', maxHeight: '85vh', objectFit: 'contain', borderRadius: '8px' }} />
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminPage;