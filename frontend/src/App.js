import './App.css';
import { Route, Routes } from 'react-router-dom';
import Header from './pages/header/Header';
import Signup from './pages/auth/signup/Signup';
import Login from './pages/auth/login/Login';
import Dashboard from './pages/dashboard/Dashboard';
import Currentstatus from './pages/Currentstatus/CurrentStatusf';
import Home from './pages/Home/Home';
import History from './pages/History/Historyf';
import PrivateRoute from './pages/components/PrivateRoute'; // Correct path to PrivateRoute
import LogoutPage from './pages/auth/logout/logout'; // Import the LogoutPage

function App() {
  return (
    <>
      <Header />
      <Routes>
        {/* Public routes */}
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Signup />} />

        {/* Protected routes */}
        <Route path="/dashboard" element={<PrivateRoute />}>
          <Route path="" element={<Dashboard />} />
        </Route>
        <Route path="/currentstatus" element={<PrivateRoute />}>
          <Route path="" element={<Currentstatus />} />
        </Route>
        <Route path="/history" element={<PrivateRoute />}>
          <Route path="" element={<History />} />
        </Route>
        <Route path="/logout" element={<PrivateRoute />}> {/* Adding logout route */}
          <Route path="" element={<LogoutPage />} />
        </Route>

        {/* Redirect any unknown route to /home */}
        <Route path="*" element={<Home />} />
      </Routes>
    </>
  );
}

export default App;
