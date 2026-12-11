
import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';

import AuthLayout from '../components/AuthLayout';
import Icon from '../components/Icon';

import { registerUserWithPrepare } from '../features/auth/authSlice';
import { isEmail } from '../utils/helpers';

import '../styles/auth.css';

export default function Register() {

  const dispatch = useDispatch();
  const navigate = useNavigate();

  const users = useSelector(state => state.auth.users);

  // Variables
  const [form, setForm] = useState({
    name: '',
    email: '',
    password: '',
    confirm: ''
  });

  const [show, setShow] = useState(false);
  const [errors, setErrors] = useState({});

  // Modifier les champs
  const handleChange = (e) => {

    setForm({
      ...form,
      [e.target.name]: e.target.value
    });

  };

  // Vérifier les informations
  const handleSubmit = (e) => {

    e.preventDefault();

    const errs = {};

    // Vérifier le nom
    if (form.name.trim().length < 2) {

      errs.name = 'Le nom complet doit contenir au moins 2 caractères.';

    }

    // Vérifier l'email
    const email = form.email.trim().toLowerCase();

    if (email === '') {

      errs.email = "L'email est obligatoire.";

    }
    else if (!isEmail(email)) {

      errs.email = "Format d'email invalide.";

    }
    else if (users.some(user => user.email === email)) {

      errs.email = 'Un compte existe déjà avec cet email.';

    }

    // Vérifier le mot de passe
    if (form.password.length < 6) {

      errs.password = 'Le mot de passe doit contenir au moins 6 caractères.';

    }

    // Vérifier la confirmation
    if (form.confirm !== form.password) {

      errs.confirm = 'Les mots de passe ne correspondent pas.';

    }

    setErrors(errs);

    // Créer le compte
    if (Object.keys(errs).length === 0) {

      dispatch(registerUserWithPrepare({
        name: form.name,
        email: email,
        password: form.password
      }));

      navigate('/login', {
        replace: true,
        state: {
          message: 'Compte créé avec succès ! Vous pouvez vous connecter.'
        }
      });

    }

  };

  // Afficher un champ
  const field = (name, label, icon, type, placeholder) => {

    return (

      <div className="field">

        <label htmlFor={name}>
          {label}
        </label>

        <div className={`input-wrap ${errors[name] ? 'has-error' : ''}`}>

          <Icon name={icon} size={18} />

          <input
            id={name}
            name={name}
            type={type}
            placeholder={placeholder}
            value={form[name]}
            onChange={handleChange}
          />

          {(name === 'password' || name === 'confirm') && (

            <button
              type="button"
              className="toggle-eye"
              onClick={() => setShow(!show)}
              aria-label="Afficher ou masquer le mot de passe"
            >
              <Icon name={show ? 'eyeOff' : 'eye'} size={18} />
            </button>

          )}

        </div>

        {errors[name] && (

          <small className="field-error">
            {errors[name]}
          </small>

        )}

      </div>

    );

  };

  return (

    <AuthLayout

      title="Créer un compte"

      subtitle="Rejoignez StudyFlow et organisez vos études en toute sérénité."

      footer={
        <>
          Déjà inscrite ?
          <Link to="/login">Se connecter</Link>
        </>
      }

    >

      <form onSubmit={handleSubmit} noValidate>

        {/* Nom */}
        {field(
          'name',
          'Nom complet',
          'user',
          'text',
          'Prénom Nom'
        )}

        {/* Email */}
        {field(
          'email',
          'Email',
          'mail',
          'email',
          'vous@exemple.com'
        )}

        {/* Mot de passe */}
        {field(
          'password',
          'Mot de passe',
          'lock',
          show ? 'text' : 'password',
          '6 caractères minimum'
        )}

        {/* Confirmation */}
        {field(
          'confirm',
          'Confirmer le mot de passe',
          'lock',
          show ? 'text' : 'password',
          'Répétez le mot de passe'
        )}

        <button
          type="submit"
          className="btn btn-primary btn-block"
        >
          Créer mon compte
        </button>

      </form>

    </AuthLayout>

  );

}
