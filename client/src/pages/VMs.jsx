import React, { useState, useEffect, useCallback } from 'react';
import { Button, Modal, Input, Select, Badge, ProgressBar, SectionHeader, Empty, Spinner } from '../components/common/UI';
import { useToast } from '../context/ToastContext';
import api from '../utils/api';
import './VMs.css';

const STATUS_COLOR = { running:'var(--teal)', stopped:'var(--rose)', pending:'var(--amber)', terminated:'var(--mist)' };

const VMCard = ({ vm, onToggle, onDelete }) => (
  <div className="vm-card fade-in">
    <div className="vm-card-top">
      <div>
        <div className="vm-name">{vm.name}</div>
        <div className="vm-id">{vm.id || vm._id}</div>
      </div>
      <Badge label={vm.status === 'running' ? '● Running' : '■ Stopped'} color={STATUS_COLOR[vm.status] || 'var(--mist)'} />
    </div>
    <div className="vm-specs">
      {[['CPU', vm.cpu], ['RAM', vm.ram], ['OS', vm.os?.split(' ')[0]], ['IP', vm.ip]].map(([k,v]) => (
        <div key={k} className="vm-spec"><span>{k}</span><b>{v}</b></div>
      ))}
    </div>
    <div className="vm-usage">
      <div className="usage-row">
        <span>CPU Usage</span><span>{vm.cpuPct || 0}%</span>
      </div>
      <ProgressBar pct={vm.cpuPct || 0} color={(vm.cpuPct || 0) > 75 ? 'var(--rose)' : 'var(--sky)'} />
      <div className="usage-row" style={{marginTop:8}}>
        <span>Memory</span><span>{vm.memPct || 0}%</span>
      </div>
      <ProgressBar pct={vm.memPct || 0} color={(vm.memPct || 0) > 80 ? 'var(--amber)' : 'var(--teal)'} />
    </div>
    <div className="vm-actions">
      {vm.status === 'running' ? (
        <>
          <Button variant="danger"  size="sm" onClick={() => onToggle(vm._id || vm.id, 'stopped')}>⏹ Stop</Button>
          <Button variant="ghost"   size="sm" onClick={() => alert(`SSH: ssh ubuntu@${vm.ip}`)}>🖥 SSH</Button>
        </>
      ) : (
        <Button variant="success" size="sm" onClick={() => onToggle(vm._id || vm.id, 'running')}>▶ Start</Button>
      )}
      <Button variant="danger" size="sm" onClick={() => onDelete(vm._id || vm.id)}>🗑 Delete</Button>
    </div>
  </div>
);

const VMs = () => {
  const { showToast } = useToast();
  const [vms, setVms]       = useState([]);
  const [loading, setLoading] = useState(true);
  const [modal, setModal]    = useState(false);
  const [submitting, setSub] = useState(false);
  const [form, setForm]      = useState({ name:'', cpu:'4 vCPU', ram:'8 GB', os:'Ubuntu 24.04 LTS', region:'Asia South (Hyderabad)', storage:'50 GB' });

  const upd = k => e => setForm(f => ({ ...f, [k]: e.target.value }));

  const fetchVMs = useCallback(async () => {
    try {
      const r = await api.get('/vms');
      setVms(r.data.vms);
    } catch { showToast('Error', 'Failed to load VMs', '❌'); }
    finally  { setLoading(false); }
  }, [showToast]);

  useEffect(() => { fetchVMs(); }, [fetchVMs]);

  const createVM = async () => {
    if (!form.name.trim()) { showToast('Validation', 'VM name is required', '⚠️'); return; }
    setSub(true);
    try {
      const r = await api.post('/vms', form);
      setVms(v => [r.data.vm, ...v]);
      setModal(false);
      setForm({ name:'', cpu:'4 vCPU', ram:'8 GB', os:'Ubuntu 24.04 LTS', region:'Asia South (Hyderabad)', storage:'50 GB' });
      showToast('VM Launched 🚀', `${form.name} is now provisioning.`, '✅');
    } catch (err) { showToast('Error', err.response?.data?.message || 'Failed to create VM', '❌'); }
    finally { setSub(false); }
  };

  const toggleStatus = async (id, status) => {
    try {
      const r = await api.put(`/vms/${id}/status`, { status });
      setVms(v => v.map(x => (x._id || x.id) === id ? r.data.vm : x));
      showToast(status === 'running' ? 'VM Started' : 'VM Stopped', `Instance is now ${status}`, status === 'running' ? '▶️' : '⏹️');
    } catch { showToast('Error', 'Status update failed', '❌'); }
  };

  const deleteVM = async (id) => {
    if (!window.confirm('Terminate this VM? This cannot be undone.')) return;
    try {
      await api.delete(`/vms/${id}`);
      setVms(v => v.filter(x => (x._id || x.id) !== id));
      showToast('VM Deleted', 'Instance terminated.', '🗑️');
    } catch { showToast('Error', 'Delete failed', '❌'); }
  };

  return (
    <div className="fade-in">
      <SectionHeader
        title="Virtual Machines"
        sub="Provision, monitor and manage your IaaS instances."
        action={<Button onClick={() => setModal(true)}>+ New VM</Button>}
      />

      {/* Summary bar */}
      <div className="vm-summary">
        {[
          ['Total',   vms.length,                           'var(--sky)'  ],
          ['Running', vms.filter(v=>v.status==='running').length, 'var(--teal)' ],
          ['Stopped', vms.filter(v=>v.status==='stopped').length, 'var(--rose)' ],
        ].map(([l,v,c]) => (
          <div key={l} className="vm-summary-item" style={{ borderColor: c }}>
            <span style={{ color: c, fontSize:'1.6rem', fontFamily:"'Syne',sans-serif", fontWeight:800 }}>{v}</span>
            <span style={{ fontSize:'.76rem', color:'var(--mist)' }}>{l}</span>
          </div>
        ))}
      </div>

      {loading ? (
        <div style={{ display:'flex', justifyContent:'center', padding:'4rem' }}><Spinner size={36} /></div>
      ) : vms.length === 0 ? (
        <Empty icon="🖥️" text="No virtual machines yet. Launch your first instance." />
      ) : (
        <div className="vm-grid">
          {vms.map(vm => <VMCard key={vm._id || vm.id} vm={vm} onToggle={toggleStatus} onDelete={deleteVM} />)}
        </div>
      )}

      <Modal open={modal} onClose={() => setModal(false)} title="🖥️ Provision New VM">
        <Input label="VM Name" value={form.name} onChange={upd('name')} placeholder="vm-prod-01" />
        <div className="form-row-2">
          <Select label="CPU" value={form.cpu} onChange={upd('cpu')}>
            {['1 vCPU','2 vCPU','4 vCPU','8 vCPU','16 vCPU','32 vCPU'].map(o=><option key={o}>{o}</option>)}
          </Select>
          <Select label="RAM" value={form.ram} onChange={upd('ram')}>
            {['1 GB','2 GB','4 GB','8 GB','16 GB','32 GB','64 GB'].map(o=><option key={o}>{o}</option>)}
          </Select>
        </div>
        <Select label="Operating System" value={form.os} onChange={upd('os')}>
          {['Ubuntu 24.04 LTS','Ubuntu 22.04 LTS','CentOS 9','Debian 12','Windows Server 2022','Rocky Linux 9'].map(o=><option key={o}>{o}</option>)}
        </Select>
        <div className="form-row-2">
          <Select label="Region" value={form.region} onChange={upd('region')}>
            {['Asia South (Hyderabad)','Asia Southeast (Singapore)','US East (Virginia)','Europe West (Frankfurt)'].map(o=><option key={o}>{o}</option>)}
          </Select>
          <Select label="Storage" value={form.storage} onChange={upd('storage')}>
            {['20 GB','50 GB','100 GB','200 GB','500 GB','1 TB'].map(o=><option key={o}>{o}</option>)}
          </Select>
        </div>
        <div style={{ display:'flex', gap:10, marginTop:8 }}>
          <Button onClick={createVM} disabled={submitting}>{submitting ? 'Launching…' : 'Launch Instance'}</Button>
          <Button variant="outline" onClick={() => setModal(false)}>Cancel</Button>
        </div>
      </Modal>
    </div>
  );
};

export default VMs;
