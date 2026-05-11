import React, { useState, useEffect, useCallback } from 'react';
import { Card, MetricCard, Ring, ProgressBar, Spinner, SectionHeader } from '../components/common/UI';
import api from '../utils/api';
import './Monitoring.css';

const Monitoring = () => {
  const [metrics, setMetrics] = useState(null);
  const [loading, setLoading] = useState(true);
  const [lastUpdated, setLast] = useState(null);

  const fetch = useCallback(async () => {
    try {
      const r = await api.get('/monitoring');
      setMetrics(r.data);
      setLast(new Date());
    } catch {}
    finally { setLoading(false); }
  }, []);

  useEffect(() => {
    fetch();
    const interval = setInterval(fetch, 10000); // refresh every 10s
    return () => clearInterval(interval);
  }, [fetch]);

  const ALERT_COLOR = { warn:'var(--amber)', info:'var(--sky)', ok:'var(--teal)' };
  const ALERT_ICON  = { warn:'⚠️', info:'ℹ️', ok:'✅' };

  if (loading) return <div style={{display:'flex',justifyContent:'center',padding:'4rem'}}><Spinner size={40}/></div>;

  const m = metrics || {};

  return (
    <div className="fade-in">
      <SectionHeader
        title="Monitoring & Metrics"
        sub="Real-time performance across your infrastructure."
        action={
          <div className="monitor-refresh">
            <span className="refresh-dot" />
            Live · {lastUpdated ? `Updated ${lastUpdated.toLocaleTimeString()}` : 'Updating…'}
          </div>
        }
      />

      {/* Metric cards */}
      <div className="grid-4 mb-20">
        <MetricCard label="CPU Utilization" value={`${m.cpu}%`}    sub="Avg across all VMs" accent="var(--sky)" />
        <MetricCard label="Memory Usage"    value={`${m.mem}%`}    sub="8.4 GB / 20 GB"     accent="var(--teal)" />
        <MetricCard label="Response Time"   value={`${m.response}ms`} sub={m.response < 200 ? '✓ Within SLA' : '⚠ Over SLA'} up={m.response < 200} accent="var(--teal)" />
        <MetricCard label="SLA Uptime"      value={`${m.uptime}%`} sub="Exceeds 99.9% target" accent="var(--teal)" />
      </div>

      {/* Ring gauges */}
      <div className="monitor-rings mb-20">
        <Card style={{ display:'flex', flexDirection:'column', alignItems:'center', gap:12 }}>
          <div className="ring-title">CPU</div>
          <Ring pct={m.cpu} color="var(--sky)" label="Utilization" />
          <ProgressBar pct={m.cpu} color="var(--sky)" />
        </Card>
        <Card style={{ display:'flex', flexDirection:'column', alignItems:'center', gap:12 }}>
          <div className="ring-title">Memory</div>
          <Ring pct={m.mem} color="var(--teal)" label="Usage" />
          <ProgressBar pct={m.mem} color="var(--teal)" />
        </Card>
        <Card>
          <div className="ring-title">Network I/O</div>
          <div className="monitor-big">{m.network}<span> Mbps</span></div>
          <div className="monitor-note">In: 420 · Out: 427 Mbps</div>
          <ProgressBar pct={m.disk} color="var(--amber)" height={5} />
        </Card>
        <Card>
          <div className="ring-title">Disk I/O</div>
          <div className="monitor-big">2.3<span> GB/s</span></div>
          <div className="monitor-note">Read: 1.8 · Write: 0.5 GB/s</div>
          <ProgressBar pct={m.disk} color="var(--sky)" height={5} />
        </Card>
        <Card>
          <div className="ring-title">Response Time</div>
          <div className="monitor-big" style={{ color: m.response < 200 ? 'var(--teal)' : 'var(--rose)' }}>
            {m.response}<span> ms</span>
          </div>
          <div className="monitor-note" style={{ color: m.response < 200 ? 'var(--teal)' : 'var(--rose)' }}>
            {m.response < 200 ? '✓ Within SLA <200ms' : '⚠ Exceeds SLA target'}
          </div>
          <ProgressBar pct={(m.response/200)*100} color={m.response < 200 ? 'var(--teal)' : 'var(--rose)'} />
        </Card>
        <Card>
          <div className="ring-title">Uptime</div>
          <div className="monitor-big" style={{ color:'var(--teal)' }}>{m.uptime}<span>%</span></div>
          <div className="monitor-note" style={{ color:'var(--teal)' }}>✓ Above 99.9% SLA</div>
          <ProgressBar pct={m.uptime} color="var(--teal)" />
        </Card>
      </div>

      {/* Alerts */}
      <Card>
        <h3 className="card-heading">🔔 Active Alerts</h3>
        <div className="alerts-list">
          {(m.alerts || []).map((a, i) => (
            <div key={i} className="alert-item" style={{ borderColor: ALERT_COLOR[a.level] + '44' }}>
              <span className="alert-icon">{ALERT_ICON[a.level]}</span>
              <div>
                <div className="alert-title">{a.title}</div>
                <div className="alert-desc">{a.desc}</div>
              </div>
              <div className="alert-badge" style={{ background: ALERT_COLOR[a.level] + '18', color: ALERT_COLOR[a.level] }}>
                {a.level.toUpperCase()}
              </div>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
};

export default Monitoring;
