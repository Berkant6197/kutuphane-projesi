import { useEffect, useState } from 'react';
import './App.css';

// --- TİPLER ---
interface Category { id: number; name: string; }
interface Author { id: number; name: string; }
interface Book {
  id: number;
  title: string;
  imageUrl: string;
  category: Category;
  authors: Author[];
}
interface User {
  id: number;
  email: string;
  role: 'admin' | 'user';
}

function App() {
  // --- STATE'LER ---
  const [user, setUser] = useState<User | null>(null);
  const [authMode, setAuthMode] = useState<'login' | 'register'>('login');

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("user");

  const [books, setBooks] = useState<Book[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [authors, setAuthors] = useState<Author[]>([]);
  
  const [newTitle, setNewTitle] = useState("");
  const [newImage, setNewImage] = useState("");
  const [selectedCatId, setSelectedCatId] = useState("");
  const [selectedAuthId, setSelectedAuthId] = useState("");
  const [newCatName, setNewCatName] = useState("");
  const [newAuthName, setNewAuthName] = useState("");

  const [showAdminPanel, setShowAdminPanel] = useState(false); // Admin paneli gizle/göster

  const refreshData = () => {
    fetch('http://localhost:3000/books').then(r => r.json()).then(setBooks);
    fetch('http://localhost:3000/categories').then(r => r.json()).then(setCategories);
    fetch('http://localhost:3000/authors').then(r => r.json()).then(setAuthors);
  };

  useEffect(() => {
    if (user) refreshData();
  }, [user]);

  const handleAuth = async (e: React.FormEvent) => {
    e.preventDefault();
    const endpoint = authMode === 'login' ? 'login' : 'register';
    const bodyData = authMode === 'login' ? { email, password } : { email, password, role };

    try {
      const res = await fetch(`http://localhost:3000/users/${endpoint}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(bodyData)
      });

      if (res.ok) {
        const data = await res.json();
        if (authMode === 'login') {
          setUser(data);
        } else {
          alert("Kayıt Başarılı! Giriş yapınız.");
          setAuthMode('login');
        }
      } else {
        alert("Hata! Bilgileri kontrol et.");
      }
    } catch (err) { console.error(err); }
  };

  const handleLogout = () => {
    setUser(null);
    setBooks([]);
    setEmail(""); setPassword("");
  };

  const handleAddBook = async (e: React.FormEvent) => {
    e.preventDefault();
    const newBookData = { title: newTitle, imageUrl: newImage, categoryId: Number(selectedCatId), authorIds: [Number(selectedAuthId)] };
    await fetch('http://localhost:3000/books', { method: 'POST', headers: {'Content-Type': 'application/json'}, body: JSON.stringify(newBookData) });
    refreshData(); setNewTitle(""); setNewImage(""); alert("Kitap Eklendi!");
  };

  const handleDelete = async (id: number) => {
    if (window.confirm("Bu kitabı silmek istediğine emin misin?")) {
      await fetch(`http://localhost:3000/books/${id}`, { method: 'DELETE' });
      refreshData();
    }
  };

  const handleAddCategory = async () => {
    if(!newCatName) return;
    await fetch('http://localhost:3000/categories', { method: 'POST', headers: {'Content-Type': 'application/json'}, body: JSON.stringify({ name: newCatName }) });
    refreshData(); setNewCatName("");
  };
  const handleAddAuthor = async () => {
    if(!newAuthName) return;
    await fetch('http://localhost:3000/authors', { method: 'POST', headers: {'Content-Type': 'application/json'}, body: JSON.stringify({ name: newAuthName }) });
    refreshData(); setNewAuthName("");
  };

  // --- TASARIM İÇİN CSS STİLLERİ ---
  const styles = {
    container: { fontFamily: "'Inter', 'Segoe UI', sans-serif", minHeight: '100vh', backgroundColor: '#f0f2f5', color: '#333' },
    authContainer: { display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100vh', background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)' },
    authBox: { backgroundColor: 'rgba(255, 255, 255, 0.95)', padding: '50px', borderRadius: '20px', width: '350px', boxShadow: '0 15px 35px rgba(0,0,0,0.2)', textAlign: 'center' as const },
    input: { width: '100%', padding: '12px', margin: '10px 0', borderRadius: '8px', border: '1px solid #ddd', fontSize: '14px', boxSizing: 'border-box' as const },
    button: { width: '100%', padding: '12px', backgroundColor: '#667eea', color: 'white', border: 'none', borderRadius: '8px', cursor: 'pointer', fontSize: '16px', fontWeight: 'bold', transition: '0.3s' },
    header: { backgroundColor: '#fff', padding: '20px 40px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', boxShadow: '0 2px 10px rgba(0,0,0,0.05)' },
    adminPanel: { backgroundColor: '#fff', padding: '30px', margin: '30px auto', maxWidth: '800px', borderRadius: '15px', boxShadow: '0 5px 20px rgba(0,0,0,0.05)' },
    cardGrid: { display: 'flex', gap: '30px', flexWrap: 'wrap' as const, justifyContent: 'center', padding: '40px' },
    card: { backgroundColor: 'white', borderRadius: '15px', width: '240px', boxShadow: '0 10px 25px rgba(0,0,0,0.08)', overflow: 'hidden', transition: 'transform 0.3s ease', position: 'relative' as const },
    cardImg: { width: '100%', height: '320px', objectFit: 'cover' as const },
    cardContent: { padding: '20px' },
    badge: { display: 'inline-block', padding: '4px 10px', borderRadius: '20px', fontSize: '12px', fontWeight: 'bold', marginBottom: '10px', backgroundColor: '#e0f2f1', color: '#00695c' },
    deleteBtn: { position: 'absolute' as const, top: '15px', right: '15px', backgroundColor: '#ef5350', color: 'white', border: 'none', borderRadius: '50%', width: '35px', height: '35px', cursor: 'pointer', boxShadow: '0 4px 10px rgba(239, 83, 80, 0.4)', fontWeight: 'bold' }
  };

  // --- EKRAN 1: GİRİŞ / KAYIT ---
  if (!user) {
    return (
      <div style={styles.authContainer}>
        <div style={styles.authBox}>
          <h2 style={{ color: '#4a5568', marginBottom: '20px' }}>{authMode === 'login' ? 'GİRİŞ YAP' : 'KAYIT OL'}</h2>
          <form onSubmit={handleAuth}>
            <input type="email" placeholder="E-posta Adresi" value={email} onChange={e => setEmail(e.target.value)} required style={styles.input} />
            <input type="password" placeholder="Şifre" value={password} onChange={e => setPassword(e.target.value)} required style={styles.input} />
            
            {authMode === 'register' && (
              <select value={role} onChange={e => setRole(e.target.value)} style={styles.input}>
                <option value="user">Normal Okuyucu</option>
                <option value="admin">Yönetici (Admin)</option>
              </select>
            )}

            <button type="submit" style={styles.button}>
              {authMode === 'login' ? 'Giriş Yap' : 'Kayıt Ol'}
            </button>
          </form>
          <p onClick={() => setAuthMode(authMode === 'login' ? 'register' : 'login')} style={{ marginTop: '20px', color: '#667eea', cursor: 'pointer', fontSize: '14px' }}>
            {authMode === 'login' ? 'Hesabın yok mu? Hemen Kaydol' : 'Zaten üye misin? Giriş Yap'}
          </p>
        </div>
      </div>
    );
  }

  // --- EKRAN 2: ANA PANEL ---
  return (
    <div style={styles.container}>
      {/* HEADER */}
      <div style={styles.header}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
          <div style={{ width: '40px', height: '40px', backgroundColor: '#667eea', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white', fontWeight: 'bold', fontSize: '18px' }}>
            {user.role === 'admin' ? 'A' : 'U'}
          </div>
          <div>
            <h3 style={{ margin: 0, color: '#2d3748' }}>Kütüphane Paneli</h3>
            <span style={{ fontSize: '12px', color: '#718096' }}>{user.email} ({user.role === 'admin' ? 'Yönetici' : 'Okuyucu'})</span>
          </div>
        </div>
        
        <div style={{display: 'flex', gap: '10px'}}>
            {user.role === 'admin' && (
                <button onClick={() => setShowAdminPanel(!showAdminPanel)} style={{...styles.button, backgroundColor: '#48bb78', padding: '10px 20px', width: 'auto'}}>
                    {showAdminPanel ? 'Paneli Gizle' : 'Yönetim Paneli'}
                </button>
            )}
            <button onClick={handleLogout} style={{...styles.button, backgroundColor: '#fc8181', padding: '10px 20px', width: 'auto'}}>Çıkış</button>
        </div>
      </div>

      {/* ADMIN PANEL (Gizlenip Açılabilir) */}
      {user.role === 'admin' && showAdminPanel && (
        <div style={styles.adminPanel}>
          <h3 style={{ borderBottom: '2px solid #edf2f7', paddingBottom: '15px', color: '#2d3748' }}>⚙️ Hızlı İşlemler</h3>
          
          <div style={{ display: 'flex', gap: '20px', marginBottom: '30px', flexWrap: 'wrap' }}>
             <div style={{ flex: 1 }}>
                <label style={{fontSize: '13px', fontWeight: 'bold', color: '#718096'}}>Kategori Ekle</label>
                <div style={{display: 'flex', gap: '5px'}}>
                    <input value={newCatName} onChange={e => setNewCatName(e.target.value)} placeholder="Tarih" style={styles.input} />
                    <button onClick={handleAddCategory} style={{...styles.button, width: '60px'}}>+</button>
                </div>
             </div>
             <div style={{ flex: 1 }}>
                <label style={{fontSize: '13px', fontWeight: 'bold', color: '#718096'}}>Yazar Ekle</label>
                <div style={{display: 'flex', gap: '5px'}}>
                    <input value={newAuthName} onChange={e => setNewAuthName(e.target.value)} placeholder="Yazar Adı" style={styles.input} />
                    <button onClick={handleAddAuthor} style={{...styles.button, width: '60px'}}>+</button>
                </div>
             </div>
          </div>

          <h4 style={{ color: '#4a5568' }}>📖 Yeni Kitap Kaydı</h4>
          <form onSubmit={handleAddBook} style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '15px' }}>
            <input placeholder="Kitap Adı" value={newTitle} onChange={e => setNewTitle(e.target.value)} style={styles.input} />
            <input placeholder="Kapak Resim URL (https://...)" value={newImage} onChange={e => setNewImage(e.target.value)} style={styles.input} />
            <select value={selectedCatId} onChange={e => setSelectedCatId(e.target.value)} style={styles.input}>
              <option value="">Kategori Seç...</option>
              {categories.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
            </select>
            <select value={selectedAuthId} onChange={e => setSelectedAuthId(e.target.value)} style={styles.input}>
              <option value="">Yazar Seç...</option>
              {authors.map(a => <option key={a.id} value={a.id}>{a.name}</option>)}
            </select>
            <button type="submit" style={{ ...styles.button, gridColumn: 'span 2', backgroundColor: '#667eea' }}>KİTABI KAYDET</button>
          </form>
        </div>
      )}

      {/* KİTAP LİSTESİ */}
      <div style={styles.cardGrid}>
        {books.map((book) => (
          <div key={book.id} style={styles.card}>
            <div style={{overflow: 'hidden'}}>
                <img src={book.imageUrl || 'https://images.unsplash.com/photo-1543002588-bfa74002ed7e?auto=format&fit=crop&q=80&w=300&h=400'} alt={book.title} style={styles.cardImg} />
            </div>
            
            <div style={styles.cardContent}>
              <span style={styles.badge}>{book.category?.name || 'Genel'}</span>
              <h4 style={{ margin: '5px 0', fontSize: '18px', color: '#2d3748' }}>{book.title}</h4>
              <p style={{ fontSize: '14px', color: '#718096', marginTop: '5px' }}>✍️ {book.authors.map(a => a.name).join(', ')}</p>
            </div>
            
            {user.role === 'admin' && (
              <button onClick={() => handleDelete(book.id)} style={styles.deleteBtn} title="Kitabı Sil">🗑️</button>
            )}
          </div>
        ))}

        {books.length === 0 && (
            <div style={{textAlign: 'center', color: '#a0aec0', marginTop: '50px'}}>
                <h3>Henüz hiç kitap eklenmemiş.</h3>
                {user.role === 'admin' && <p>Yönetim panelinden ilk kitabını ekle!</p>}
            </div>
        )}
      </div>
    </div>
  );
}

export default App;