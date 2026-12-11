
import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';

import AuthLayout from '../components/AuthLayout';
import Icon from '../components/Icon';
import { resetPassword } from '../features/auth/authSlice';
import { isEmail } from '../utils/helpers';

import '../styles/auth.css';

export default function ForgotPassword() {

  const dispatch = useDispatch();

  const users = useSelector(state => state.auth.users);

  // Variables
  const [step, setStep] = useState(1);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirm, setConfirm] = useState('');
  const [error, setError] = useState('');
  const [done, setDone] = useState(false);

  // Vérifier l'email
  const checkEmail = (e) => {

    e.preventDefault();

    const userEmail = email.trim().toLowerCase();

    if (!isEmail(userEmail)) {
      setError('Veuillez saisir un email valide.');
      return;
    }

    const user = users.find(u => u.email === userEmail);

    if (!user) {
      setError("Aucun compte n'est associé à cet email.");
      return;
    }

    setError('');
    setEmail(userEmail);
    setStep(2);

  };

  // Modifier le mot de passe
  const submitReset = (e) => {

    e.preventDefault();

    if (password.length < 6) {
      setError('Le mot de passe doit contenir au moins 6 caractères.');
      return;
    }

    if (password !== confirm) {
      setError('Les mots de passe ne correspondent pas.');
      return;
    }

    dispatch(resetPassword({
      email: email,
      password: password
    }));

    setError('');
    setDone(true);

  };

  return (

    <AuthLayout

      title="Mot de passe oublié"

      subtitle={
        step === 1
          ? 'Saisissez votre email pour vérifier votre compte.'
          : 'Choisissez un nouveau mot de passe.'
      }

      footer={
        <Link to="/login">
          ← Retour à la connexion
        </Link>
      }

    >

      {/* Message de succès */}
      {done ? (

        <div className="alert alert-success">

          Mot de passe modifié avec succès !

          <Link to="/login"> Se connecter</Link>

        </div>

      ) : (

        <>

          {/* Message d'erreur */}
          {error && (
            <div className="alert alert-error">
              {error}
            </div>
          )}

          {/* Étape 1 : Vérifier l'email */}
          {step === 1 ? (

            <form onSubmit={checkEmail} noValidate>

              <div className="field">

                <label htmlFor="fp-email">
                  Email
                </label>

                <div className="input-wrap">

                  <Icon name="mail" size={18} />

                  <input
                    id="fp-email"
                    type="email"
                    placeholder="vous@exemple.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                  />

                </div>

              </div>

              <button
                type="submit"
                className="btn btn-primary btn-block"
              >
                Vérifier mon email
              </button>

            </form>

          ) : (

            /* Étape 2 : Nouveau mot de passe */
            <form onSubmit={submitReset} noValidate>

              <div className="alert alert-success">
                Compte trouvé : {email}
              </div>

              <div className="field">

                <label htmlFor="fp-pass">
                  Nouveau mot de passe
                </label>

                <div className="input-wrap">

                  <Icon name="lock" size={18} />

                  <input
                    id="fp-pass"
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="6 caractères minimum"
                  />

                </div>

              </div>

              <div className="field">

                <label htmlFor="fp-confirm">
                  Confirmer le mot de passe
                </label>

                <div className="input-wrap">

                  <Icon name="lock" size={18} />

                  <input
                    id="fp-confirm"
                    type="password"
                    value={confirm}
                    onChange={(e) => setConfirm(e.target.value)}
                    placeholder="Répétez le mot de passe"
                  />

                </div>

              </div>

              <button
                type="submit"
                className="btn btn-primary btn-block"
              >
                Réinitialiser
              </button>

            </form>

          )}

        </>

      )}

    </AuthLayout>

  );
}