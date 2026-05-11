import React, { useState, useEffect } from 'react';
import { Card, Button, MetricCard, Badge, SectionHeader, Spinner } from '../components/common/UI';
import { useToast } from '../context/ToastContext';
import api from '../utils/api';

export const Storage = () => {
  const { showToast } = useToast();
  const [data, setData] = useState(null);

  useEffect(() => { api.get('/storage').then(r => setData(r.data)).catch(() => {}); }, []);

  const addVolume = async () => {
    try {
      const r = await api.post('/storage');
      showToast('Volume Added', r.data.message, '💾');
    } catch { showToast('Error','Failed to add volume','❌'); }
  };

  return (
    <div className="fade-in">
      <SectionHeader title="Storage Management" sub="Block storage, object storage and snapshots."
        action={<Button onClick={addVolume}>+ Add Volume</Button>} />
      <div className="grid-3 mb-20">
        <MetricCard label="Total Capacity" value={data?.stats?.total || '10 TB'}   sub="Provisioned"  accent="var(--sky)" />
        <MetricCard label="Used"           value={data?.stats?.used || '2.4 TB'}   sub="24% utilized" accent="var(--teal)" />
        <MetricCard label="Snapshots"      value={data?.stats?.snapshots || '17'}  sub="Last 30 days" accent="var(--amber)" />
      </div>
      <Card>
        <h3 style={{fontFamily:"'Syne',sans-serif",fontWeight:700,fontSize:'.95rem',marginBottom:16}}>Storage Volumes</h3>
        {!data ? <div style={{display:'flex',justifyContent:'center',padding:'3rem'}}><Spinner size={28}/></div> : (
          <div className="table-wrap">
            <table className="data-table">
              <thead><tr><th>NAME</th><th>TYPE</th><th>SIZE</th><th>USED</th><th>ATTACHED TO</th><th>STATUS</th></tr></thead>
              <tbody>
                {(data.volumes || []).map(v => (
                  <tr key={v.id}>
                    <td><code style={{fontSize:'.79rem',color:'var(--sky)'}}>{v.name}</code></td>
                    <td style={{color:'var(--mist)'}}>{v.type}</td>
                    <td>{v.size}</td>
                    <td>
                      <div style={{display:'flex',alignItems:'center',gap:8}}>
                        <div style={{flex:1,height:4,background:'rgba(255,255,255,.06)',borderRadius:2,overflow:'hidden',minWidth:60}}>
                          <div style={{width:`${v.pct}%`,height:'100%',background:v.pct>75?'var(--rose)':'var(--sky)'}}/>
                        </div>
                        <span style={{fontSize:'.77rem',color:'var(--mist)',whiteSpace:'nowrap'}}>{v.used} ({v.pct}%)</span>
                      </div>
                    </td>
                    <td style={{color:'var(--mist)'}}>{v.attachedTo}</td>
                    <td><Badge label={v.status === 'attached' ? '● Attached' : '● Active'} color="var(--teal)"/></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </Card>
    </div>
  );
};

export const Backup = () => {
  const { showToast } = useToast();
  const [data, setData] = useState(null);

  useEffect(() => { api.get('/backups').then(r => setData(r.data)).catch(() => {}); }, []);

  const runBackup = async () => {
    try { const r = await api.post('/backups/run'); showToast('Backup Started', r.data.message, '🔄'); }
    catch { showToast('Error','Backup failed to start','❌'); }
  };

  const restore = async (id, res) => {
    try { const r = await api.post(`/backups/${id}/restore`); showToast('Restore Initiated', r.data.message, '🔄'); }
    catch { showToast('Error','Restore failed','❌'); }
  };

  return (
    <div className="fade-in">
      <SectionHeader title="Backup & Recovery" sub="Automated backups via Veeam & Commvault integration."
        action={<Button onClick={runBackup}>▶ Run Backup Now</Button>} />
      <div className="grid-4 mb-20">
        <MetricCard label="Total Backups"  value={data?.stats?.total || '47'}          sub="Last 30 days" accent="var(--teal)" />
        <MetricCard label="Backup Storage" value={data?.stats?.storageUsed || '1.8 TB'} sub="Compressed"  accent="var(--sky)" />
        <MetricCard label="Last Backup"    value={data?.stats?.lastBackup || '4h ago'}  sub="✓ Successful" accent="var(--teal)" />
        <MetricCard label="Recovery RTO"   value={data?.stats?.rto || '<15 min'}         sub="Within SLA"  accent="var(--amber)" />
      </div>
      <Card>
        <h3 style={{fontFamily:"'Syne',sans-serif",fontWeight:700,fontSize:'.95rem',marginBottom:16}}>Backup Schedule</h3>
        {!data ? <div style={{display:'flex',justifyContent:'center',padding:'3rem'}}><Spinner size={28}/></div> : (
          <div className="table-wrap">
            <table className="data-table">
              <thead><tr><th>RESOURCE</th><th>TYPE</th><th>SCHEDULE</th><th>LAST RUN</th><th>STATUS</th><th>ACTION</th></tr></thead>
              <tbody>
                {(data.backups || []).map(b => (
                  <tr key={b.id}>
                    <td><code style={{fontSize:'.79rem',color:'var(--sky)'}}>{b.res}</code></td>
                    <td style={{color:'var(--mist)'}}>{b.type}</td>
                    <td style={{color:'var(--mist)'}}>{b.sched}</td>
                    <td style={{color:'var(--mist)'}}>{b.last}</td>
                    <td><Badge label={b.ok ? '✓ Success' : '⚠ Delayed'} color={b.ok ? 'var(--teal)' : 'var(--amber)'}/></td>
                    <td><Button size="sm" variant="ghost" onClick={() => restore(b.id, b.res)}>↩ Restore</Button></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </Card>
    </div>
  );
};

export const SaasApps = () => {
  const { showToast } = useToast();
  const APPS = [
    { icon:'📧', name:'Business Email Suite', desc:'Full-featured email, calendar and contacts via browser or mobile.', stats:{ Users:24, Storage:'480 GB' }, color:'var(--sky)' },
    { icon:'📁', name:'Cloud File Storage',   desc:'Secure file hosting with real-time sync across all devices.',     stats:{ Files:'18,430', Used:'1.2 TB' }, color:'var(--teal)' },
    { icon:'📊', name:'Analytics Dashboard',  desc:'Business intelligence with Power BI and Tableau integration.',    stats:{ Reports:42, 'Last Sync':'5 min ago' }, color:'var(--amber)' },
    { icon:'📅', name:'Project Management',   desc:'Kanban boards, timelines and collaboration tools for your team.',  stats:{ Projects:8, Members:24 }, color:'var(--lilac)' },
    { icon:'💬', name:'Team Messaging',        desc:'Slack-like team messaging with file sharing and integrations.',    stats:{ Channels:12, Users:24 }, color:'var(--teal)' },
    { icon:'🔐', name:'Identity & SSO',        desc:'Centralised identity management with Azure AD and Google SSO.',    stats:{ Users:24, Policies:6 }, color:'var(--rose)' },
  ];
  return (
    <div className="fade-in">
      <SectionHeader title="SaaS Applications" sub="Managed software applications ready for your team." />
      <div style={{display:'grid',gridTemplateColumns:'repeat(auto-fill,minmax(280px,1fr))',gap:14}}>
        {APPS.map(a => (
          <Card key={a.name} style={{display:'flex',flexDirection:'column',gap:12,transition:'transform .2s'}}
            className="saas-card">
            <div style={{width:46,height:46,borderRadius:12,background:a.color+'18',display:'flex',alignItems:'center',justifyContent:'center',fontSize:'1.3rem'}}>{a.icon}</div>
            <div style={{fontFamily:"'Syne',sans-serif",fontWeight:700,fontSize:'1.02rem'}}>{a.name}</div>
            <div style={{fontSize:'.83rem',color:'var(--mist)',lineHeight:1.7,flex:1}}>{a.desc}</div>
            <div style={{display:'flex',justifyContent:'space-between',fontSize:'.77rem',color:'var(--mist)'}}>
              {Object.entries(a.stats).map(([k,v]) => (
                <span key={k}>{k}: <b style={{color:'var(--text)'}}>{v}</b></span>
              ))}
            </div>
            <div style={{display:'flex',justifyContent:'space-between',alignItems:'center'}}>
              <Badge label="● Active" color="var(--teal)" />
              <Button size="sm" variant="outline" onClick={() => showToast('Opening '+a.name,'Loading application…','🚀')}>
                Open App →
              </Button>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
};
