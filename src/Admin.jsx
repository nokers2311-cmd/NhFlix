
import React, { useState, useEffect } from 'react';
import { supabase } from './supabase';

const ADMIN_ID = 'cface9f5-8d7e-4ee3-940b-c14aca3e722a';

const emptyMovie = {
  title: '',
  year: '',
  age: '',
  duration: '',
  genre: '',
  type: 'Film',
  rating: '',
  image: '',
  backdrop: '',
  description: '',
  videoUrl: ''
};

export default function Admin() {
  const [session, setSession] = useState(null);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [movie, setMovie] = useState(emptyMovie);
  const [message, setMessage] = useState('');
  const [movies, setMovies] = useState([]);
  const [editing, setEditing] = useState(null);

  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => {
      setSession(data.session);
    });

    const { data: { subscription } } =
      supabase.auth.onAuthStateChange((event, session) => {
        setSession(session);
      });

    return () => subscription.unsubscribe();
  }, []);

  async function loadMovies() {
    const { data, error } = await supabase
      .from('movies')
      .select('*')
      .order('id', { ascending: false });

    if (error) setMessage(error.message);
    else setMovies(data || []);
  }

  useEffect(() => {
    if (session?.user.id === ADMIN_ID) loadMovies();
  }, [session]);

  async function login(e) {
    e.preventDefault();
    const { error } = await supabase.auth.signInWithPassword({
      email,
      password
    });
    setMessage(error ? error.message : '');
    if (!error) setPassword('');
  }

  async function saveMovie(e) {
    e.preventDefault();

    const { error } = editing !== null
      ? await supabase.from('movies').update(movie).eq('id', editing)
      : await supabase.from('movies').insert([movie]);

    if (error) {
      setMessage(error.message);
    } else {
      setMessage('Film enregistré !');
      setMovie(emptyMovie);
      setEditing(null);
      loadMovies();
    }
  }

  async function deleteMovie(id) {
    if (!window.confirm('Supprimer ce film ?')) return;

    const { error } = await supabase
      .from('movies')
      .delete()
      .eq('id', id);

    if (error) setMessage(error.message);
    else loadMovies();
  }

  const inputStyle = {
    width: '100%',
    padding: '12px',
    marginBottom: '12px',
    background: '#222',
    color: 'white',
    border: '1px solid #444',
    borderRadius: '6px',
    boxSizing: 'border-box'
  };

  const buttonStyle = {
    background: '#e50914',
    color: 'white',
    padding: '12px 20px',
    border: 'none',
    borderRadius: '6px',
    cursor: 'pointer',
    margin: '5px'
  };

  return (
    <div style={{
      minHeight: '100vh',
      background: '#101010',
      color: 'white',
      padding: '30px'
    }}>
      <div style={{maxWidth: '800px', margin: 'auto'}}>
        <h1 style={{color: '#e50914'}}>NHFlix Admin</h1>
        <a href="/" style={{color: 'white'}}>Retour au site</a>

        {!session ? (
          <form onSubmit={login}>
            <h2>Connexion administrateur</h2>
            <input
              style={inputStyle}
              type="email"
              placeholder="Adresse mail"
              value={email}
              onChange={e => setEmail(e.target.value)}
              required
            />
            <input
              style={inputStyle}
              type="password"
              placeholder="Mot de passe"
              value={password}
              onChange={e => setPassword(e.target.value)}
              required
            />
            <button style={buttonStyle}>Connexion</button>
          </form>
        ) : session.user.id !== ADMIN_ID ? (
          <>
            <h2>Accès refusé</h2>
            <button style={buttonStyle}
              onClick={() => supabase.auth.signOut()}>
              Déconnexion
            </button>
          </>
        ) : (
          <>
            <button style={buttonStyle}
              onClick={() => supabase.auth.signOut()}>
              Déconnexion
            </button>

            <h2>{editing !== null ? 'Modifier un film' : 'Ajouter un film'}</h2>

            <form onSubmit={saveMovie}>
              {Object.entries({
                title: 'Titre du film',
                year: 'Année',
                age: 'Âge minimum',
                duration: 'Durée',
                genre: 'Genre',
                type: 'Type (Film, Série, Animé)',
                rating: 'Note',
                image: "URL de l'affiche",
                backdrop: 'URL du fond',
                description: 'Description',
                videoUrl: 'URL de la vidéo autorisée'
              }).map(([key, label]) => (
                <div key={key}>
                  <label>{label}</label>
                  <input
                    style={inputStyle}
                    value={movie[key] || ''}
                    required={key === 'title'}
                    onChange={e => setMovie({
                      ...movie,
                      [key]: e.target.value
                    })}
                  />
                </div>
              ))}

              <button style={buttonStyle}>
                Enregistrer le film
              </button>
            </form>

            <h2>Catalogue ({movies.length})</h2>

            {movies.map(m => (
              <div key={m.id} style={{
                background: '#222',
                padding: '15px',
                marginBottom: '10px',
                borderRadius: '8px'
              }}>
                <strong>{m.title}</strong>
                <div>
                  <button style={buttonStyle}
                    onClick={() => {
                      setEditing(m.id);
                      setMovie(Object.fromEntries(
                        Object.keys(emptyMovie).map(
                          key => [key, m[key] || '']
                        )
                      ));
                      window.scrollTo(0, 0);
                    }}>
                    Modifier
                  </button>
                  <button style={buttonStyle}
                    onClick={() => deleteMovie(m.id)}>
                    Supprimer
                  </button>
                </div>
              </div>
            ))}
          </>
        )}

        <p>{message}</p>
      </div>
    </div>
  );
}
