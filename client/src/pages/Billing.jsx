import React, { useState, useEffect } from 'react';
import { Card, Button, Input, Select, Badge, SectionHeader, Spinner } from '../components/common/UI';
import { useToast } from '../context/ToastContext';
import { useAuth } from '../context/AuthContext';
import api from '../utils/api';
import './Billing.css';

const PLANS = [
  { id:'starter',      name:'Starter',      price:0,    period:'mo', features:['1 VM (2 vCPU, 4 GB)','50 GB SSD','100 GB bandwidth','Community support'], popular:false },
  { id:'professional', name:'Professional', price:2499, period:'mo', features:['5 VMs (8 vCPU, 32 GB)','1 TB SSD','5 TB bandwidth','Priority support (4h SLA)','Monitoring & backups'], popular:true },
  { id:'enterprise',   name:'Enterprise',   price:9999, period:'mo', features:['Unlimited VMs','10 TB SSD','Unlimited bandwidth','24/7 dedicated support','Custom SLAs & compliance'], popular:false },
];

const Billing = () => {
  const { user } = useAuth();
  const { showToast } = useToast();
  const [invoices, setInvoices]   = useState([]);
  const [loading, setLoading]     = useState(true);
  const [payType, setPayType]     = useState('card');
  const [coupon, setCoupon]       = useState('');
  const [discount, setDiscount]   = useState(0);
  const [submitting, setSub]      = useState(false);
  const [selectedPlan, setSel]    = useState(user?.plan || 'starter');
  const [cardNo, setCard]         = useState('');

  useEffect(() => {
    api.get('/billing/invoices')
      .then(r => setInvoices(r.data.invoices))
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  const applyCoupon = async () => {
    if (!coupon.trim()) { showToast('Enter a code', 'Type a coupon code first.', '⚠️'); return; }
    try {
      const r = await api.post('/billing/coupon', { code: coupon });
      setDiscount(r.data.discount);
      showToast(r.data.valid ? 'Coupon Applied! 🎉' : 'Invalid Coupon', r.data.message, r.data.valid ? '✅' : '❌');
    } catch { showToast('Error', 'Coupon check failed', '❌'); }
  };

  const handlePay = async () => {
    setSub(true);
    try {
      const r = await api.post('/billing/pay', { plan: selectedPlan, method: payType, coupon });
      setInvoices(inv => [r.data.invoice, ...inv]);
      showToast('Payment Processed ✅', `Subscribed to ${selectedPlan} plan. Invoice emailed.`, '💳');
      setDiscount(0); setCoupon('');
    } catch (err) { showToast('Error', err.response?.data?.message || 'Payment failed', '❌'); }
    finally { setSub(false); }
  };

  const formatCard = v => v.replace(/\D/g,'').slice(0,16).replace(/(.{4})/g,'$1 ').trim();

  const finalPrice = plan => {
    const p = PLANS.find(x => x.id === plan);
    return p ? Math.round(p.price * (1 - discount / 100)) : 0;
  };

  return (
    <div className="fade-in">
      <SectionHeader title="Billing & Payments" sub="Manage subscription, payment methods and invoices." />

      {/* Plan Cards */}
      <div className="plan-grid mb-20">
        {PLANS.map(p => (
          <div key={p.id}
            className={`plan-card ${p.popular ? 'plan-popular' : ''} ${selectedPlan === p.id ? 'plan-selected' : ''}`}
            onClick={() => setSel(p.id)}>
            {p.popular && <div className="plan-popular-badge">MOST POPULAR</div>}
            <div className="plan-name">{p.name}</div>
            <div className="plan-price">
              ₹{finalPrice(p.id).toLocaleString('en-IN')}
              <span>/mo</span>
            </div>
            {discount > 0 && p.price > 0 && (
              <div className="plan-original">was ₹{p.price.toLocaleString('en-IN')}</div>
            )}
            <ul className="plan-features">
              {p.features.map(f => <li key={f}><span>✓</span>{f}</li>)}
            </ul>
            <Button
              style={{ width:'100%', marginTop:14 }}
              variant={selectedPlan === p.id ? 'primary' : 'outline'}
              onClick={() => setSel(p.id)}
            >
              {user?.plan === p.id ? 'Current Plan' : selectedPlan === p.id ? 'Selected' : 'Select Plan'}
            </Button>
          </div>
        ))}
      </div>

      {/* Payment Form */}
      <Card style={{ marginBottom: 20 }}>
        <h3 className="card-heading">💳 Payment Details</h3>
        <div className="billing-form-row">
          <div style={{ flex:1 }}>
            <Select label="Payment Method" value={payType} onChange={e => setPayType(e.target.value)}>
              <option value="card">Credit / Debit Card</option>
              <option value="paypal">PayPal</option>
              <option value="bank">Bank Transfer</option>
            </Select>
          </div>
          <div style={{ flex:1 }}>
            <div className="field">
              <label className="field-label">Coupon Code</label>
              <div style={{ display:'flex', gap:8 }}>
                <input className="field-input" value={coupon} onChange={e => setCoupon(e.target.value)}
                  placeholder="e.g. SAVE20" style={{ flex:1 }} />
                <Button size="sm" variant="outline" onClick={applyCoupon}>Apply</Button>
              </div>
            </div>
          </div>
        </div>

        {payType === 'card' && (
          <>
            <div className="field">
              <label className="field-label">Card Number</label>
              <input className="field-input" value={cardNo} onChange={e => setCard(formatCard(e.target.value))} placeholder="4242 4242 4242 4242" maxLength={19} />
            </div>
            <div className="billing-form-row">
              <Input label="Expiry Date" placeholder="MM / YY" />
              <Input label="CVV" placeholder="•••" />
              <Input label="Name on Card" placeholder="Ankush Varma" />
            </div>
          </>
        )}
        {payType === 'paypal' && <Input label="PayPal Email" type="email" placeholder="you@paypal.com" />}
        {payType === 'bank'   && (
          <div className="billing-form-row">
            <Input label="Account Number" placeholder="XXXX XXXX XXXX" />
            <Input label="IFSC Code"      placeholder="SBIN0001234" />
          </div>
        )}

        <div className="pay-summary">
          <div className="pay-summary-line">
            <span>Selected Plan</span>
            <span style={{textTransform:'capitalize'}}>{selectedPlan}</span>
          </div>
          {discount > 0 && (
            <div className="pay-summary-line" style={{ color:'var(--teal)' }}>
              <span>Coupon Discount</span>
              <span>−{discount}%</span>
            </div>
          )}
          <div className="pay-summary-line pay-total">
            <span>Total Due</span>
            <span>₹{finalPrice(selectedPlan).toLocaleString('en-IN')}/mo</span>
          </div>
        </div>

        <Button onClick={handlePay} disabled={submitting} style={{ marginTop:16 }}>
          {submitting ? 'Processing…' : `Pay ₹${finalPrice(selectedPlan).toLocaleString('en-IN')} & Subscribe`}
        </Button>
      </Card>

      {/* Invoices */}
      <Card>
        <h3 className="card-heading">📋 Invoice History</h3>
        {loading ? (
          <div style={{ display:'flex', justifyContent:'center', padding:'2rem' }}><Spinner size={28} /></div>
        ) : invoices.length === 0 ? (
          <p style={{ color:'var(--mist)', fontSize:'.88rem' }}>No invoices yet.</p>
        ) : (
          <div className="table-wrap">
            <table className="data-table">
              <thead><tr><th>INVOICE ID</th><th>PLAN</th><th>PERIOD</th><th>AMOUNT</th><th>METHOD</th><th>STATUS</th><th>ACTION</th></tr></thead>
              <tbody>
                {invoices.map(inv => (
                  <tr key={inv._id}>
                    <td><code style={{fontSize:'.79rem',color:'var(--sky)'}}>{inv.invoiceId}</code></td>
                    <td style={{textTransform:'capitalize'}}>{inv.plan}</td>
                    <td style={{color:'var(--mist)'}}>{inv.period}</td>
                    <td><b>₹{(inv.amount||0).toLocaleString('en-IN')}</b></td>
                    <td style={{color:'var(--mist)',textTransform:'capitalize'}}>{inv.method}</td>
                    <td><Badge label={inv.status === 'paid' ? '✓ Paid' : inv.status} color={inv.status === 'paid' ? 'var(--teal)' : 'var(--amber)'} /></td>
                    <td><Button size="sm" variant="ghost" onClick={() => showToast('Downloaded', `${inv.invoiceId}.pdf saved.`, '📄')}>Download</Button></td>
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

export default Billing;
