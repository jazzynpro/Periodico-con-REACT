import { useState, useEffect } from 'react';
import './App.css';
import Header from './components/Header';
import ListaNoticias from './components/ListaNoticias';

const noticiasLocales = [
  {
    id: "m1",
    userId: 1,
    title: "¡Histórico! Arranca el Mundial de Fútbol",
    body: "Las mejores selecciones del planeta se dan cita en el torneo más importante del mundo.",
    seccion: "Mundial"
  },
  {
    id: "t1",
    userId: 1,
    title: "La Inteligencia Artificial revoluciona los dispositivos del hogar",
    body: "Nuevos procesadores cuánticos permitirán que tu casa anticipe tus necesidades diarias.",
    seccion: "Tecnología"
  },
  {
    id: "c1",
    userId: 2,
    title: "Tendencias de arquitectura sostenible para tu casa en este año",
    body: "Espacios abiertos, jardines verticales hidropónicos y el uso masivo de paneles solares.",
    seccion: "Casa"
  },
  {
    id: "a1",
    userId: 2,
    title: "Autos eléctricos rompen récord de autonomía en pruebas de carretera",
    body: "Los nuevos modelos de motores eléctricos de estado sólido alcanzan los 1200 km de autonomía con una sola carga.",
    seccion: "Autos"
  }
];

function App() {
  const [noticiasApi, setNoticiasApi] = useState([]);
  const [seccionActual, setSeccionActual] = useState('Inicio');

  useEffect(() => {
    fetch('https://jsonplaceholder.typicode.com/posts')
      .then(response => response.json())
      .then(data => setNoticiasApi(data.slice(0, 12)))
      .catch(error => console.error('Error fetching:', error));
  }, []);

  let noticiasFiltradas = [];

  if (seccionActual === 'Inicio') {
    noticiasFiltradas = [...noticiasLocales, ...noticiasApi];
  } else {
    noticiasFiltradas = noticiasLocales.filter(n => n.seccion === seccionActual);
  }

  return (
    <div className="app-container">
      <Header seccionActual={seccionActual} setSeccionActual={setSeccionActual} />
      <main style={{ padding: '20px' }}>
        <h2 className="titulo-seccion">Seccion actual: {seccionActual}</h2>
        {noticiasFiltradas.length > 0 ? (
          <ListaNoticias noticias={noticiasFiltradas} />
        ) : (
          <p style={{ textAlign: 'center' }}>No hay noticias disponibles.</p>
        )}
      </main>
    </div>
  );
}

export default App;