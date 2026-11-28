import { useState, useContext } from 'react';
import { AuthContext } from '../context/AuthContext';

const WorkoutLogger = () => {
  const [workout, setWorkout] = useState('');
  const [weightKg, setWeightKg] = useState('');
  const [notes, setNotes] = useState('');
  const [msg, setMsg] = useState('');
  const { token } = useContext(AuthContext);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMsg('');
    const res = await fetch('http://localhost:5000/api/workouts', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`
      },
      body: JSON.stringify({ workout, weightKg: Number(weightKg), notes })
    });
    const data = await res.json();
    if (res.ok) {
      setMsg('Workout logged successfully!');
      setWorkout('');
      setWeightKg('');
      setNotes('');
    } else {
      setMsg(data.message || 'Failed to log workout');
    }
  };

  return (
    <div style={{ maxWidth: '500px', margin: '30px auto', padding: '20px', border: '1px solid #ccc', borderRadius: '8px' }}>
      <h2>Log Daily Workout</h2>
      {msg && <p style={{ color: msg.includes('successfully') ? 'green' : 'red' }}>{msg}</p>}
      <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
        <input type="text" placeholder="Workout Name (e.g. Bench Press)" value={workout} onChange={(e) => setWorkout(e.target.value)} required style={{ padding: '8px' }} />
        <input type="number" placeholder="Weight (kg)" value={weightKg} onChange={(e) => setWeightKg(e.target.value)} style={{ padding: '8px' }} />
        <textarea placeholder="Notes (sets, reps, form)" value={notes} onChange={(e) => setNotes(e.target.value)} rows="3" style={{ padding: '8px' }} />
        <button type="submit" style={{ padding: '10px', background: '#0284c7', color: '#fff', border: 'none', borderRadius: '4px', cursor: 'pointer' }}>Save Workout</button>
      </form>
    </div>
  );
};

export default WorkoutLogger;