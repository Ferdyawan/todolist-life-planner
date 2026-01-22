// src/components/Widgets.jsx
import React, { useState, useEffect } from 'react';

// 1. Navigation Cards dengan Gambar Unsplash yang spesifik
export const HeaderNav = () => {
  const cards = [
    { title: 'Daily', img: 'https://images.unsplash.com/photo-1506784983877-45594efa4cbe?w=500&q=80' },
    { title: 'Planners', img: 'https://images.unsplash.com/photo-1484480974693-6ca0a78fb36b?w=500&q=80' },
    { title: 'Personal', img: 'https://images.unsplash.com/photo-1519681393784-d120267933ba?w=500&q=80' },
    { title: 'Goals', img: 'https://images.unsplash.com/photo-1434030216411-0b793f4b4173?w=500&q=80' }
  ];

  return (
    <div className="row mb-4">
      {cards.map((item, idx) => (
        <div className="col-md-3 col-6 mb-3" key={idx}>
          <div className="nav-card" style={{ backgroundImage: `url(${item.img})` }}>
            <h3>{item.title}</h3>
          </div>
        </div>
      ))}
    </div>
  );
};

// 2. Music Widget (Spotify Embed Asli)
export const MusicWidget = () => (
  <div className="widget-box p-0 overflow-hidden mb-4" style={{ height: '160px' }}>
    <iframe 
      style={{borderRadius: '12px'}} 
      src="https://open.spotify.com/embed/playlist/37i9dQZF1DWWQRwui0ExPn?utm_source=generator&theme=0" 
      width="100%" 
      height="100%" 
      frameBorder="0" 
      allowFullScreen="" 
      allow="autoplay; clipboard-write; encrypted-media; picture-in-picture" 
      loading="lazy"
      title="Spotify"
    ></iframe>
  </div>
);

// 3. Calendar Real (Otomatis Tanggal Hari Ini)
export const CalendarWidget = () => {
  const today = new Date();
  const currentDay = today.getDate();
  const daysInMonth = new Date(today.getFullYear(), today.getMonth() + 1, 0).getDate();
  const monthName = today.toLocaleString('default', { month: 'long', year: 'numeric' });

  return (
    <div className="widget-box p-3 h-100">
      <h6 className="section-title">Calendar - {monthName}</h6>
      <div className="calendar-grid">
        {['S','M','T','W','T','F','S'].map(d => <div key={d} className="calendar-head">{d}</div>)}
        {[...Array(daysInMonth)].map((_, i) => {
          const dayNum = i + 1;
          const isToday = dayNum === currentDay;
          return (
            <div key={i} className={`calendar-day ${isToday ? 'calendar-today' : ''}`}>
              {dayNum}
            </div>
          );
        })}
      </div>
    </div>
  );
};

// 4. Widget Interaktif Pintar (Bisa Tambah & Simpan Data)
// Ini menggantikan InfoWidget statis. Data disimpan di LocalStorage.
export const SmartWidget = ({ title, storageKey, initialItems, color }) => {
  const [items, setItems] = useState(() => {
    // Coba ambil dari localStorage dulu
    const saved = localStorage.getItem(storageKey);
    return saved ? JSON.parse(saved) : initialItems.map(text => ({ text, done: false }));
  });

  const [newItem, setNewItem] = useState("");
  const [isAdding, setIsAdding] = useState(false);

  // Simpan ke localStorage setiap ada perubahan
  useEffect(() => {
    localStorage.setItem(storageKey, JSON.stringify(items));
  }, [items, storageKey]);

  const toggleItem = (idx) => {
    const newItems = [...items];
    newItems[idx].done = !newItems[idx].done;
    setItems(newItems);
  };

  const handleAdd = (e) => {
    if (e.key === 'Enter' && newItem.trim() !== "") {
      setItems([...items, { text: newItem, done: false }]);
      setNewItem("");
      setIsAdding(false);
    }
  };

  return (
    <div className="widget-box p-3 h-100 d-flex flex-column">
      <h6 className="section-title" style={{ borderColor: color }}>{title}</h6>
      
      <div style={{ flex: 1, overflowY: 'auto', maxHeight: '150px' }}>
        {items.map((it, idx) => (
          <div key={idx} className="check-item" onClick={() => toggleItem(idx)}>
            <input 
              type="checkbox" 
              checked={it.done} 
              readOnly 
              style={{ accentColor: color }}
            />
            <span className={it.done ? "checked-text" : ""}>{it.text}</span>
          </div>
        ))}
      </div>

      {isAdding ? (
        <input 
          autoFocus
          type="text" 
          className="form-control form-control-sm mt-2" 
          placeholder="Type & Enter..."
          value={newItem}
          onChange={(e) => setNewItem(e.target.value)}
          onKeyDown={handleAdd}
          onBlur={() => setIsAdding(false)}
        />
      ) : (
        <button className="btn-add-small mt-2" onClick={() => setIsAdding(true)}>
          + Add Item
        </button>
      )}
    </div>
  );
};