import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { UserProvider, useUser } from './context/UserContext';
import Header from './components/Header';
import Footer from './components/Footer';
import Dashboard from './pages/Dashboard';
import SolutionPage from './pages/SolutionPage';
import Login from './pages/Login';
import './App.css';

function AppContent() {
    const { currentUser, setCurrentUser, isAuthenticated } = useUser();

    if (!isAuthenticated) {
        return <Login onLogin={setCurrentUser} />;
    }

    // Extract admin name and school from current user
    const getUserDisplay = () => {
        if (currentUser?.name.includes('Santos Dumont')) {
            return 'Maria Silva | Escola Municipal Santos Dumont';
        }
        if (currentUser?.name.includes('Tiradentes')) {
            return 'João Santos | Colégio Estadual Tiradentes';
        }
        if (currentUser?.name.includes('Tecnológico')) {
            return 'Dr. Carlos Mendes | Instituto Tecnológico de BH';
        }
        return 'Usuário';
    };

    return (
        <Router>
            <div className="app">
                <Header userName={getUserDisplay()} />
                <main className="main-content">
                    <Routes>
                        <Route path="/" element={<Dashboard />} />
                        <Route path="/solucao" element={<SolutionPage />} />
                    </Routes>
                </main>
                <Footer />
            </div>
        </Router>
    );
}

function App() {
    return (
        <UserProvider>
            <AppContent />
        </UserProvider>
    );
}

export default App;
