import { useState, useEffect } from 'react';

function App() {
  const [activeTab, setActiveTab] = useState('accueil');
  const [isAdmin, setIsAdmin] = useState(false);
  const [showLogin, setShowLogin] = useState(false);
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [loginError, setLoginError] = useState('');
  const [headerLogo, setHeaderLogo] = useState('');
  const [loading, setLoading] = useState(true);
  const [editingHistorique, setEditingHistorique] = useState(false);
const [tempHistoriqueText, setTempHistoriqueText] = useState('');

  const [articles, setArticles] = useState([]);
  const [showAddArticle, setShowAddArticle] = useState(false);
  const [newArticle, setNewArticle] = useState({
    titre: '',
    date: '',
    contenu: '',
    photo: ''
  });
const [adminContent, setAdminContent] = useState({
  accueilTitle: 'Bienvenue dans notre paroisse',
  accueilText: 'Découvrez notre communauté, nos activités et notre histoire.',
  menuText1: '⛪ Horaires des Messes\nDimanche : 7h00 et 9h00\nLundi : 5h45\nMardi : 5h45',
  menuText2: '🎯 Activités\nCatéchisme Français: Mer Ven 17h30-19h\nCatéchisme Enfant Ewe: Lun Mar Jeu 17h30-18h30\nCatéchisme Adulte Ewe : Sam Dim 16h-18h\nAdoration: Jeudi\nGroupe de prière : Mardi 18h',
  menuText3: '📞 Contact\nTéléphone : +228 XX XX XX XX\nEmail : paroisse@example.com\nAdresse : Tabligbo, Togo',
  historiqueText: 'La paroisse a été fondée en 1950. Depuis lors, elle a été un pilier spirituel pour la communauté locale.'
});

  const tabs = [
    { id: 'accueil', label: 'Accueil' },
    { id: 'menu', label: 'Menu' },
    { id: 'historique', label: 'Historique' },
    { id: 'publication', label: 'Publication' }
  ];

  useEffect(() => {
    loadData();
  }, []);

  const loadData = () => {
    try {
      const savedLogo = localStorage.getItem('paroisse_header_logo');
      if (savedLogo) {
        setHeaderLogo(savedLogo);
      }

      const savedArticles = localStorage.getItem('paroisse_articles');
      if (savedArticles) {
        setArticles(JSON.parse(savedArticles));
      } else {
        const defaultArticles = [
          { 
            id: 1, 
            titre: 'Célébration de Noël 2024', 
            date: '2024-12-25',
            contenu: 'Rejoignez-nous pour célébrer la naissance de notre Seigneur Jésus-Christ. Messe solennelle à 7h00 et 9h00.',
            photo: ''
          },
          { 
            id: 2, 
            titre: 'Journée de la Jeunesse', 
            date: '2024-11-15',
            contenu: 'Une journée spéciale dédiée à nos jeunes avec activités spirituelles et récréatives.',
            photo: ''
          },
          { 
            id: 3, 
            titre: 'Pèlerinage annuel', 
            date: '2024-10-10',
            contenu: 'Notre pèlerinage annuel vers le sanctuaire. Inscription obligatoire auprès du secrétariat.',
            photo: ''
          }
        ];
        setArticles(defaultArticles);
        localStorage.setItem('paroisse_articles', JSON.stringify(defaultArticles));
      }
    } catch (error) {
      console.log('Erreur chargement:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleLogin = (e) => {
    e.preventDefault();
    if (username === 'admin' && password === 'paroisse2024') {
      setIsAdmin(true);
      setShowLogin(false);
      setLoginError('');
      setUsername('');
      setPassword('');
    } else {
      setLoginError('Identifiants incorrects');
    }
  };

  const handleLogout = () => {
    setIsAdmin(false);
    setShowAddArticle(false);
  };

  const handleLogoUpload = (url) => {
    try {
      localStorage.setItem('paroisse_header_logo', url);
      setHeaderLogo(url);
      alert('Logo mis à jour avec succès !');
    } catch (error) {
      alert('Erreur lors de la sauvegarde du logo');
    }
  };

  const handleAddArticle = () => {
    if (!newArticle.titre || !newArticle.date || !newArticle.contenu) {
      alert('Veuillez remplir tous les champs obligatoires (titre, date, contenu)');
      return;
    }

    const article = {
      id: Date.now(),
      ...newArticle
    };

    const updatedArticles = [article, ...articles];
    setArticles(updatedArticles);
    localStorage.setItem('paroisse_articles', JSON.stringify(updatedArticles));
    
    setShowAddArticle(false);
    setNewArticle({ titre: '', date: '', contenu: '', photo: '' });
    alert('Article ajouté avec succès !');
  };

  const handleDeleteArticle = (id) => {
    if (window.confirm('Êtes-vous sûr de vouloir supprimer cet article ?')) {
      const updatedArticles = articles.filter(a => a.id !== id);
      setArticles(updatedArticles);
      localStorage.setItem('paroisse_articles', JSON.stringify(updatedArticles));
      alert('Article supprimé !');
    }
  };

  useEffect(() => {
    const handleKeyPress = (e) => {
      if (e.ctrlKey && e.shiftKey && e.key === 'A') {
        setShowLogin(true);
      }
    };
    
    window.addEventListener('keydown', handleKeyPress);
    return () => window.removeEventListener('keydown', handleKeyPress);
  }, []);

  if (loading) {
    return (
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', minHeight: '100vh' }}>
        <p style={{ fontSize: '20px', color: '#2c3e50' }}>Chargement...</p>
      </div>
    );
  }

  return (
    <div style={{ fontFamily: 'Arial, sans-serif' }}>
      <header style={{
        backgroundColor: '#2c3e50',
        color: 'white',
        padding: '40px 20px',
        textAlign: 'center',
        position: 'relative',
        overflow: 'hidden',
        minHeight: '200px'
      }}>
        <div style={{
          position: 'absolute',
          top: '50%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          opacity: '0.5',
          zIndex: '0',
          width: '100%',
          height: 'auto'
        }}>
          {headerLogo ? (
            <img src={headerLogo} alt="Logo MCCJ" style={{ width: '100%', height: 'auto', display: 'block' }} />
          ) : (
            <img src="/logo.png" alt="Logo MCCJ" style={{ width: '100%', height: 'auto', display: 'block' }} onError={(e) => e.target.style.display = 'none'} />
          )}
        </div>
        
        {isAdmin && (
          <>
            <button onClick={() => {
              const url = prompt('Entrez l\'URL du logo :');
              if (url !== null) handleLogoUpload(url);
            }} style={{
              position: 'absolute',
              top: '10px',
              right: '10px',
              backgroundColor: '#1abc9c',
              color: 'white',
              border: 'none',
              padding: '10px 15px',
              borderRadius: '5px',
              cursor: 'pointer',
              zIndex: '2',
              fontSize: '14px'
            }}>
              ✏️ Logo
            </button>
            <button onClick={handleLogout} style={{
              position: 'absolute',
              top: '10px',
              right: '90px',
              backgroundColor: '#e74c3c',
              color: 'white',
              border: 'none',
              padding: '10px 15px',
              borderRadius: '5px',
              cursor: 'pointer',
              zIndex: '2',
              fontSize: '14px'
            }}>
              🚪 Déco
            </button>
          </>
        )}
        
        <div style={{ position: 'relative', zIndex: '1' }}>
          <h1 style={{ margin: '0 0 10px 0', fontSize: '36px', textShadow: '2px 2px 4px rgba(0,0,0,0.7)' }}>
            Paroisse Saint Esprit Dominus Et Vivificans de Tabligbo
          </h1>
          <p style={{ margin: '0', fontSize: '18px', textShadow: '1px 1px 3px rgba(0,0,0,0.7)' }}>
            Bienvenue dans notre communauté
          </p>
        </div>
      </header>

      <nav style={{
        backgroundColor: '#34495e',
        padding: '0',
        display: 'flex',
        justifyContent: 'center',
        boxShadow: '0 2px 5px rgba(0,0,0,0.2)'
      }}>
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            style={{
              backgroundColor: activeTab === tab.id ? '#1abc9c' : 'transparent',
              color: 'white',
              border: 'none',
              padding: '15px 30px',
              cursor: 'pointer',
              fontSize: '16px',
              textTransform: 'capitalize',
              transition: 'all 0.3s'
            }}
          >
            {tab.label}
          </button>
        ))}
      </nav>

      <main style={{ padding: '40px 20px', maxWidth: '1200px', margin: '0 auto' }}>
        
      {activeTab === 'accueil' && (
  <div>
    <h2 style={{ color: '#2c3e50', borderBottom: '3px solid #1abc9c', paddingBottom: '10px' }}>Accueil</h2>
    <div style={{ marginTop: '30px' }}>
      <div style={{ backgroundColor: '#ecf0f1', padding: '20px', borderRadius: '10px', marginBottom: '20px' }}>
        
        {/* Titre modifiable */}
        <h3 style={{ color: '#34495e' }}>
          {adminContent.accueilTitle}
          {isAdmin && (
            <button
              onClick={() => {
                const newTitle = prompt('Modifier le titre Accueil:', adminContent.accueilTitle);
                if (newTitle !== null) {
                  const updated = { ...adminContent, accueilTitle: newTitle };
                  setAdminContent(updated);
                  localStorage.setItem('adminContent', JSON.stringify(updated));
                }
              }}
              style={{ marginLeft: '10px', cursor: 'pointer' }}
            >
              ✏️
            </button>
          )}
        </h3>

        {/* Texte modifiable */}
        <p style={{ lineHeight: '1.6', color: '#555' }}>
          {adminContent.accueilText}
          {isAdmin && (
            <button
              onClick={() => {
                const newText = prompt('Modifier le texte Accueil:', adminContent.accueilText);
                if (newText !== null) {
                  const updated = { ...adminContent, accueilText: newText };
                  setAdminContent(updated);
                  localStorage.setItem('adminContent', JSON.stringify(updated));
                }
              }}
              style={{ marginLeft: '10px', cursor: 'pointer' }}
            >
              ✏️
            </button>
          )}
        </p>

        {/* Message réservé admin */}
        {isAdmin && (
          <div style={{ backgroundColor: '#f1c40f', padding: '15px', borderRadius: '8px', color: 'white', fontWeight: 'bold', marginTop: '15px' }}>
            ⚠️ Soutenons Notre Paroisse.
          </div>
        )}
      </div>
    </div>
  </div>
)}




       {activeTab === 'menu' && (
  <div>
    <h2 style={{ color: '#2c3e50', borderBottom: '3px solid #1abc9c', paddingBottom: '10px' }}>Menu</h2>
    <div style={{ marginTop: '30px', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '20px' }}>

      {/* Horaires des Messes */}
      <div style={{ backgroundColor: '#fff', padding: '20px', borderRadius: '10px', boxShadow: '0 2px 10px rgba(0,0,0,0.1)' }}>
        <h3 style={{ color: '#1abc9c' }}>⛪ Horaires des Messes</h3>
        <p style={{ whiteSpace: 'pre-line', color: '#555' }}>
          {adminContent.menuText1}
          {isAdmin && (
            <button
              onClick={() => {
                const newText = prompt('Modifier Horaires des Messes:', adminContent.menuText1);
                if (newText !== null) {
                  const updated = { ...adminContent, menuText1: newText };
                  setAdminContent(updated);
                  localStorage.setItem('adminContent', JSON.stringify(updated));
                }
              }}
              style={{ marginLeft: '10px', cursor: 'pointer' }}
            >
              ✏️
            </button>
          )}
        </p>
      </div>

      {/* Activités */}
      <div style={{ backgroundColor: '#fff', padding: '20px', borderRadius: '10px', boxShadow: '0 2px 10px rgba(0,0,0,0.1)' }}>
        <h3 style={{ color: '#1abc9c' }}>🎯 Activités</h3>
        <p style={{ whiteSpace: 'pre-line', color: '#555' }}>
          {adminContent.menuText2}
          {isAdmin && (
            <button
              onClick={() => {
                const newText = prompt('Modifier Activités:', adminContent.menuText2);
                if (newText !== null) {
                  const updated = { ...adminContent, menuText2: newText };
                  setAdminContent(updated);
                  localStorage.setItem('adminContent', JSON.stringify(updated));
                }
              }}
              style={{ marginLeft: '10px', cursor: 'pointer' }}
            >
              ✏️
            </button>
          )}
        </p>
      </div>

      {/* Contact */}
      <div style={{ backgroundColor: '#fff', padding: '20px', borderRadius: '10px', boxShadow: '0 2px 10px rgba(0,0,0,0.1)' }}>
        <h3 style={{ color: '#1abc9c' }}>📞 Contact</h3>
        <p style={{ whiteSpace: 'pre-line', color: '#555' }}>
          {adminContent.menuText3}
          {isAdmin && (
            <button
              onClick={() => {
                const newText = prompt('Modifier Contact:', adminContent.menuText3);
                if (newText !== null) {
                  const updated = { ...adminContent, menuText3: newText };
                  setAdminContent(updated);
                  localStorage.setItem('adminContent', JSON.stringify(updated));
                }
              }}
              style={{ marginLeft: '10px', cursor: 'pointer' }}
            >
              ✏️
            </button>
          )}
        </p>
      </div>

    </div>
  </div>
)}

{activeTab === 'historique' && (
  <div>
    <h2 style={{ color: '#2c3e50', borderBottom: '3px solid #1abc9c', paddingBottom: '10px' }}>Historique</h2>
    <div style={{ marginTop: '30px' }}>
      <div style={{ backgroundColor: '#fff', padding: '30px', borderRadius: '10px', boxShadow: '0 2px 10px rgba(0,0,0,0.1)' }}>
        <h3 style={{ color: '#34495e' }}>Notre Histoire</h3>
        <p style={{ lineHeight: '1.8', color: '#555', marginBottom: '20px' }}>
          {adminContent.historiqueText}
        </p>

        {/* ← BOUTON ADMIN POUR MODIFIER */}
        {isAdmin && (
          <button onClick={() => {
            setTempHistoriqueText(adminContent.historiqueText); // charge le texte actuel
            setEditingHistorique(true); // ouvre l'éditeur
          }} style={{
            backgroundColor: '#1abc9c',
            color: 'white',
            border: 'none',
            padding: '10px 15px',
            borderRadius: '5px',
            cursor: 'pointer',
            marginTop: '10px'
          }}>
            ✏️ Modifier
          </button>
        )}

        <h4 style={{ color: '#1abc9c', marginTop: '20px' }}>Dates importantes</h4>
        <ul style={{ lineHeight: '2', color: '#555' }}>
          <li><strong>1950</strong> - Fondation de la paroisse</li>
          <li><strong>1975</strong> - Construction de l'église actuelle</li>
          <li><strong>2000</strong> - Rénovation majeure</li>
          <li><strong>2020</strong> - 70ème anniversaire</li>
        </ul>
      </div>
    </div>
  </div>
)}


        {activeTab === 'publication' && (
          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
              <h2 style={{ color: '#2c3e50', borderBottom: '3px solid #1abc9c', paddingBottom: '10px', margin: 0 }}>Publications</h2>
              {isAdmin && (
                <button onClick={() => setShowAddArticle(true)} style={{
                  backgroundColor: '#1abc9c',
                  color: 'white',
                  border: 'none',
                  padding: '12px 25px',
                  borderRadius: '5px',
                  cursor: 'pointer',
                  fontSize: '16px',
                  fontWeight: 'bold'
                }}>
                  ➕ Ajouter
                </button>
              )}
            </div>
            
            <div style={{ marginTop: '30px' }}>
              {articles.length === 0 ? (
                <div style={{ backgroundColor: '#fff', padding: '60px', borderRadius: '10px', textAlign: 'center', boxShadow: '0 2px 10px rgba(0,0,0,0.1)' }}>
                  <p style={{ color: '#7f8c8d', fontSize: '18px' }}>📝 Aucun article</p>
                </div>
              ) : (
                articles.map((article) => (
                  <div key={article.id} style={{ backgroundColor: '#fff', padding: '25px', borderRadius: '10px', boxShadow: '0 2px 10px rgba(0,0,0,0.1)', marginBottom: '20px' }}>
                    <div style={{ display: 'flex', gap: '20px', flexWrap: 'wrap' }}>
                      <div style={{ minWidth: '200px', flex: '0 0 200px' }}>
                        {article.photo ? (
                          <img src={article.photo} alt={article.titre} style={{ width: '100%', height: '200px', objectFit: 'cover', borderRadius: '10px' }} />
                        ) : (
                          <div style={{ border: '2px dashed #bdc3c7', borderRadius: '10px', padding: '40px', textAlign: 'center', backgroundColor: '#f9f9f9', height: '200px', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
                            <p style={{ color: '#7f8c8d', fontSize: '18px', margin: 0 }}>📷</p>
                          </div>
                        )}
                      </div>
                      <div style={{ flex: '1', minWidth: '250px' }}>
                        <h3 style={{ color: '#1abc9c', marginTop: '0' }}>{article.titre}</h3>
                        <p style={{ color: '#7f8c8d', fontSize: '14px', marginBottom: '15px' }}>
                          📅 {new Date(article.date).toLocaleDateString('fr-FR')}
                        </p>
                        <p style={{ lineHeight: '1.6', color: '#555', whiteSpace: 'pre-wrap' }}>{article.contenu}</p>
                        {isAdmin && (
                          <button onClick={() => handleDeleteArticle(article.id)} style={{
                            backgroundColor: '#e74c3c',
                            color: 'white',
                            border: 'none',
                            padding: '8px 15px',
                            borderRadius: '5px',
                            cursor: 'pointer',
                            marginTop: '15px',
                            fontSize: '14px'
                          }}>
                            🗑️ Supprimer
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        )}

      </main>

      <footer style={{ backgroundColor: '#2c3e50', color: 'white', textAlign: 'center', padding: '20px', marginTop: '50px' }}>
        <p>© 2024 Paroisse Saint Esprit Dominus Et Vivificans de Tabligbo</p>
        <p style={{ fontSize: '14px', marginTop: '10px' }}>📍 BP 22 Tabligbo, Togo |E-mail:paroissesaintespritdetabligbo@gmail.com |☎️ +228 XX XX XX XX</p>
      </footer>

      {showLogin && (
        <div style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, backgroundColor: 'rgba(0,0,0,0.5)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1000 }}>
          <div style={{ backgroundColor: 'white', padding: '30px', borderRadius: '10px', boxShadow: '0 4px 20px rgba(0,0,0,0.3)', width: '100%', maxWidth: '400px' }}>
            <h2 style={{ color: '#2c3e50', marginBottom: '20px' }}>🔐 Connexion Admin</h2>
            <input type="text" placeholder="Nom d'utilisateur" value={username} onChange={(e) => setUsername(e.target.value)} style={{ width: '100%', padding: '12px', marginBottom: '15px', border: '2px solid #ddd', borderRadius: '5px', fontSize: '16px', boxSizing: 'border-box' }} />
            <input type="password" placeholder="Mot de passe" value={password} onChange={(e) => setPassword(e.target.value)} style={{ width: '100%', padding: '12px', marginBottom: '15px', border: '2px solid #ddd', borderRadius: '5px', fontSize: '16px', boxSizing: 'border-box' }} />
            {loginError && <p style={{ color: '#e74c3c', marginBottom: '15px', fontWeight: 'bold' }}>❌ {loginError}</p>}
            <div style={{ display: 'flex', gap: '10px' }}>
              <button onClick={handleLogin} style={{ flex: 1, backgroundColor: '#1abc9c', color: 'white', border: 'none', padding: '12px', borderRadius: '5px', cursor: 'pointer', fontSize: '16px', fontWeight: 'bold' }}>Connexion</button>
              <button onClick={() => setShowLogin(false)} style={{ flex: 1, backgroundColor: '#95a5a6', color: 'white', border: 'none', padding: '12px', borderRadius: '5px', cursor: 'pointer', fontSize: '16px', fontWeight: 'bold' }}>Annuler</button>
            </div>
          </div>
        </div>
      )}

      {showAddArticle && (
        <div style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, backgroundColor: 'rgba(0,0,0,0.5)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1000, padding: '20px', overflowY: 'auto' }}>
          <div style={{ backgroundColor: 'white', padding: '30px', borderRadius: '10px', boxShadow: '0 4px 20px rgba(0,0,0,0.3)', width: '100%', maxWidth: '600px' }}>
            <h2 style={{ color: '#2c3e50', marginBottom: '20px' }}>➕ Nouvel article</h2>
            <input type="text" placeholder="Titre" value={newArticle.titre} onChange={(e) => setNewArticle({...newArticle, titre: e.target.value})} style={{ width: '100%', padding: '12px', marginBottom: '15px', border: '2px solid #ddd', borderRadius: '5px', fontSize: '16px', boxSizing: 'border-box' }} />
            <input type="date" value={newArticle.date} onChange={(e) => setNewArticle({...newArticle, date: e.target.value})} style={{ width: '100%', padding: '12px', marginBottom: '15px', border: '2px solid #ddd', borderRadius: '5px', fontSize: '16px', boxSizing: 'border-box' }} />
            <textarea placeholder="Contenu" value={newArticle.contenu} onChange={(e) => setNewArticle({...newArticle, contenu: e.target.value})} rows="6" style={{ width: '100%', padding: '12px', marginBottom: '15px', border: '2px solid #ddd', borderRadius: '5px', fontSize: '16px', boxSizing: 'border-box', resize: 'vertical' }} />
           <input
  type="file"
  accept="image/*"
  onChange={(e) => {
    const file = e.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onloadend = () => {
      setNewArticle({ ...newArticle, photo: reader.result });
    };
    reader.readAsDataURL(file);
  }}
  style={{
    width: '100%',
    padding: '12px',
    marginBottom: '20px',
    border: '2px solid #ddd',
    borderRadius: '5px',
    fontSize: '16px',
    boxSizing: 'border-box'
  }}
/>

            <div style={{ display: 'flex', gap: '10px' }}>
              <button onClick={handleAddArticle} style={{ flex: 1, backgroundColor: '#1abc9c', color: 'white', border: 'none', padding: '12px', borderRadius: '5px', cursor: 'pointer', fontSize: '16px', fontWeight: 'bold' }}>✅ Publier</button>
              <button onClick={() => { setShowAddArticle(false); setNewArticle({ titre: '', date: '', contenu: '', photo: '' }); }} style={{ flex: 1, backgroundColor: '#95a5a6', color: 'white', border: 'none', padding: '12px', borderRadius: '5px', cursor: 'pointer', fontSize: '16px', fontWeight: 'bold' }}>❌ Annuler</button>
            </div>
          </div>
        </div>
      )}
      {editingHistorique && (
  <div style={{
    position: 'fixed', top: 0, left: 0, right: 0, bottom: 0,
    backgroundColor: 'rgba(0,0,0,0.5)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1000
  }}>
    <div style={{ backgroundColor: 'white', padding: '20px', borderRadius: '10px', width: '90%', maxWidth: '500px' }}>
      <h3>Modifier l'Historique</h3>
      <textarea
        value={tempHistoriqueText}
        onChange={(e) => setTempHistoriqueText(e.target.value)}
        rows={8}
        style={{ width: '100%', padding: '10px', fontSize: '16px' }}
      />
      <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '10px', marginTop: '10px' }}>
        <button onClick={() => {
          const updated = { ...adminContent, historiqueText: tempHistoriqueText };
          setAdminContent(updated);
          localStorage.setItem('adminContent', JSON.stringify(updated));
          setEditingHistorique(false);
        }} style={{ backgroundColor: '#1abc9c', color: 'white', padding: '10px', border: 'none', borderRadius: '5px' }}>
          ✅ Sauvegarder
        </button>
        <button onClick={() => setEditingHistorique(false)} style={{ backgroundColor: '#e74c3c', color: 'white', padding: '10px', border: 'none', borderRadius: '5px' }}>
          ❌ Annuler
        </button>
      </div>
    </div>
  </div>
)}

    </div>
  );
}

export default App;