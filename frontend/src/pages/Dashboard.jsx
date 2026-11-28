import { useContext, useEffect, useState } from 'react';
import { AuthContext } from '../context/AuthContext';

const Dashboard = () => {
  const { user, token } = useContext(AuthContext);
  const [routines, setRoutines] = useState([]);
  const [progress, setProgress] = useState([]);

  useEffect(() => {
    if (user.role === 'member') {
      fetch('http://localhost:5000/api/routines/my-routine', {
        headers: { Authorization: `Bearer ${token}` }
      })
        .then((res) => res.json())
        .then((data) => setRoutines(data.routines || []));

      fetch('http://localhost:5000/api/workouts/progress', {
        headers: { Authorization: `Bearer ${token}` }
      })
        .then((res) => res.json())
        .then((data) => setProgress(data.progress || []));
    }
  }, [user, token]);

  return (
    <div style={{ padding: '30px' }}>
      <h1>Dashboard</h1>
      <p>Role: <strong>{user.role}</strong> | Email: {user.email}</p>

      {user.role === 'member' && (
        <div style={{ marginTop: '20px' }}>
          <h2>Assigned Workout Routines</h2>
          {routines.length === 0 ? (
            <p>No routines assigned by trainers yet.</p>
          ) : (
            routines.map((rt) => (
              <div key={rt._id} style={{ border: '1px solid #ddd', padding: '15px', marginBottom: '10px', borderRadius: '6px' }}>
                <h3>{rt.title} (Trainer: {rt.trainer?.name})</h3>
                <ul>
                  {rt.exercises.map((ex, idx) => (
                    <li key={idx}>{ex.name}: {ex.sets} sets x {ex.reps} reps</li>
                  ))}
                </ul>
              </div>
            ))
          )}

          <h2 style={{ marginTop: '30px' }}>Workout Progress (Aggregation Pipeline)</h2>
          {progress.length === 0 ? (
            <p>No workout logs yet. Start logging workouts!</p>
          ) : (
            <table border="1" cellPadding="10" style={{ borderCollapse: 'collapse', width: '100%' }}>
              <thead>
                <tr style={{ background: '#f3f4f6' }}>
                  <th>Workout Name</th>
                  <th>Total Sessions</th>
                  <th>Avg Weight (kg)</th>
                  <th>Max Weight (kg)</th>
                </tr>
              </thead>
              <tbody>
                {progress.map((item) => (
                  <tr key={item._id}>
                    <td>{item._id}</td>
                    <td>{item.totalSessions}</td>
                    <td>{item.avgWeight ? item.avgWeight.toFixed(1) : 'N/A'}</td>
                    <td>{item.maxWeight || 'N/A'}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      )}
    </div>
  );
};

export default Dashboard;