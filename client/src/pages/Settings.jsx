import React, { useState } from 'react';
import { Card, Button, Input, SectionHeader } from '../components/common/UI';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import api from '../utils/api';
import './Settings.css';

const Settings = () => {
  const { user, updateUser } = useAuth();
  const { showToast }        = useToast();

  const [profile, setProfile] = useState({
    name:    user?.name    || '',
    email:   user?.email   || '',
    company: user?.company || '',
    phone:   user?.phone   || '',
  });
  const [passwords, setPwd] = useState({ current:'', newPass:'', confirm:'' });
  const [notifs, setNotifs] = useState(user?.notifications || { billing:true, sms:true, backup:true, digest:false });
  const [twoFa, setTwoFa]   = useState(user?.twoFactor || false);
  const [saving, setSaving] = useState({ profile:false, pwd:false, notifs:false });

  const upd  = (s, k) => e => { if (s === 'profile') setProfile(p => ({...p,[k]:e.target.value})); else setPwd(p=>({...p,[k]:e.target.value})); };
  const save = key => v => setSaving(s => ({...s,[key]:v}));

  const saveProfile = async () => {
    save('profile')(true);
    try {
      await updateUser(profile);
      showToast('Profile Saved','Your information has been updated.','✅');
    } catch (err) { showToast('Error', err.response?.data?.message || 'Save failed','❌'); }
    finally { save('profile')(false); }
  };

  const changePassword = async () => {
    if (!passwords.current || !passwords.newPass) { showToast('Missing fields','Fill in all password fields.','⚠️'); return; }
    if (passwords.newPass !== passwords.confirm) { showToast('Mismatch','New passwords do not match.','⚠️'); return; }
    if (passwords.newPass.length < 6) { showToast('Too short','Password must be ≥ 6 characters.','⚠️'); return; }
    save('pwd')(true);
    try {
      await api.put('/auth/password', { currentPassword: passwords.current, newPassword: passwords.newPass });
      setPwd({ current:'', newPass:'', confirm:'' });
      showToast('Password Updated','Your password has been changed.','🔒');
    } catch (err) { showToast('Error', err.response?.data?.message || 'Password change failed','❌'); }
    finally { save('pwd')(false); }
  };

  const saveNotifications = async () => {
    save('notifs')(true);
    try {
      await updateUser({ notifications: notifs, twoFactor: twoFa });
      showToast('Preferences Saved','Notification settings updated.','🔔');
    } catch { showToast('Error','Save failed','❌'); }
    finally { save('notifs')(false); }
  };

  return (
    <div className="fade-in">
      <SectionHeader title="Account Settings" sub="Manage your profile, security and notification preferences." />

      {/* Profile */}
      <Card style={{ marginBottom:16 }}>
        <h3 className="card-heading">👤 Profile Information</h3>
        <div className="settings-grid">
          <Input label="Full Name" value={profile.name}    onChange={upd('profile','name')}    placeholder="Ankush Varma" />
          <Input label="Email"     value={profile.email}   onChange={upd('profile','email')}   type="email" placeholder="you@csc.cloud" />
          <Input label="Company"   value={profile.company} onChange={upd('profile','company')} placeholder="CSC Corp" />
          <Input label="Phone"     value={profile.phone}   onChange={upd('profile','phone')}   placeholder="+91 98765 43210" />
        </div>
        <Button onClick={saveProfile} disabled={saving.profile}>{saving.profile ? 'Saving…' : 'Save Changes'}</Button>
      </Card>

      {/* Password */}
      <Card style={{ marginBottom:16 }}>
        <h3 className="card-heading">🔒 Change Password</h3>
        <div className="settings-grid">
          <Input label="Current Password" type="password" value={passwords.current} onChange={upd('pwd','current')} placeholder="••••••••" />
          <Input label="New Password"     type="password" value={passwords.newPass} onChange={upd('pwd','newPass')} placeholder="Min 6 characters" />
          <Input label="Confirm Password" type="password" value={passwords.confirm} onChange={upd('pwd','confirm')} placeholder="Repeat new password" />
        </div>
        <div className="twofa-row">
          <label className="toggle-label">
            <div className={`toggle ${twoFa ? 'toggle-on' : ''}`} onClick={() => setTwoFa(v => !v)}>
              <div className="toggle-thumb" />
            </div>
            <div>
              <div style={{ fontWeight:500, fontSize:'.87rem' }}>Two-Factor Authentication</div>
              <div style={{ fontSize:'.75rem', color:'var(--mist)' }}>Add an extra layer of security to your account</div>
            </div>
          </label>
        </div>
        <Button onClick={changePassword} disabled={saving.pwd}>{saving.pwd ? 'Updating…' : 'Update Password'}</Button>
      </Card>

      {/* Notifications */}
      <Card>
        <h3 className="card-heading">🔔 Notification Preferences</h3>
        <div className="notif-list">
          {[
            ['billing', 'Billing Alerts',      'Email notifications for invoices, payments and plan changes.'],
            ['sms',     'SMS Alerts (Twilio)',  'Text messages for critical incidents and alerts.'],
            ['backup',  'Backup Notifications', 'Get notified when backups complete or fail.'],
            ['digest',  'Weekly Digest',        'Weekly summary of usage, costs and performance.'],
          ].map(([key, title, desc]) => (
            <div key={key} className="notif-item">
              <div>
                <div className="notif-title">{title}</div>
                <div className="notif-desc">{desc}</div>
              </div>
              <div className={`toggle ${notifs[key] ? 'toggle-on' : ''}`}
                onClick={() => setNotifs(n => ({ ...n, [key]: !n[key] }))}>
                <div className="toggle-thumb" />
              </div>
            </div>
          ))}
        </div>
        <Button onClick={saveNotifications} disabled={saving.notifs} style={{ marginTop:20 }}>
          {saving.notifs ? 'Saving…' : 'Save Preferences'}
        </Button>
      </Card>
    </div>
  );
};

export default Settings;
