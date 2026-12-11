
import React, { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';

import AuthLayout from '../components/AuthLayout';
import Icon from '../components/Icon';
import { loginUser } from '../features/auth/authSlice';
import { isEmail } from '../utils/helpers';

import '../styles/auth.css';

export default function Login() {

  const dispatch = useDispatch();
  const navigate = useNavigate();
  const location = useLocation();

  const users = useSelector(state => state.auth.users);

  // Variables
  const [form, setForm] = useState({
    email: '',
    password: ''
  });

  const [remember, setRemember] = useState(false);
  const [show, setShow] = useState(false);
  const [errors, setErrors] = useState({});

  const info = location.state?.message;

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

    // Vérifier email
    if (form.email.trim() === '') {
      errs.email = "L'email est obligatoire.";
    }
    else if (!isEmail(form.email.trim())) {
      errs.email = "Format d'email invalide.";
    }

    // Vérifier password
    if (form.password === '') {
      errs.password = 'Le mot de passe est obligatoire.';
    }

    // Vérifier les erreurs
    if (Object.keys(errs).length === 0) {

      const email = form.email.trim().toLowerCase();

      const user = users.find(u =>
        u.email === email && u.password === form.password
      );

      if (!user) {

        errs.general = 'Email ou mot de passe incorrect.';

      } else {

        // Connecter l'utilisateur
        dispatch(loginUser({
          user: user,
          remember: remember
        }));

        navigate('/dashboard', { replace: true });

        return;
      }

    }

    setErrors(errs);

  };

  return (

    <AuthLayout

      title="Bon retour 👋"

      subtitle="Connectez-vous pour retrouver votre espace d'étude."

      footer={
        <>
          Pas encore de compte ?
          <Link to="/register">Créer un compte</Link>
        </>
      }

    >

      {/* Message de succès */}
      {info && (
        <div className="alert alert-success">
          {info}
        </div>
      )}

      {/* Message d'erreur */}
      {errors.general && (
        <div className="alert alert-error">
          {errors.general}
        </div>
      )}

      <form onSubmit={handleSubmit} noValidate>

        {/* Email */}
        <div className="field">

          <label htmlFor="email">Email</label>

          <div className={`input-wrap ${errors.email ? 'has-error' : ''}`}>

            <Icon name="mail" size={18} />

            <input
              id="email"
              name="email"
              type="email"
              placeholder="vous@exemple.com"
              value={form.email}
              onChange={handleChange}
              autoComplete="email"
            />

          </div>

          {errors.email && (
            <small className="field-error">
              {errors.email}
            </small>
          )}

        </div>

        {/* Password */}
        <div className="field">

          <label htmlFor="password">
            Mot de passe
          </label>

          <div className={`input-wrap ${errors.password ? 'has-error' : ''}`}>

            <Icon name="lock" size={18} />

            <input
              id="password"
              name="password"
              type={show ? 'text' : 'password'}
              placeholder="••••••••"
              value={form.password}
              onChange={handleChange}
              autoComplete="current-password"
            />

            <button
              type="button"
              className="toggle-eye"
              onClick={() => setShow(!show)}
              aria-label="Afficher ou masquer le mot de passe"
            >
              <Icon name={show ? 'eyeOff' : 'eye'} size={18} />
            </button>

          </div>

          {errors.password && (
            <small className="field-error">
              {errors.password}
            </small>
          )}

        </div>

        {/* Remember me */}
        <div className="row-between">

          <label className="checkbox">

            <input
              type="checkbox"
              checked={remember}
              onChange={(e) => setRemember(e.target.checked)}
            />

            Se souvenir de moi

          </label>

          <Link to="/forgot-password" className="link-small">
            Mot de passe oublié ?
          </Link>

        </div>

        {/* Login button */}
        <button
          type="submit"
          className="btn btn-primary btn-block"
        >
          Se connecter
        </button>

      </form>

    </AuthLayout>

  );

}
