import { useState, useEffect } from 'react';
import { initializeApp } from "firebase/app";
import { getFirestore, collection, addDoc, deleteDoc, doc, onSnapshot, setDoc, query, orderBy } from "firebase/firestore";

// --- ÉTAPE 3 : TU COLLERAS TES CLES ICI PLUS TARD ---
const firebaseConfig = {
  apiKey: "AIzaSyC2EzFgLm_MJQyIv6-QBCH3sINrRAw5CWU",
  authDomain: "paroisse-5002d.firebaseapp.com",
  projectId: "paroisse-5002d",
  storageBucket: "paroisse-5002d.firebasestorage.app",
  messagingSenderId: "748628931864",
  appId: "1:748628931864:web:8d01e61974618cf235da6d"
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);
// -----------------------------------------------------

function App() {
  const [activeTab, setActiveTab] = useState('accueil');
  const [isAdmin, setIsAdmin] = useState(false);
  const [showLogin, setShowLogin] = useState(false);
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [loginError, setLoginError] = useState('');
  const [headerLogo, setHeaderLogo] = useState('');
  const [loading, setLoading] = useState(true);
  
  const [articles, setArticles] = useState([]);
  const [showAddArticle, setShowAddArticle] = useState(false);
  const [newArticle, setNewArticle] = useState({
    titre: '',
    date: '',
    contenu: '',
    photo: ''
  });

  const tabs = [
    { id: 'accueil', label: 'Accueil' },
    { id: 'menu', label: 'Menu' },
    { id: 'historique', label: 'Historique' },
    { id: 'publication', label: 'Publication' }
  ];

  useEffect(() => {
    const articlesQuery = query(collection(db, "articles"), orderBy("date", "desc"));
    const unsubscribeArticles = onSnapshot(articlesQuery, (snapshot) => {
      const articlesList = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
      setArticles(articlesList);
      setLoading(false);
    }, (error) => { console.error("Erreur:", error); setLoading(false); });

    const unsubscribeLogo = onSnapshot(doc(db, "config", "general"), (docSnap) => {
      if (docSnap.exists()) setHeaderLogo(docSnap.data().logoUrl || '');
    });

    return () => { unsubscribeArticles(); unsubscribeLogo(); };
  }, []);

  const handleLogin = (e) => {
    e.preventDefault();
    if (username === 'admin' && password === 'paroisse2024') {
      setIsAdmin(true); setShowLogin(false); setLoginError(''); setUsername(''); setPassword('');
    } else { setLoginError('Identifiants incorrects'); }
  };
  const handleLogout = () => { setIsAdmin(false); setShowAddArticle(false); };
  
  const handleLogoUpload = (url) => {
    setDoc(doc(db, "config", "general"), { logoUrl: url }, { merge: true })
      .then(() => alert('Logo mis à jour !'))
      .catch(() => alert('Erreur sauvegarde logo'));
  };
  const handleAddArticle = () => {
    if (!newArticle.titre || !newArticle.date || !newArticle.contenu) return alert('Champs obligatoires !');
    addDoc(collection(db, "articles"), newArticle)
      .then(() => { setShowAddArticle(false); setNewArticle({ titre: '', date: '', contenu: '', photo: '' }); alert('Ajouté !'); })
      .catch(() => alert('Erreur ajout'));
  };
  const handleDeleteArticle = (id) => {
    if (window.confirm('Supprimer ?')) {
      deleteDoc(doc(db, "articles", id)).then(() => alert('Supprimé !')).catch(() => alert('Erreur suppression'));
    }
  };

  useEffect(() => {
    const handleKeyPress = (e) => { if (e.ctrlKey && e.shiftKey && e.key === 'A') setShowLogin(true); };
    window.addEventListener('keydown', handleKeyPress);
    return () => window.removeEventListener('keydown', handleKeyPress);
  }, []);

  if (loading) return <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', minHeight: '100vh' }}><p>Chargement...</p></div>;

  return (
    <div style={{ fontFamily: 'Arial, sans-serif' }}>
      <header style={{ backgroundColor: '#2c3e50', color: 'white', padding: '40px 20px', textAlign: 'center', position: 'relative', overflow: 'hidden', minHeight: '200px' }}>
        <div style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)', opacity: '0.5', zIndex: '0', width: '100%', height: 'auto' }}>
          {headerLogo ? <img src={headerLogo} alt="Logo" style={{ width: '100%', height: 'auto' }} /> : <img src="/logo.png" alt="Logo" style={{ width: '100%', height: 'auto' }} onError={(e) => e.target.style.display = 'none'} />}
        </div>
        {isAdmin && (
          <>
            <button onClick={() => { const url = prompt('URL Logo :'); if(url) handleLogoUpload(url); }} style={{ position: 'absolute', top: '10px', right: '10px', backgroundColor: '#1abc9c', color: 'white', border: 'none', padding: '10px', borderRadius: '5px', cursor: 'pointer', zIndex: '2' }}>✏️ Logo</button>
            <button onClick={handleLogout} style={{ position: 'absolute', top: '10px', right: '90px', backgroundColor: '#e74c3c', color: 'white', border: 'none', padding: '10px', borderRadius: '5px', cursor: 'pointer', zIndex: '2' }}>🚪 Déco</button>
          </>
        )}
        <div style={{ position: 'relative', zIndex: '1' }}>
          <h1 style={{ margin: '0 0 10px 0', fontSize: '36px', textShadow: '2px 2px 4px rgba(0,0,0,0.7)' }}>Paroisse Saint Esprit Dominus Et Vivificans de Tabligbo</h1>
          <p>Bienvenue dans notre communauté</p>
        </div>
      </header>
      <nav style={{ backgroundColor: '#34495e', padding: '0', display: 'flex', justifyContent: 'center', boxShadow: '0 2px 5px rgba(0,0,0,0.2)' }}>
        {tabs.map((tab) => (
          <button key={tab.id} onClick={() => setActiveTab(tab.id)} style={{ backgroundColor: activeTab === tab.id ? '#1abc9c' : 'transparent', color: 'white', border: 'none', padding: '15px 30px', cursor: 'pointer', fontSize: '16px', transition: 'all 0.3s' }}>{tab.label}</button>
        ))}
      </nav>
      <main style={{ padding: '40px 20px', maxWidth: '1200px', margin: '0 auto' }}>
        {activeTab === 'accueil' && <div><h2 style={{ color: '#2c3e50', borderBottom: '3px solid #1abc9c' }}>Accueil</h2><div style={{ marginTop: '30px', padding: '20px', backgroundColor: '#ecf0f1', borderRadius: '10px' }}><h3>Bienvenue</h3><p>Découvrez notre communauté.</p></div></div>}
        {activeTab === 'menu' && <div><h2 style={{ color: '#2c3e50', borderBottom: '3px solid #1abc9c' }}>Menu</h2><div style={{ marginTop: '30px', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '20px' }}><div style={{ padding: '20px', boxShadow: '0 2px 10px rgba(0,0,0,0.1)' }}><h3>⛪ Horaires</h3><ul style={{ lineHeight: '2' }}><li>Dimanche : 7h00 et 9h00</li><li>Lundi-Vendredi : 5h45</li><li>Samedi : 6h00</li></ul></div><div style={{ padding: '20px', boxShadow: '0 2px 10px rgba(0,0,0,0.1)' }}><h3>🎯 Activités</h3><ul style={{ lineHeight: '2' }}><li>Catéchisme Fr : Mer Ven 17h30</li><li>Prière : Mardi 18h</li></ul></div></div></div>}
        {activeTab === 'historique' && <div><h2 style={{ color: '#2c3e50', borderBottom: '3px solid #1abc9c' }}>Historique</h2><div style={{ marginTop: '30px', padding: '30px', boxShadow: '0 2px 10px rgba(0,0,0,0.1)' }}><h3>Notre Histoire</h3><p>Fondée en 1950, la paroisse est un pilier spirituel.</p><ul style={{ marginTop: '20px' }}><li><strong>1950</strong> - Fondation</li><li><strong>1975</strong> - Construction</li></ul></div></div>}
        {activeTab === 'publication' && (
          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '20px' }}>
              <h2 style={{ color: '#2c3e50', borderBottom: '3px solid #1abc9c', margin: 0 }}>Publications</h2>
              {isAdmin && <button onClick={() => setShowAddArticle(true)} style={{ backgroundColor: '#1abc9c', color: 'white', border: 'none', padding: '10px', borderRadius: '5px', cursor: 'pointer' }}>➕ Ajouter</button>}
            </div>
            <div style={{ marginTop: '30px' }}>
              {articles.length === 0 ? <p>Aucun article.</p> : articles.map((article) => (
                <div key={article.id} style={{ backgroundColor: '#fff', padding: '25px', marginBottom: '20px', boxShadow: '0 2px 10px rgba(0,0,0,0.1)', display: 'flex', gap: '20px', flexWrap: 'wrap' }}>
                  <div style={{ minWidth: '200px', flex: '0 0 200px' }}>
                    {article.photo ? <img src={article.photo} alt="" style={{ width: '100%', height: '200px', objectFit: 'cover', borderRadius: '10px' }} /> : <div style={{ height: '200px', backgroundColor: '#f9f9f9', borderRadius: '10px', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#ccc' }}>📷</div>}
                  </div>
                  <div style={{ flex: '1' }}>
                    <h3 style={{ color: '#1abc9c' }}>{article.titre}</h3>
                    <p style={{ color: '#7f8c8d' }}>📅 {new Date(article.date).toLocaleDateString('fr-FR')}</p>
                    <p style={{ lineHeight: '1.6' }}>{article.contenu}</p>
                    {isAdmin && <button onClick={() => handleDeleteArticle(article.id)} style={{ backgroundColor: '#e74c3c', color: 'white', border: 'none', padding: '5px 10px', borderRadius: '5px', cursor: 'pointer' }}>🗑️ Supprimer</button>}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </main>
      <footer style={{ backgroundColor: '#2c3e50', color: 'white', textAlign: 'center', padding: '20px', marginTop: '50px' }}>© 2024 Paroisse Saint Esprit</footer>

      {showLogin && <div style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, backgroundColor: 'rgba(0,0,0,0.5)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1000 }}><div style={{ backgroundColor: 'white', padding: '30px', borderRadius: '10px', width: '400px' }}><h2>Connexion Admin</h2><input type="text" placeholder="User" value={username} onChange={e => setUsername(e.target.value)} style={{ width: '100%', marginBottom: '10px', padding: '10px' }} /><input type="password" placeholder="Pass" value={password} onChange={e => setPassword(e.target.value)} style={{ width: '100%', marginBottom: '10px', padding: '10px' }} /><p style={{ color: 'red' }}>{loginError}</p><button onClick={handleLogin} style={{ width: '100%', backgroundColor: '#1abc9c', color: 'white', border: 'none', padding: '10px', borderRadius: '5px', cursor: 'pointer' }}>Connexion</button><button onClick={() => setShowLogin(false)} style={{ width: '100%', marginTop: '10px', backgroundColor: '#95a5a6', color: 'white', border: 'none', padding: '10px', borderRadius: '5px', cursor: 'pointer' }}>Annuler</button></div></div>}

      {showAddArticle && <div style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, backgroundColor: 'rgba(0,0,0,0.5)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1000 }}><div style={{ backgroundColor: 'white', padding: '30px', borderRadius: '10px', width: '500px' }}><h2>Nouvel article</h2><input type="text" placeholder="Titre" value={newArticle.titre} onChange={e => setNewArticle({...newArticle, titre: e.target.value})} style={{ width: '100%', marginBottom: '10px', padding: '10px' }} /><input type="date" value={newArticle.date} onChange={e => setNewArticle({...newArticle, date: e.target.value})} style={{ width: '100%', marginBottom: '10px', padding: '10px' }} /><textarea placeholder="Contenu" value={newArticle.contenu} onChange={e => setNewArticle({...newArticle, contenu: e.target.value})} style={{ width: '100%', marginBottom: '10px', padding: '10px' }} /><input type="file" onChange={(e) => { const file = e.target.files[0]; if(file){ const reader = new FileReader(); reader.onload = () => setNewArticle({...newArticle, photo: reader.result}); reader.readAsDataURL(file); } }} style={{ marginBottom: '10px' }} /><div style={{ display: 'flex', gap: '10px' }}><button onClick={handleAddArticle} style={{ flex: 1, backgroundColor: '#1abc9c', color: 'white', border: 'none', padding: '10px', cursor: 'pointer' }}>Publier</button><button onClick={() => setShowAddArticle(false)} style={{ flex: 1, backgroundColor: '#95a5a6', color: 'white', border: 'none', padding: '10px', cursor: 'pointer' }}>Annuler</button></div></div></div>}
    </div>
  );
}

export default App;