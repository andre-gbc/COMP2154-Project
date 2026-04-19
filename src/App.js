import { Routes, Route, Navigate } from 'react-router-dom';
import Login from './Login';
import Dashboard from './Dashboard';
import CompletedTasks from './CompletedTasks';
import Navbar from './Navbar';

function App() {
  // Simple check - no wrapper component needed
  const user = localStorage.getItem('qt_currentUser');

  return (
    <div className="min-h-screen">
      {user && <Navbar />}
      <Routes>
        <Route
          path="/login"
          element={user ? <Navigate to="/dashboard" /> : <Login />}
        />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/completed" element={<CompletedTasks />} />
        <Route path="*" element={<Navigate to={user ? "/dashboard" : "/login"} />} />
      </Routes>
    </div>
  );
}

export default App;