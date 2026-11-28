import { useState, useEffect, useContext } from 'react';
import { AuthContext } from '../context/AuthContext';

const AdminReports = () => {
  const [revenue, setRevenue] = useState([]);
  const [expiring, setExpiring] = useState([]);
  const [planData, setPlanData] = useState({ name: '', durationInDays: '', price: '' });
  const [msg, setMsg] = useState('');
  const { token } = useContext(AuthContext);

  const fetchReports = () => {
    fetch('http://localhost:5000/api/plans/report/revenue', {
      headers: { Authorization: `Bearer ${token}` }
    })
      .then((res) => res.json())
      .then((data) => setRevenue(data.report || []));

    fetch('http://localhost:5000/api/plans/report/expiring', {
      headers: { Authorization: `Bearer ${token}` }
    })
      .then((res) => res.json())
      .then((data) => setExpiring(data.expiring || []));
  };

  useEffect(() => {
    fetchReports();
  }, [token]);

  const handleCreatePlan = async (e) => {
    e.preventDefault();
    setMsg('');
    const res = await fetch('http://localhost:5000/api/plans', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`
      },
      body: JSON.stringify({
        name: planData.name,
        durationInDays: Number(planData.durationInDays),
        price: Number(planData.price)
      })
    });
    const data = await res.json();
    if (res.ok) {
      setMsg('Plan created successfully!');
      setPlanData({ name: '', durationInDays: '', price: '' });
      fetchReports();
    } else {
      setMsg(data.message || 'Failed to create plan');
    }
  };

  return (
    <div style={{ padding: '30px' }}>
      <h1>Admin Control & Reports</h1>

      {/* Create Membership Plan Section */}
      <div style={{ background: '#f8fafc', padding: '20px', borderRadius: '8px', marginBottom: '30px', border: '1px solid #e2e8f0', maxWidth: '500px' }}>
        <h2>Add New Membership Plan</h2>
        {msg && <p style={{ color: msg.includes('successfully') ? 'green' : 'red' }}>{msg}</p>}
        <form onSubmit={handleCreatePlan} style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
          <input
            type="text"
            placeholder="Plan Name (e.g. Monthly Gold)"
            value={planData.name}
            onChange={(e) => setPlanData({ ...planData, name: e.target.value })}
            required
            style={{ padding: '8px' }}
          />
          <input
            type="number"
            placeholder="Duration (in days, e.g. 30)"
            value={planData.durationInDays}
            onChange={(e) => setPlanData({ ...planData, durationInDays: e.target.value })}
            required
            style={{ padding: '8px' }}
          />
          <input
            type="number"
            placeholder="Price (₹, e.g. 1499)"
            value={planData.price}
            onChange={(e) => setPlanData({ ...planData, price: e.target.value })}
            required
            style={{ padding: '8px' }}
          />
          <button type="submit" style={{ padding: '10px', background: '#16a34a', color: '#fff', border: 'none', borderRadius: '4px', cursor: 'pointer' }}>
            Create Plan
          </button>
        </form>
      </div>

      {/* Revenue Aggregation Report */}
      <div style={{ marginTop: '30px' }}>
        <h2>Revenue Report per Plan (Aggregation Pipeline)</h2>
        <table border="1" cellPadding="10" style={{ borderCollapse: 'collapse', width: '100%' }}>
          <thead>
            <tr style={{ background: '#f3f4f6' }}>
              <th>Plan Name</th>
              <th>Total Subscriptions</th>
              <th>Total Revenue (₹)</th>
            </tr>
          </thead>
          <tbody>
            {revenue.length === 0 ? (
              <tr><td colSpan="3" style={{ textAlign: 'center' }}>No revenue recorded yet</td></tr>
            ) : (
              revenue.map((item) => (
                <tr key={item._id}>
                  <td>{item._id}</td>
                  <td>{item.totalSubscriptions}</td>
                  <td>₹{item.totalRevenue}</td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* Expiring Subscriptions Date Query */}
      <div style={{ marginTop: '40px' }}>
        <h2>Expiring Memberships in Next 7 Days (Date Query)</h2>
        {expiring.length === 0 ? (
          <p>No memberships expiring in the next 7 days.</p>
        ) : (
          <table border="1" cellPadding="10" style={{ borderCollapse: 'collapse', width: '100%' }}>
            <thead>
              <tr style={{ background: '#f3f4f6' }}>
                <th>Member Name</th>
                <th>Email</th>
                <th>Plan Name</th>
                <th>Expiry Date</th>
              </tr>
            </thead>
            <tbody>
              {expiring.map((sub) => (
                <tr key={sub._id}>
                  <td>{sub.user?.name}</td>
                  <td>{sub.user?.email}</td>
                  <td>{sub.plan?.name}</td>
                  <td>{new Date(sub.expiryDate).toLocaleDateString()}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
};

export default AdminReports;