import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import { Button, Input, Select } from '../components/common/UI';
import './Auth.css';

const Register = () => {
  const { register } = useAuth();
  const { showToast } = useToast();
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: '', email: '', password: '', company: '', plan: 'starter' });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  const upd = k => e => setForm(f => ({ ...f, [k]: e.target.value }));

  const validate = () => {
    const e = {};
    if (!form.name)     e.name     = 'Name is required';
    if (!form.email)    e.email    = 'Email is required';
    if (!form.password) e.password = 'Password is required';
    if (form.password && form.password.length < 6) e.password = 'Min 6 characters';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;
    setLoading(true);
    try {
      await register(form);
      showToast('Account created!', 'Welcome to CSC Cloud 🎉', '✅');
      navigate('/dashboard');
    } catch (err) {
      setErrors({ server: err.response?.data?.message || 'Registration failed. Try again.' });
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
          <Link to="/login"    className="auth-tab">Sign In</Link>
          <Link to="/register" className="auth-tab auth-tab-active">Create Account</Link>
        </div>

        {errors.server && <div className="auth-error">{errors.server}</div>}

        <form onSubmit={handleSubmit}>
          <div className="form-row-2">
            <Input label="Full Name"    value={form.name}    onChange={upd('name')}    placeholder="Ankush Varma" error={errors.name} />
            <Input label="Company"      value={form.company} onChange={upd('company')} placeholder="Acme Corp" />
          </div>
          <Input label="Work Email" type="email" value={form.email} onChange={upd('email')} placeholder="you@company.com" error={errors.email} />
          <Input label="Password"   type="password" value={form.password} onChange={upd('password')} placeholder="Min 6 characters" error={errors.password} />
          <Select label="Select Plan" value={form.plan} onChange={upd('plan')}>
            <option value="starter">Starter – Free</option>
            <option value="professional">Professional – ₹2,499/mo</option>
            <option value="enterprise">Enterprise – ₹9,999/mo</option>
          </Select>
          <Button type="submit" size="lg" disabled={loading} style={{ width: '100%' }}>
            {loading ? 'Creating Account…' : 'Create Account & Launch'}
          </Button>
        </form>

        <div className="auth-divider">or</div>
        <Link to="/">
          <Button variant="ghost" style={{ width: '100%' }}>← Back to Homepage</Button>
        </Link>
      </div>
    </div>
  );
};

export default Register;
