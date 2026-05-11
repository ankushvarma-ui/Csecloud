import React, { useState, useEffect, useCallback } from 'react';
import { Button, Card, Modal, Input, Select, Textarea, Badge, SectionHeader, Empty, Spinner } from '../components/common/UI';
import { useToast } from '../context/ToastContext';
import api from '../utils/api';
import './Deployments.css';

const STATUS_COLOR = { running:'var(--teal)', pending:'var(--amber)', stopped:'var(--rose)', failed:'var(--rose)' };
const STATUS_LABEL = { running:'● Live', pending:'⏳ Deploying', stopped:'■ Stopped', failed:'✗ Failed' };

const Deployments = () => {
  const { showToast } = useToast();
  const [deploys, setDeploys]   = useState([]);
  const [loading, setLoading]   = useState(true);
  const [modal, setModal]       = useState(false);
  const [submitting, setSub]    = useState(false);
  const [form, setForm]         = useState({ name:'', runtime:'Node.js 20', region:'Asia South (Hyderabad)', instances:'2', repoUrl:'', envVars:'' });

  const upd = k => e => setForm(f => ({ ...f, [k]: e.target.value }));

  const fetchDeploys = useCallback(async () => {
    try {
      const r = await api.get('/deployments');
      setDeploys(r.data.deployments);
    } catch { showToast('Error', 'Failed to load deployments', '❌'); }
    finally  { setLoading(false); }
  }, [showToast]);

  useEffect(() => { fetchDeploys(); }, [fetchDeploys]);

  // Poll for pending -> running transition
  useEffect(() => {
    const hasPending = deploys.some(d => d.status === 'pending');
    if (!hasPending) return;
    const t = setTimeout(fetchDeploys, 3500);
    return () => clearTimeout(t);
  }, [deploys, fetchDeploys]);

  const deploy = async () => {
    if (!form.name.trim()) { showToast('Validation', 'App name is required', '⚠️'); return; }
    setSub(true);
    try {
      const r = await api.post('/deployments', { ...form, instances: parseInt(form.instances) });
      setDeploys(d => [r.data.deployment, ...d]);
      setModal(false);
      setForm({ name:'', runtime:'Node.js 20', region:'Asia South (Hyderabad)', instances:'2', repoUrl:'', envVars:'' });
      showToast('Deployment Started 🚀', `${form.name} is building — live in ~2 min.`, '⚙️');
    } catch (err) { showToast('Error', err.response?.data?.message || 'Deploy failed', '❌'); }
    finally { setSub(false); }
  };

  const updateStatus = async (id, status) => {
    try {
      const r = await api.put(`/deployments/${id}/status`, { status });
      setDeploys(d => d.map(x => (x._id||x.id) === id ? r.data.deployment : x));
      showToast('Updated', `Deployment ${status}.`, '✅');
    } catch { showToast('Error', 'Update failed', '❌'); }
  };

  const remove = async (id, name) => {
    if (!window.confirm(`Delete deployment "${name}"?`)) return;
    try {
      await api.delete(`/deployments/${id}`);
      setDeploys(d => d.filter(x => (x._id||x.id) !== id));
      showToast('Deleted', `${name} removed.`, '🗑️');
    } catch { showToast('Error', 'Delete failed', '❌'); }
  };

  return (
    <div className="fade-in">
      <SectionHeader
        title="PaaS Deployments"
        sub="Build, deploy and auto-scale your applications."
        action={<Button onClick={() => setModal(true)}>+ Deploy App</Button>}
      />

      {/* Deploy form card */}
      <Card style={{ marginBottom: 20 }}>
        <h3 className="card-heading">🚀 Quick Deploy</h3>
        <div className="dep-quick-row">
          <div className="field" style={{flex:2}}>
            <label className="field-label">App Name</label>
            <input className="field-input" value={form.name} onChange={upd('name')} placeholder="my-web-app" />
          </div>
          <Select label="Runtime" value={form.runtime} onChange={upd('runtime')} style={{flex:1}}>
            {['Node.js 20','Python 3.11','Java 21','Go 1.22','PHP 8.3'].map(o=><option key={o}>{o}</option>)}
          </Select>
          <Select label="Instances" value={form.instances} onChange={upd('instances')} style={{flex:1}}>
            {['1','2','3','5','10'].map(o=><option key={o}>{o}</option>)}
          </Select>
          <div style={{alignSelf:'flex-end',marginBottom:14}}>
            <Button onClick={deploy} disabled={submitting}>{submitting ? 'Deploying…' : '🚀 Deploy'}</Button>
          </div>
        </div>
      </Card>

      {/* Deployments table */}
      <Card>
        <h3 className="card-heading">Active Deployments</h3>
        {loading ? (
          <div style={{ display:'flex', justifyContent:'center', padding:'3rem' }}><Spinner size={32} /></div>
        ) : deploys.length === 0 ? (
          <Empty icon="⚙️" text="No deployments yet. Deploy your first app above." />
        ) : (
          <div className="table-wrap">
            <table className="data-table">
              <thead>
                <tr><th>APP</th><th>RUNTIME</th><th>REGION</th><th>INSTANCES</th><th>URL</th><th>STATUS</th><th>ACTIONS</th></tr>
              </thead>
              <tbody>
                {deploys.map(d => (
                  <tr key={d._id || d.id}>
                    <td><b>{d.name}</b></td>
                    <td style={{color:'var(--mist)'}}>{d.runtime}</td>
                    <td style={{color:'var(--mist)'}}>{d.region}</td>
                    <td style={{textAlign:'center'}}>{d.instances}</td>
                    <td>
                      {d.url ? <a href={d.url} target="_blank" rel="noreferrer" style={{color:'var(--sky)',fontSize:'.78rem'}}>{d.url}</a> : '—'}
                    </td>
                    <td><Badge label={STATUS_LABEL[d.status]||d.status} color={STATUS_COLOR[d.status]||'var(--mist)'} /></td>
                    <td>
                      <div style={{display:'flex',gap:6}}>
                        <Button size="sm" variant="ghost" onClick={() => updateStatus(d._id||d.id,'running')}>↻ Redeploy</Button>
                        <Button size="sm" variant="danger" onClick={() => remove(d._id||d.id, d.name)}>Delete</Button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </Card>

      {/* Full deploy modal */}
      <Modal open={modal} onClose={() => setModal(false)} title="⚙️ Deploy New Application" width={540}>
        <div className="form-row-2">
          <Input label="App Name" value={form.name} onChange={upd('name')} placeholder="my-web-app" />
          <Select label="Runtime" value={form.runtime} onChange={upd('runtime')}>
            {['Node.js 20','Python 3.11','Java 21','Go 1.22','PHP 8.3','Ruby 3.3'].map(o=><option key={o}>{o}</option>)}
          </Select>
        </div>
        <div className="form-row-2">
          <Select label="Region" value={form.region} onChange={upd('region')}>
            {['Asia South (Hyderabad)','Asia Southeast (Singapore)','US East (Virginia)','Europe West (Frankfurt)'].map(o=><option key={o}>{o}</option>)}
          </Select>
          <Select label="Instances" value={form.instances} onChange={upd('instances')}>
            {['1','2','3','5','10','20'].map(o=><option key={o}>{o}</option>)}
          </Select>
        </div>
        <Input label="Git Repository URL" value={form.repoUrl} onChange={upd('repoUrl')} placeholder="https://github.com/yourorg/repo" />
        <Textarea label="Environment Variables" value={form.envVars} onChange={upd('envVars')} placeholder={"KEY=value\nDB_URL=postgres://..."} rows={3} />
        <div style={{ display:'flex', gap:10, marginTop:8 }}>
          <Button onClick={deploy} disabled={submitting}>{submitting ? 'Deploying…' : '🚀 Deploy Application'}</Button>
          <Button variant="outline" onClick={() => setModal(false)}>Cancel</Button>
        </div>
      </Modal>
    </div>
  );
};

export default Deployments;
