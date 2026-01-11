import React from 'react';
import { AuthProvider, useAuth } from './context/AuthContext';
import { Layout } from './components/Layout';
import { AuthPage } from './pages/Auth';
import { HomePage } from './pages/Home';

// Main Content Component to separate Context Provider from usage
const MainContent: React.FC = () => {
  const { user } = useAuth();

  return (
    <Layout>
      {user ? <HomePage /> : <AuthPage />}
    </Layout>
  );
};

const App: React.FC = () => {
  return (
    <AuthProvider>
      <MainContent />
    </AuthProvider>
  );
};

export default App;