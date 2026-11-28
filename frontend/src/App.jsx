import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import Navbar from './components/Navbar';
import ProtectedRoute from './components/ProtectedRoute';
import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';
import Plans from './pages/Plans';
import WorkoutLogger from './pages/WorkoutLogger';
import AssignRoutine from './pages/AssignRoutine';
import AdminReports from './pages/AdminReports';

function App() {
  return (
    <AuthProvider>
      <Router>
        <Navbar />
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />

          <Route
            path="/dashboard"
            element={
              <ProtectedRoute>
                <Dashboard />
              </ProtectedRoute>
            }
          />

          <Route
            path="/plans"
            element={
              <ProtectedRoute roles={['member']}>
                <Plans />
              </ProtectedRoute>
            }
          />

          <Route
            path="/workout-log"
            element={
              <ProtectedRoute roles={['member']}>
                <WorkoutLogger />
              </ProtectedRoute>
            }
          />

          <Route
            path="/admin-reports"
            element={
              <ProtectedRoute roles={['admin']}>
                <AdminReports />
              </ProtectedRoute>
            }
          />
          <Route
  path="/assign-routine"
  element={
    <ProtectedRoute roles={['trainer']}>
      <AssignRoutine />
    </ProtectedRoute>
  }
/>

          <Route path="*" element={<Navigate to="/dashboard" replace />} />
        </Routes>
      </Router>
    </AuthProvider>
  );
}

export default App;