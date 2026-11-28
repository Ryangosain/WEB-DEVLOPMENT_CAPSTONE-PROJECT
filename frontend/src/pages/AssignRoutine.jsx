import { useState, useEffect, useContext } from 'react';
import { AuthContext } from '../context/AuthContext';

const AssignRoutine = () => {
  const { token } = useContext(AuthContext);
  const [members, setMembers] = useState([]);
  const [memberId, setMemberId] = useState('');
  const [title, setTitle] = useState('');
  const [exercises, setExercises] = useState([{ name: '', sets: 3, reps: 10 }]);
  const [msg, setMsg] = useState('');

  useEffect(() => {
    fetch('http://localhost:5000/api/routines/members', {
      headers: { Authorization: `Bearer ${token}` }
    })
      .then((res) => res.json())
      .then((data) => {
        const list = data.members || [];
        setMembers(list);
        if (list.length > 0) setMemberId(list[0]._id);
      });
  }, [token]);

  const handleExerciseChange = (index, field, value) => {
    const updated = [...exercises];
    updated[index][field] = field === 'name' ? value : Number(value);
    setExercises(updated);
  };

  const addExerciseRow = () => {
    setExercises([...exercises, { name: '', sets: 3, reps: 10 }]);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMsg('');
    const cleanedExercises = exercises.filter((ex) => ex.name.trim() !== '');

    const res = await fetch('http://localhost:5000/api/routines', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`
      },
      body: JSON.stringify({ memberId, title, exercises: cleanedExercises })
    });
    const data = await res.json();

    if (res.ok) {
      setMsg('Routine assigned successfully!');
      setTitle('');
      setExercises([{ name: '', sets: 3, reps: 10 }]);
    } else {
      setMsg(data.message || 'Failed to assign routine');
    }
  };

  return (
    <div style={{ maxWidth: '600px', margin: '30px auto', padding: '20px', border: '1px solid #ccc', borderRadius: '8px' }}>
      <h2>Assign Workout Routine</h2>
      {msg && <p style={{ color: msg.includes('successfully') ? 'green' : 'red', fontWeight: 'bold' }}>{msg}</p>}

      <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
        <label>
          Select Member:
          <select value={memberId} onChange={(e) => setMemberId(e.target.value)} style={{ width: '100%', padding: '8px', marginTop: '4px' }}>
            {members.map((m) => (
              <option key={m._id} value={m._id}>
                {m.name} ({m.email})
              </option>
            ))}
          </select>
        </label>

        <input
          type="text"
          placeholder="Routine Title (e.g. Upper Body Strength)"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
          style={{ padding: '8px' }}
        />

        <h4>Exercises</h4>
        {exercises.map((ex, idx) => (
          <div key={idx} style={{ display: 'flex', gap: '8px' }}>
            <input
              type="text"
              placeholder="Exercise (e.g. Incline Press)"
              value={ex.name}
              onChange={(e) => handleExerciseChange(idx, 'name', e.target.value)}
              required
              style={{ flex: 2, padding: '8px' }}
            />
            <input
              type="number"
              placeholder="Sets"
              value={ex.sets}
              onChange={(e) => handleExerciseChange(idx, 'sets', e.target.value)}
              min="1"
              style={{ width: '70px', padding: '8px' }}
            />
            <input
              type="number"
              placeholder="Reps"
              value={ex.reps}
              onChange={(e) => handleExerciseChange(idx, 'reps', e.target.value)}
              min="1"
              style={{ width: '70px', padding: '8px' }}
            />
          </div>
        ))}

        <button type="button" onClick={addExerciseRow} style={{ padding: '8px', background: '#e2e8f0', border: 'none', borderRadius: '4px', cursor: 'pointer' }}>
          + Add Exercise
        </button>

        <button type="submit" style={{ padding: '10px', background: '#0284c7', color: '#fff', border: 'none', borderRadius: '4px', cursor: 'pointer' }}>
          Assign Routine
        </button>
      </form>
    </div>
  );
};

export default AssignRoutine;