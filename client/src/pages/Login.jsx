import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import { Button, Input } from '../components/common/UI';
import './Auth.css';

const Login = () => {
  const { login } = useAuth();
  const { showToast } = useToast();
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: 'admin@csc.cloud', password: 'password123' });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  const validate = () => {
    const e = {};
    if (!form.email) e.email = 'Email is required';
    if (!form.password) e.password = 'Password is required';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;
    setLoading(true);
    try {
      await login(form.email, form.password);
      showToast('Welcome back!', 'Redirecting to your dashboard…', '👋');
      navigate('/dashboard');
    } catch (err) {
      setErrors({ server: err.response?.data?.message || 'Login failed. Check credentials.' });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-bg" />
      <div className="auth-box fade-up">
        <Link to="/" className="auth-logo">CSC<span>.</span>cloud</Link>
        <p className="auth-tagline">Cloud Service Corporation</p>

        <div className="auth-tabs">
          <Link to="/login"    className="auth-tab auth-tab-active">Sign In</Link>
          <Link to="/register" className="auth-tab">Create Account</Link>
        </div>

        {errors.server && <div className="auth-error">{errors.server}</div>}

        <form onSubmit={handleSubmit}>
          <Input label="Email Address" type="email" placeholder="you@company.com"
            value={form.email} onChange={e => setForm(f => ({ ...f, email: e.target.value }))} error={errors.email} />
          <Input label="Password" type="password" placeholder="••••••••"
            value={form.password} onChange={e => setForm(f => ({ ...f, password: e.target.value }))} error={errors.password} />
          <div className="auth-row">
            <label className="auth-check"><input type="checkbox" defaultChecked /> Remember me</label>
            <span className="auth-link">Forgot password?</span>
          </div>
          <Button type="submit" size="lg" disabled={loading} style={{ width: '100%', marginTop: 4 }}>
            {loading ? 'Signing in…' : 'Sign In to Dashboard'}
          </Button>
        </form>

        <div className="auth-hint">
          Demo: <b>admin@csc.cloud</b> / <b>password123</b>
        </div>

        <div className="auth-divider">or</div>
        <Link to="/">
          <Button variant="ghost" style={{ width: '100%' }}>← Back to Homepage</Button>
        </Link>
      </div>
    </div>
  );
};

export default Login;
