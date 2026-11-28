import { useState, useEffect, useContext } from 'react';
import { AuthContext } from '../context/AuthContext';

const Plans = () => {
  const [plans, setPlans] = useState([]);
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(true);
  const { token } = useContext(AuthContext);

  useEffect(() => {
    fetch('http://localhost:5000/api/plans')
      .then((res) => res.json())
      .then((data) => {
        // Handles both { success: true, plans: [...] } and plain array [...]
        const plansList = Array.isArray(data) ? data : (data.plans || []);
        setPlans(plansList);
        setLoading(false);
      })
      .catch((err) => {
        console.error('Error fetching plans:', err);
        setLoading(false);
      });
  }, []);

  const handleSubscribe = async (planId) => {
    setMessage('');
    try {
      const res = await fetch('http://localhost:5000/api/plans/subscribe', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`
        },
        body: JSON.stringify({ planId })
      });
      const data = await res.json();
      if (res.ok) {
        setMessage('Subscribed successfully! Expiry: ' + new Date(data.subscription.expiryDate).toLocaleDateString());
      } else {
        setMessage(data.message || 'Subscription failed');
      }
    } catch (err) {
      setMessage('Server error while subscribing');
    }
  };

  if (loading) return <div style={{ padding: '30px' }}>Loading membership plans...</div>;

  return (
    <div style={{ padding: '30px' }}>
      <h2>Membership Plans</h2>
      {message && <p style={{ color: message.includes('successfully') ? 'green' : 'red', fontWeight: 'bold' }}>{message}</p>}
      
      {plans.length === 0 ? (
        <p>No membership plans available at the moment.</p>
      ) : (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '20px', marginTop: '20px' }}>
          {plans.map((p) => (
            <div key={p._id} style={{ border: '1px solid #cbd5e1', padding: '20px', borderRadius: '8px', textAlign: 'center', background: '#fff' }}>
              <h3 style={{ margin: '0 0 10px 0' }}>{p.name}</h3>
              <p style={{ fontSize: '24px', fontWeight: 'bold', color: '#0284c7', margin: '10px 0' }}>₹{p.price}</p>
              <p style={{ color: '#64748b' }}>Duration: {p.durationInDays} days</p>
              <button
                onClick={() => handleSubscribe(p._id)}
                style={{ padding: '10px 18px', background: '#16a34a', color: '#fff', border: 'none', borderRadius: '4px', cursor: 'pointer', marginTop: '10px' }}
              >
                Subscribe Now
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Plans;