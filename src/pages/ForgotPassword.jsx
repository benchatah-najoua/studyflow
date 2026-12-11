import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import AuthLayout from '../components/AuthLayout';
import Icon from '../components/Icon';
import { resetPassword } from '../features/auth/authSlice';
import { isEmail } from '../utils/helpers';
import '../styles/auth.css';

// Simulation locale : aucun email n'est réellement envoyé
export default function ForgotPassword() {
  const dispatch = useDispatch();
  const users = useSelector((s) => s.auth.users);

  const [step, setStep] = useState(1);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirm, setConfirm] = useState('');
  const [error, setError] = useState('');
  const [done, setDone] = useState(false);

  const checkEmail = (e) => {
    e.preventDefault();
    if (!isEmail(email.trim())) return setError("Veuillez saisir un email valide.");
    if (!users.some((u) => u.email === email.trim().toLowerCase()))
      return setError("Aucun compte n'est associé à cet email.");
    setError('');
    setStep(2);
  };

  const submitReset = (e) => {
    e.preventDefault();
    if (password.length < 6) return setError('Le mot de passe doit contenir au moins 6 caractères.');
    if (password !== confirm) return setError('Les mots de passe ne correspondent pas.');
    dispatch(resetPassword({ email, password }));
    setError('');
    setDone(true);
  };

  return (
    <AuthLayout
      title="Mot de passe oublié"
      subtitle={step === 1 ? 'Saisissez votre email pour vérifier votre compte.' : 'Choisissez un nouveau mot de passe.'}
      footer={<><Link to="/login">← Retour à la connexion</Link></>}
    >
      {done ? (
        <div className="alert alert-success">
          Mot de passe modifié avec succès ! <Link to="/login">Se connecter</Link>
        </div>
      ) : (
        <>
          {error && <div className="alert alert-error">{error}</div>}
          {step === 1 ? (
            <form onSubmit={checkEmail} noValidate>
              <div className="field">
                <label htmlFor="fp-email">Email</label>
                <div className="input-wrap">
                  <Icon name="mail" size={18} />
                  <input id="fp-email" type="email" placeholder="vous@exemple.com" value={email} onChange={(e) => setEmail(e.target.value)} />
                </div>
              </div>
              <button type="submit" className="btn btn-primary btn-block">Vérifier mon email</button>
            </form>
          ) : (
            <form onSubmit={submitReset} noValidate>
              <div className="alert alert-success">Compte trouvé : {email}</div>
              <div className="field">
                <label htmlFor="fp-pass">Nouveau mot de passe</label>
                <div className="input-wrap">
                  <Icon name="lock" size={18} />
                  <input id="fp-pass" type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="6 caractères minimum" />
                </div>
              </div>
              <div className="field">
                <label htmlFor="fp-confirm">Confirmer le mot de passe</label>
                <div className="input-wrap">
                  <Icon name="lock" size={18} />
                  <input id="fp-confirm" type="password" value={confirm} onChange={(e) => setConfirm(e.target.value)} placeholder="Répétez le mot de passe" />
                </div>
              </div>
              <button type="submit" className="btn btn-primary btn-block">Réinitialiser</button>
            </form>
          )}
        </>
      )}
    </AuthLayout>
  );
}
