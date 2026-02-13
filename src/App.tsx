import { AuthProvider } from '@/contexts/AuthContext';
import { DataProvider } from '@/contexts/DataContext';
import { ProtectedRoute } from '@/components/ProtectedRoute';
import Dashboard from './components/SolarCommand/Dashboard';

function App() {
  return (
    <AuthProvider>
      <ProtectedRoute>
        <DataProvider>
          <Dashboard />
        </DataProvider>
      </ProtectedRoute>
    </AuthProvider>
  );
}

export default App;
