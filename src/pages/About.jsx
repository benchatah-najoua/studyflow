import React from 'react';
import { Link } from 'react-router-dom';
import Icon from '../components/Icon';
import '../styles/about.css';

const FEATURES = [
  { icon: 'book', title: 'Matières', text: 'Créez, modifiez et supprimez vos matières avec une couleur et un enseignant.' },
  { icon: 'tasks', title: 'Tâches', text: 'Gérez vos devoirs avec priorité, statut et échéance.' },
  { icon: 'note', title: 'Notes', text: 'Prenez des notes et classez-les par matière.' },
  { icon: 'trend', title: 'Tableau de bord', text: 'Visualisez votre progression et vos statistiques.' }
];

const STEPS = [
  'Créez votre compte avec votre nom, email et mot de passe.',
  'Ajoutez vos matières avec leur nom, description et enseignant.',
  'Ajoutez vos tâches avec une date et une priorité.',
  'Rédigez vos notes et classez-les par matière.',
  'Consultez votre Dashboard pour suivre votre progression.',
  'Déconnectez-vous depuis le menu. Vos données restent enregistrées.'
];

const TECH = [
  'HTML5', 'CSS3', 'JavaScript', 'React.js',
  'React Router DOM', 'Redux Toolkit', 'React Redux', 'LocalStorage'
];

function About() {
  return (
    <div className="about">

      <section className="about-hero">
        <h2>StudyFlow</h2>

        <p className="slogan">
          Organisez vos études, gérez vos tâches et gardez vos notes au même endroit.
        </p>

        <p>
          StudyFlow est une application web pour étudiants.
          Elle permet de gérer les matières, les tâches et les notes
          dans un seul espace.
        </p>
      </section>

      <section className="card">
        <h3>Pourquoi StudyFlow ?</h3>

        <p>
          StudyFlow a été créée dans le cadre du module M204
          « Développer en FrontEnd » (OFPPT).
          Elle utilise React, React Router et Redux Toolkit
          pour faciliter l'organisation des études.
        </p>
      </section>

      <h3 className="section-title">Fonctionnalités principales</h3>

      <div className="feature-grid">
        {FEATURES.map((f) => (
          <div className="feature" key={f.title}>

            <span className="feature-icon">
              <Icon name={f.icon} size={22} />
            </span>

            <h4>{f.title}</h4>
            <p>{f.text}</p>

          </div>
        ))}
      </div>

      <section className="card">
        <h3>Manuel d'utilisation</h3>

        <ol className="steps">
          {STEPS.map((step, index) => (
            <li key={index}>
              <span className="step-num">{index + 1}</span>
              <div>
                <p>{step}</p>
              </div>
            </li>
          ))}
        </ol>

        <p className="tip">
          Astuce : les boutons du{' '}
          <Link to="/dashboard">Dashboard</Link>
          {' '}permettent d'ajouter rapidement des éléments.
        </p>
      </section>

      <section className="card">
        <h3>Technologies utilisées</h3>

        <div className="tech-list">
          {TECH.map((tech) => (
            <span className="tech" key={tech}>
              {tech}
            </span>
          ))}
        </div>

        <p className="note-small">
          Les données sont enregistrées dans le navigateur
          grâce à LocalStorage. L'authentification est une
          simulation pédagogique.
        </p>
      </section>

    </div>
  );
}

export default About;