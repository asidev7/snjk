import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import App from './App';
import { ContenuProvider, recupererContenu } from './data/contenu';
import './index.css';

const racine = ReactDOM.createRoot(document.getElementById('root'));

// On attend le contenu publié depuis /admin (réponse en cache CDN, très rapide),
// mais jamais plus de 1,5 s : au-delà, on affiche les valeurs par défaut puis on
// met à jour dès que la réponse arrive.
const requete = recupererContenu();
const delai = new Promise((resoudre) => setTimeout(() => resoudre(undefined), 1500));

Promise.race([requete, delai]).then((contenu) => {
  racine.render(
    <React.StrictMode>
      <ContenuProvider initial={contenu ?? null} enAttente={contenu === undefined ? requete : null}>
        <BrowserRouter future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
          <App />
        </BrowserRouter>
      </ContenuProvider>
    </React.StrictMode>,
  );
});
