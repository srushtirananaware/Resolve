import { useState } from 'react';
import { Link, Navigate, useNavigate } from 'react-router-dom';
import { ShieldCheck } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export default function Login() {
  const { user, login } = useAuth(); const navigate = useNavigate();
  const [form, setForm] = useState({ email: '', password: '' }); const [error, setError] = useState(''); const [busy, setBusy] = useState(false);
  if (user) return <Navigate to="/dashboard" replace/>;
  const submit = async e => { e.preventDefault(); setError(''); setBusy(true); try { await login(form); navigate('/dashboard'); } catch (err) { setError(err.message || 'Unable to sign in'); } finally { setBusy(false); } };
  return <div className="auth-page"><div className="auth-decoration"><div className="auth-orb orb-one"/><div className="auth-orb orb-two"/><div className="auth-brand"><div className="brand-mark"><ShieldCheck size={22}/></div><span>resolve<span className="brand-dot">.</span></span></div><div className="auth-copy"><span className="eyebrow light">SUPPORT, SIMPLIFIED</span><h1>Make every issue<br/>a little easier.</h1><p>A calmer way to manage support requests, bring teams together and get work moving.</p></div><div className="auth-footer">A better support experience starts here.</div></div><div className="auth-form-area"><form className="auth-form" onSubmit={submit}><span className="eyebrow">WELCOME BACK</span><h2>Sign in to Resolve</h2><p className="muted">Enter your details to access your workspace.</p>{error && <div className="alert error">{error}</div>}<label>Email address<input type="email" required autoComplete="email" placeholder="you@company.com" value={form.email} onChange={e=>setForm({...form,email:e.target.value})}/></label><label>Password<input type="password" required autoComplete="current-password" placeholder="Enter your password" value={form.password} onChange={e=>setForm({...form,password:e.target.value})}/></label><button className="btn btn-primary btn-full" disabled={busy}>{busy ? 'Signing in...' : 'Sign in'}</button><p className="auth-switch">New to Resolve? <Link to="/register">Create an account</Link></p></form></div></div>;
}