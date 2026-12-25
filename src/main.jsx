import Admin from './Admin.jsx';
import React, { useMemo, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { Search, Play, Plus, Check, ChevronDown, ChevronLeft, ChevronRight, Menu, X, Info, Film, Tv, Sparkles } from 'lucide-react';
import './styles.css';

const movies = [
  { id: 1, title: 'Dune : Deuxième partie', year: '2024', age: '12+', duration: '2h 46min', genre: 'Science-fiction', type: 'Film', rating: '8.8', image: 'https://image.tmdb.org/t/p/w500/1pdfLvkbY9ohJlCjQH2CZjjYVvJ.jpg', backdrop: 'https://image.tmdb.org/t/p/w1280/ xOMo8BRK7PfcJv9JC nx7s5hj0PX.jpg'.replaceAll(' ', ''), description: 'Paul Atréides rejoint Chani et les Fremen tout en préparant sa vengeance contre les conspirateurs qui ont détruit sa famille.' },
  { id: 2, title: 'Le Garçon et le Héron', year: '2023', age: '10+', duration: '2h 04min', genre: 'Animation', type: 'Animé', rating: '7.5', image: 'https://image.tmdb.org/t/p/w500/f4oZTcfGrVTXKTWg157AwikX1UBE.jpg', description: 'Un jeune garçon découvre un monde mystérieux où les frontières entre vie et mort semblent s’effacer.' },
  { id: 3, title: 'Oppenheimer', year: '2023', age: '12+', duration: '3h 00min', genre: 'Drame', type: 'Film', rating: '8.1', image: 'https://image.tmdb.org/t/p/w500/ptpr0kGAckfQkJeJIt8st5dglvd.jpg', description: 'Le parcours du physicien J. Robert Oppenheimer et sa participation au développement de la bombe atomique.' },
  { id: 4, title: 'Spider-Man : Across the Spider-Verse', year: '2023', age: '10+', duration: '2h 20min', genre: 'Animation', type: 'Animé', rating: '8.6', image: 'https://image.tmdb.org/t/p/w500/8Vt6mWEReuy4Of61Lnj5XjAI8.jpg', description: 'Miles Morales traverse le multivers et rencontre une équipe de Spider-héros chargée de le protéger.' },
  { id: 5, title: 'The Batman', year: '2022', age: '12+', duration: '2h 56min', genre: 'Action', type: 'Film', rating: '7.8', image: 'https://image.tmdb.org/t/p/w500/74xTEgt7R36Fpooo50r9T25onhq.jpg', description: 'À Gotham, Batman enquête sur une série de crimes qui dévoile la corruption de la ville.' },
  { id: 6, title: 'Lupin', year: '2023', age: '16+', duration: '3 saisons', genre: 'Policier', type: 'Série', rating: '7.5', image: 'https://image.tmdb.org/t/p/w500/sgxawbFB5Vi5OkNqeN5eW7uP2gq.jpg', description: 'Inspiré par les aventures d’Arsène Lupin, Assane Diop prépare sa revanche.' },
  { id: 7, title: 'Arcane', year: '2024', age: '16+', duration: '2 saisons', genre: 'Fantastique', type: 'Série', rating: '9.0', image: 'https://image.tmdb.org/t/p/w500/fqldf2t8ztc9aiwn3k6mlX3tvRT.jpg', description: 'Deux sœurs se retrouvent opposées dans le conflit entre Piltover et Zaun.' },
  { id: 8, title: 'Interstellar', year: '2014', age: '10+', duration: '2h 49min', genre: 'Science-fiction', type: 'Film', rating: '8.7', image: 'https://image.tmdb.org/t/p/w500/gEU2QniE6E77NI6lCU6Mxb5V0G.jpg', description: 'Une équipe d’explorateurs voyage au-delà de cette galaxie pour découvrir si l’humanité a un avenir parmi les étoiles.' },
  { id: 9, title: 'One Piece', year: '2023', age: '12+', duration: '2 saisons', genre: 'Aventure', type: 'Série', rating: '8.3', image: 'https://image.tmdb.org/t/p/w500/cMD9Ygz11zjJzAovURpO75Qg7rT.jpg', description: 'Monkey D. Luffy et son équipage partent à la recherche du légendaire trésor One Piece.' },
  
  { id: 10, title: 'John Wick : Chapitre 4', year: '2023', age: '16+', duration: '2h 49min', genre: 'Action', type: 'Film', rating: '7.7', image: 'https://image.tmdb.org/t/p/w500/vZloFAK7NmvMGKE7anj1QYl9vOe.jpg', description: 'John Wick découvre un moyen de vaincre la Grande Table, mais de nouveaux ennemis se dressent sur sa route.' },
  { id: 11, title: 'Big Buck Bunny', year: '2008', age: 'Tout public', duration: '10 min', genre: 'Animation', type: 'Film', rating: '—', image: 'https://peach.blender.org/wp-content/uploads/title_anouncement.jpg', description: 'Film de test du lecteur NHFlix. Blender Foundation, CC BY 3.0.', videoUrl: 'https://www.w3schools.com/html/mov_bbb.mp4' }
];


function App() {
  const [active, setActive] = useState('Tout');
  const [query, setQuery] = useState('');
  const [selected, setSelected] = useState(null);
  const [saved, setSaved] = useState(() => { try { return JSON.parse(localStorage.getItem('nhflix:saved') || '[]'); } catch { return []; } });
  const [mobileMenu, setMobileMenu] = useState(false);
  const [notice, setNotice] = useState('');
  const filtered = useMemo(() => movies.filter(m => (active === 'Tout' || active === 'Ma liste' ? true : active === 'Nouveautés' ? Number(m.year) >= 2023 : m.type === active) && (active !== 'Ma liste' || saved.includes(m.id)) && `${m.title} ${m.genre}`.toLowerCase().includes(query.toLowerCase())), [active, query, saved]);
  const toggleSaved = (id) => setSaved(current => { const next = current.includes(id) ? current.filter(x => x !== id) : [...current, id]; try { localStorage.setItem('nhflix:saved', JSON.stringify(next)); } catch {} return next; });
  const rows = active === 'Tout' && !query ? [{ title: 'Tendances du moment', items: movies.slice(0, 5) }, { title: 'Films à découvrir', items: movies.filter(m => m.type === 'Film') }, { title: 'Séries populaires', items: movies.filter(m => m.type === 'Série') }, { title: 'Univers animé', items: movies.filter(m => m.type === 'Animé') }] : [{ title: active === 'Ma liste' ? 'Ma liste' : query ? 'Résultats de recherche' : active, items: filtered }];
  return <div className="app">
    <header className="topbar">
      <a className="brand" href="#top" onClick={() => {setActive('Tout');setQuery('')}}><span className="brand-mark">N</span>h<span>Flix</span></a>
      <nav className={mobileMenu ? 'nav open' : 'nav'}>
        {['Tout','Films','Série','Animé','Nouveautés','Ma liste'].map(item => <button key={item} className={active === item ? 'nav-link active' : 'nav-link'} onClick={() => {setActive(item);setMobileMenu(false)}}>{item === 'Série' ? 'Séries' : item}</button>)}
      </nav>
      <div className="top-actions"><div className="search-box"><Search size={17}/><input aria-label="Rechercher" placeholder="Titres, genres..." value={query} onChange={e => setQuery(e.target.value)}/>{query && <button onClick={() => setQuery('')} aria-label="Effacer"><X size={15}/></button>}</div><button className="icon-btn menu-btn" onClick={() => setMobileMenu(!mobileMenu)} aria-label="Menu">{mobileMenu ? <X/> : <Menu/>}</button><div className="avatar">N</div></div>
    </header>
    <main id="top">
      {active === 'Tout' && !query && <section className="hero"><div className="hero-bg"/><div className="hero-content"><div className="eyebrow"><Sparkles size={14}/> À LA UNE <span className="dot"/> SÉLECTION NHFLIX</div><h1>DUNE <em>PARTIE DEUX</em></h1><p className="hero-meta"><span className="match">98% recommandé</span><span>2024</span><span className="age">12+</span><span>2h 46min</span><span>Science-fiction</span></p><p className="hero-description">Dans le désert d’Arrakis, Paul Atréides s’allie aux Fremen et se prépare à accomplir son destin. Le voyage ne fait que commencer.</p><div className="hero-buttons"><button className="primary-btn" onClick={() => setSelected(movies[0])}><Play size={18} fill="currentColor"/> Lecture</button><button className="secondary-btn" onClick={() => setSelected(movies[0])}><Info size={18}/> Plus d’infos</button></div></div><div className="hero-bottom"><span>01 <i>/ 04</i></span><div className="progress"><b/></div><div className="hero-arrows"><button aria-label="Précédent"><ChevronLeft/></button><button aria-label="Suivant"><ChevronRight/></button></div></div></section>}
      <section className="catalog">
        {rows.map((row, idx) => <MovieRow key={row.title} row={row} onSelect={setSelected} saved={saved} toggleSaved={toggleSaved} />)}
        {filtered.length === 0 && <div className="empty"><Film size={34}/><h2>Aucun résultat</h2><p>Essaie un autre titre ou une autre catégorie.</p></div>}
      </section>
    </main>
    <footer><div className="footer-brand">NhFlix</div><p>Une expérience cinéma, à votre façon.</p><small>© 2026 NhFlix · Démonstration d’interface — les contenus affichés sont des exemples.</small></footer>
    {selected && <div className="modal-backdrop" onClick={() => setSelected(null)}><section className="detail-modal" onClick={e => e.stopPropagation()}><button className="close-modal" onClick={() => setSelected(null)}><X/></button><div className="detail-art" style={{backgroundImage:`linear-gradient(0deg,#111 0%,transparent 80%),url(${selected.image})`}}/><div className="detail-content"><span className="eyebrow">NHFLIX ORIGINALS · {selected.type.toUpperCase()}</span><h2>{selected.title}</h2><div className="detail-meta"><b>{selected.rating}/10</b><span>{selected.year}</span><span className="age">{selected.age}</span><span>{selected.duration}</span><span>{selected.genre}</span></div><p>{selected.description}</p><div className="hero-buttons"><button className="primary-btn" onClick={() => { if (selected.videoUrl) { document.querySelector('.detail-modal video')?.play().catch(() => {}); } else { setNotice('Aucune vidéo disponible.'); } }}><Play size={17} fill="currentColor"/> Lecture</button><button className="round-action" onClick={() => toggleSaved(selected.id)}>{saved.includes(selected.id) ? <Check/> : <Plus/>}</button></div> {selected.videoUrl ? <video key={selected.id} src={selected.videoUrl} controls autoPlay playsInline style={{width:'100%',borderRadius:'12px',marginTop:'20px',background:'#000'}}/> : (notice && <small className="notice">{notice}</small>)}</div></section></div>}
  </div>;
}

function MovieRow({ row, onSelect, saved, toggleSaved }) {
  const [offset, setOffset] = useState(0);
  const items = row.items;
  return <section className="movie-row"><div className="row-heading"><h2>{row.title}</h2><div className="row-controls"><button onClick={() => setOffset(Math.max(0, offset - 1))} aria-label="Défiler à gauche"><ChevronLeft size={18}/></button><button onClick={() => setOffset(Math.min(Math.max(0, items.length - 3), offset + 1))} aria-label="Défiler à droite"><ChevronRight size={18}/></button></div></div><div className="poster-track">{items.slice(offset).map(m => <article className="poster-card" key={m.id}><button className="poster" onClick={() => onSelect(m)} style={{backgroundImage:`url(${m.image})`}} aria-label={`Voir ${m.title}`}><span className="poster-rating">★ {m.rating}</span><span className="poster-play"><Play fill="currentColor" size={19}/></span></button><div className="poster-info"><div><h3>{m.title}</h3><p>{m.year} <span>·</span> {m.genre}</p></div><button className="save-btn" onClick={() => toggleSaved(m.id)} aria-label="Ajouter à ma liste">{saved.includes(m.id) ? <Check size={17}/> : <Plus size={17}/>}</button></div></article>)}</div></section>;
}

createRoot(document.getElementById('root')).render(window.location.pathname === '/admin' ? <Admin /> : <App />);
