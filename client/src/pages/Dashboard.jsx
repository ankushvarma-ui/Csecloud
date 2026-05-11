import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { Card, MetricCard, Badge } from '../components/common/UI';
import api from '../utils/api';
import './Dashboard.css';

const DAYS = ['Mon','Tue','Wed','Thu','Fri','Sat','Sun'];
const CPU  = [42,55,61,78,65,48,61];
const MEM  = [38,44,42,52,49,41,42];

const BarChart = () => {
  const [hov, setHov] = useState(null);
  return (
    <div className="bar-chart-wrap">
      <div className="bar-chart">
        {DAYS.map((d,i) => (
          <div key={d} className="bar-col" onMouseEnter={()=>setHov(i)} onMouseLeave={()=>setHov(null)}>
            <div className="bar-pair">
              <div className="bar" style={{ height:`${CPU[i]}%`, background: hov===i ? 'var(--sky)' : 'var(--sky)', opacity: hov===i ? 1 : .7 }} title={`CPU ${CPU[i]}%`}/>
              <div className="bar" style={{ height:`${MEM[i]}%`, background: 'var(--teal)', opacity: hov===i ? 1 : .65 }} title={`Mem ${MEM[i]}%`}/>
            </div>
            <div className="bar-day" style={{ color: hov===i ? 'var(--text)' : 'var(--mist)' }}>{d}</div>
          </div>
        ))}
      </div>
      {hov !== null && (
        <div className="bar-tooltip">
          <span style={{color:'var(--sky)'}}>CPU {CPU[hov]}%</span>
          {'  ·  '}
          <span style={{color:'var(--teal)'}}>Mem {MEM[hov]}%</span>
          {'  on  '}{DAYS[hov]}
        </div>
      )}
      <div className="bar-legend">
        {[['var(--sky)','CPU'],['var(--teal)','Memory']].map(([c,l]) => (
          <span key={l} className="legend-item">
            <span className="legend-dot" style={{background:c}}/>
            {l}
          </span>
        ))}
      </div>
    </div>
  );
};

const Donut = () => {
  const slices = [
    { label:'IaaS', pct:45, color:'var(--sky)'   },
    { label:'PaaS', pct:27, color:'var(--teal)'  },
    { label:'SaaS', pct:28, color:'var(--amber)' },
  ];
  const gradient = `conic-gradient(var(--sky) 0% 45%, var(--teal) 45% 72%, var(--amber) 72% 100%)`;
  return (
    <div className="donut-wrap">
      <div className="donut" style={{ background: gradient }} />
      <div className="donut-legend">
        {slices.map(s => (
          <div key={s.label} className="donut-item">
            <span className="donut-dot" style={{ background: s.color }} />
            <span>{s.label} – {s.pct}%</span>
          </div>
        ))}
      </div>
    </div>
  );
};

const ACTIVITY = [
  { t:'2 min ago',  ev:'VM Started',       r:'vm-api-01',    ok:true  },
  { t:'18 min ago', ev:'Backup Completed', r:'vol-db',       ok:true  },
  { t:'1h ago',     ev:'Deployment Live',  r:'frontend-app', ok:true  },
  { t:'3h ago',     ev:'VM Stopped',       r:'vm-dev-01',    ok:false },
  { t:'5h ago',     ev:'Payment Received', r:'Invoice #042', ok:true  },
];

const Dashboard = () => {
  const { user } = useAuth();
  const [vmCount, setVmCount] = useState(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get('/vms').then(r => {
      setVmCount(r.data.vms.filter(v => v.status === 'running').length);
    }).catch(()=>{}).finally(()=>setLoading(false));
  }, []);

  return (
    <div className="fade-in">
      <div className="dash-welcome">
        <div>
          <h1>Welcome back, {user?.name?.split(' ')[0]} 👋</h1>
          <p>Your cloud infrastructure at a glance.</p>
        </div>
        <div className="dash-date">{new Date().toLocaleDateString('en-IN',{weekday:'long',year:'numeric',month:'long',day:'numeric'})}</div>
      </div>

      {/* Metrics */}
      <div className="grid-4 mb-20">
        <MetricCard label="Running VMs"  value={loading ? '…' : vmCount} sub="Active instances" accent="var(--sky)" />
        <MetricCard label="Storage Used" value="2.4 TB" sub="12% of capacity" accent="var(--teal)" />
        <MetricCard label="Monthly Cost" value="₹4,820" sub="₹320 vs last month" up={false} accent="var(--amber)" />
        <MetricCard label="SLA Uptime"   value="99.97%" sub="Exceeds 99.9% target" accent="var(--teal)" />
      </div>

      {/* Charts */}
      <div className="dash-charts mb-20">
        <Card>
          <h3 className="card-heading">Resource Usage — Last 7 Days</h3>
          <BarChart />
        </Card>
        <Card>
          <h3 className="card-heading">Service Distribution</h3>
          <Donut />
        </Card>
      </div>

      {/* Activity */}
      <Card>
        <h3 className="card-heading">Recent Activity</h3>
        <table className="data-table">
          <thead>
            <tr>
              <th>TIME</th><th>EVENT</th><th>RESOURCE</th><th>STATUS</th>
            </tr>
          </thead>
          <tbody>
            {ACTIVITY.map((a,i) => (
              <tr key={i}>
                <td style={{color:'var(--mist)',fontSize:'.8rem'}}>{a.t}</td>
                <td>{a.ev}</td>
                <td><code style={{fontSize:'.79rem',color:'var(--sky)'}}>{a.r}</code></td>
                <td><Badge label={a.ok ? '✓ Success' : '● Stopped'} color={a.ok ? 'var(--teal)' : 'var(--rose)'} /></td>
              </tr>
            ))}
          </tbody>
        </table>
      </Card>
    </div>
  );
};

export default Dashboard;
