import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
} from 'react-router-dom';

import { Toaster } from 'react-hot-toast';
import LandingPage from './pages/LandingPage/LandingPage';
import SignUp from './pages/Auth/SignUp';
import Login from './pages/Auth/Login';
import JobSeekerDashboard from './pages/JobSeeker/JobSeekerDashboard';
import JobDetails from './pages/JobSeeker/JobDetails';
import SavedJobs from './pages/JobSeeker/SavedJobs';
import UserProfile from './pages/JobSeeker/UserProfile';
import ProtectedRoute from './routes/ProtectedRoute';
import EmployerDashboard from './pages/Employer/EmployerDashboard';
import JobPostingForm from './pages/Employer/JobPostingForm';
import ManageJobs from './pages/Employer/ManageJobs';
import ApplicationViewer from './pages/Employer/ApplicationViewer';
import EmployerProfilePage from './pages/Employer/EmployerProfilePage';
import { AuthProvider } from './context/AuthContext';

const App = () => {
  return (
    <AuthProvider>
      <Router>
        <Routes>
          <Route path='/' element={<LandingPage />} />
          <Route path='/registrar' element={<SignUp />} />
          <Route path='/entrar' element={<Login />} />

          <Route path='/encontrar-vagas' element={<JobSeekerDashboard />} />
          <Route path='/vaga/:vagaId' element={<JobDetails />} />
          <Route path='/vagas-salvas' element={<SavedJobs />} />
          <Route path='/perfil' element={<UserProfile />} />

          {/* Protected routes */}
          <Route element={<ProtectedRoute requireRole="employer" />}>
            <Route path='/dashboard' element={<EmployerDashboard />} />
            <Route path='/publicar' element={<JobPostingForm />} />
            <Route path='/gerenciar' element={<ManageJobs />} />
            <Route path='/candidatos' element={<ApplicationViewer />} />
            <Route path='/perfil-empresa' element={<EmployerProfilePage />} />
          </Route>

          {/* Catch all routes */}
          <Route path='*' element={<Navigate to="/" replace />} />
        </Routes>
      </Router>

      <Toaster
        toastOptions={{
          className: "",
          style: {
            fontSize: "13px"
          }
        }}
      />
    </AuthProvider>
  )
}

export default App