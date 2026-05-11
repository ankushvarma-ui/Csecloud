import React, { useState, useEffect, useCallback } from 'react';
import { Card, Button, Input, Select, Textarea, Badge, SectionHeader, Empty, Spinner } from '../components/common/UI';
import { useToast } from '../context/ToastContext';
import api from '../utils/api';
import './Support.css';

const PRI_COLOR = { high:'var(--rose)', med:'var(--amber)', low:'var(--teal)' };
const STA_COLOR = { open:'var(--amber)', 'in-progress':'var(--sky)', resolved:'var(--teal)', closed:'var(--mist)' };

const Support = () => {
  const { showToast } = useToast();
  const [tickets, setTickets]   = useState([]);
  const [loading, setLoading]   = useState(true);
  const [submitting, setSub]    = useState(false);
  const [form, setForm]         = useState({ subject:'', category:'Compute / VMs', priority:'med', description:'' });

  const upd = k => e => setForm(f => ({ ...f, [k]: e.target.value }));

  const fetchTickets = useCallback(async () => {
    try {
      const r = await api.get('/tickets');
      setTickets(r.data.tickets);
    } catch { showToast('Error','Failed to load tickets','❌'); }
    finally { setLoading(false); }
  }, [showToast]);

  useEffect(() => { fetchTickets(); }, [fetchTickets]);

  const submit = async e => {
    e.preventDefault();
    if (!form.subject.trim()) { showToast('Missing Subject','Please describe your issue.','⚠️'); return; }
    setSub(true);
    try {
      const r = await api.post('/tickets', form);
      setTickets(t => [r.data.ticket, ...t]);
      setForm({ subject:'', category:'Compute / VMs', priority:'med', description:'' });
      showToast('Ticket Submitted ✅', `${r.data.ticket._id?.slice(-6).toUpperCase() || 'TKT'} created. Response within SLA.`, '🎫');
    } catch (err) { showToast('Error', err.response?.data?.message || 'Submit failed', '❌'); }
    finally { setSub(false); }
  };

  const resolve = async (id) => {
    try {
      const r = await api.put(`/tickets/${id}/status`, { status:'resolved' });
      setTickets(t => t.map(x => (x._id||x.id) === id ? r.data.ticket : x));
      showToast('Ticket Resolved','Marked as resolved.','✅');
    } catch { showToast('Error','Update failed','❌'); }
  };

  const deleteTicket = async (id) => {
    try {
      await api.delete(`/tickets/${id}`);
      setTickets(t => t.filter(x => (x._id||x.id) !== id));
      showToast('Deleted','Ticket removed.','🗑️');
    } catch { showToast('Error','Delete failed','❌'); }
  };

  return (
    <div className="fade-in">
      <SectionHeader title="Customer Support" sub="Raise tickets, browse docs, and get live help." />

      {/* Docs quick links */}
      <div className="support-docs mb-20">
        {[['📖','Documentation','Browse our full API & platform docs.'],
          ['🎓','Tutorials','Step-by-step guides for common tasks.'],
          ['💬','Live Chat','Chat with our support team now.'],
          ['📞','Call Support','Schedule a call with an engineer.'],
        ].map(([ic,t,d]) => (
          <Card key={t} style={{ display:'flex', alignItems:'center', gap:14, padding:16, cursor:'pointer' }}
            className="support-doc-card">
            <span style={{ fontSize:'1.4rem' }}>{ic}</span>
            <div>
              <div style={{ fontWeight:600, fontSize:'.9rem' }}>{t}</div>
              <div style={{ fontSize:'.76rem', color:'var(--mist)', marginTop:2 }}>{d}</div>
            </div>
          </Card>
        ))}
      </div>

      {/* Submit form */}
      <Card style={{ marginBottom:20 }}>
        <h3 className="card-heading">🎫 Raise a Support Ticket</h3>
        <form onSubmit={submit}>
          <div className="form-row-3">
            <Select label="Category" value={form.category} onChange={upd('category')}>
              {['Compute / VMs','Storage','Network / Connectivity','Billing','Security','Deployment','Other'].map(o=><option key={o}>{o}</option>)}
            </Select>
            <Select label="Priority" value={form.priority} onChange={upd('priority')}>
              <option value="low">🟢 Low</option>
              <option value="med">🟡 Medium</option>
              <option value="high">🔴 High</option>
            </Select>
          </div>
          <Input label="Subject" value={form.subject} onChange={upd('subject')} placeholder="Brief description of your issue" />
          <Textarea label="Description" value={form.description} onChange={upd('description')}
            placeholder="Provide error messages, steps to reproduce, affected resources…" rows={4} />
          <Button type="submit" disabled={submitting}>{submitting ? 'Submitting…' : '📨 Submit Ticket'}</Button>
        </form>
      </Card>

      {/* Ticket list */}
      <Card>
        <h3 className="card-heading">Your Tickets ({tickets.length})</h3>
        {loading ? (
          <div style={{ display:'flex', justifyContent:'center', padding:'3rem' }}><Spinner size={32} /></div>
        ) : tickets.length === 0 ? (
          <Empty icon="🎫" text="No tickets yet. Open one above!" />
        ) : (
          <div className="tickets-list">
            {tickets.map(t => (
              <div key={t._id || t.id} className="ticket-card">
                <div className="ticket-top">
                  <div className="ticket-info">
                    <div className="ticket-subject">{t.subject}</div>
                    <div className="ticket-meta">
                      <code>{t._id?.slice(-6).toUpperCase()}</code>
                      · {t.category}
                      · {t.createdAt ? new Date(t.createdAt).toLocaleDateString() : t.ago}
                    </div>
                  </div>
                  <div className="ticket-badges">
                    <Badge label={t.priority?.toUpperCase()} color={PRI_COLOR[t.priority] || 'var(--mist)'} />
                    <Badge label={t.status?.replace('-',' ')} color={STA_COLOR[t.status] || 'var(--mist)'} />
                  </div>
                </div>
                {t.description && (
                  <div className="ticket-desc">{t.description}</div>
                )}
                <div className="ticket-actions">
                  {t.status !== 'resolved' && (
                    <Button size="sm" variant="success" onClick={() => resolve(t._id||t.id)}>✓ Mark Resolved</Button>
                  )}
                  <Button size="sm" variant="danger" onClick={() => deleteTicket(t._id||t.id)}>Delete</Button>
                </div>
              </div>
            ))}
          </div>
        )}
      </Card>
    </div>
  );
};

export default Support;
