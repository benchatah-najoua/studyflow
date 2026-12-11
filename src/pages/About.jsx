import React from 'react';
import { Link } from 'react-router-dom';
import Icon from '../components/Icon';
import '../styles/about.css';

const FEATURES = [
  { icon: 'book', title: 'Matières', text: 'Créez, modifiez et supprimez vos matières avec une couleur et un(e) enseignant(e).' },
  { icon: 'tasks', title: 'Tâches', text: 'Gérez vos devoirs avec priorité, statut et échéance. Les retards sont signalés.' },
  { icon: 'note', title: 'Notes', text: 'Prenez des notes, classez-les par matière et retrouvez-les grâce à la recherche.' },
  { icon: 'trend', title: 'Tableau de bord', text: 'Visualisez votre progression et vos statistiques en un coup d\'œil.' },
];

const STEPS = [
  ['Créez votre compte', "Inscrivez-vous avec votre nom, votre email et un mot de passe, puis connectez-vous."],
  ['Ajoutez vos matières', "Dans « Matières », ajoutez vos cours (nom, description, enseignant, couleur)."],
  ['Planifiez vos tâches', "Dans « Tâches », saisissez vos devoirs avec une échéance et une priorité. Cochez-les une fois terminés."],
  ['Rédigez vos notes', "Dans « Notes », écrivez vos résumés et rattachez-les à une matière."],
  ['Suivez votre progression', "Le Dashboard résume vos statistiques, vos tâches et notes récentes."],
  ['Déconnectez-vous', "Utilisez « Déconnexion » dans le menu. Vos données restent enregistrées dans votre navigateur."],
];

const TECH = ['HTML5', 'CSS3', 'JavaScript', 'React.js', 'React Router DOM', 'Redux Toolkit', 'React Redux', 'LocalStorage'];

export default function About() {
  return (
    <div className="about">
      <section className="about-hero">
        <h2>StudyFlow</h2>
        <p className="slogan">Organisez vos études, gérez vos tâches et gardez vos notes au même endroit.</p>
        <p>
          StudyFlow est une application web de productivité pour étudiants. Elle réunit matières, tâches et notes
          dans un espace simple et agréable, pour vous aider à rester organisée tout au long de l'année.
        </p>
      </section>

      <section className="card">
        <h3>Pourquoi StudyFlow ?</h3>
        <p>
          Entre les cours, les devoirs et les examens, il est facile de se disperser. StudyFlow a été créée dans le cadre
          du module M204 « Développer en FrontEnd » (OFPPT) pour montrer comment React, le routage et Redux Toolkit
          permettent de construire une application complète, structurée et fonctionnelle.
        </p>
      </section>

      <h3 className="section-title">Fonctionnalités principales</h3>
      <div className="feature-grid">
        {FEATURES.map((f) => (
          <div key={f.title} className="feature">
            <span className="feature-icon"><Icon name={f.icon} size={22} /></span>
            <h4>{f.title}</h4>
            <p>{f.text}</p>
          </div>
        ))}
      </div>

      <section className="card">
        <h3>Manuel d'utilisation</h3>
        <ol className="steps">
          {STEPS.map(([title, text], i) => (
            <li key={title}>
              <span className="step-num">{i + 1}</span>
              <div><strong>{title}</strong><p>{text}</p></div>
            </li>
          ))}
        </ol>
        <p className="tip">
          Astuce : les boutons d'actions rapides du <Link to="/dashboard">Dashboard</Link> ouvrent directement les formulaires d'ajout.
        </p>
      </section>

      <section className="card">
        <h3>Technologies utilisées</h3>
        <div className="tech-list">{TECH.map((t) => <span key={t} className="tech">{t}</span>)}</div>
        <p className="note-small">
          Les données sont enregistrées localement dans votre navigateur (LocalStorage). L'authentification est une
          simulation à but pédagogique et ne remplace pas un système sécurisé côté serveur.
        </p>
      </section>
    </div>
  );
}
