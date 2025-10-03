import { useState } from 'react';
import { allCases } from '../data/mockData';
import type { School } from '../data/mockData';
import './Login.css';

interface LoginProps {
    onLogin: (user: School) => void;
}

const Login = ({ onLogin }: LoginProps) => {
    const [email, setEmail] = useState('');
    const [isLoading, setIsLoading] = useState(false);

    const userMap: { [key: string]: School } = {
        'santos.dumont@escola.gov.br': allCases.case1,
        'tiradentes@escola.gov.br': allCases.case2,
        'instituto@tecnologico.edu.br': allCases.case3
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!email) return;

        setIsLoading(true);
        
        // Simulate login delay
        setTimeout(() => {
            const user = userMap[email.toLowerCase()] || allCases.case1;
            onLogin(user);
            setIsLoading(false);
        }, 1500);
    };

    return (
        <div className="login-page">
            <div className="login-container">
                <div className="login-header">
                    <h1>LuminIA</h1>
                    <p>Sistema de Gestão de Energia Inteligente</p>
                </div>

                <form onSubmit={handleSubmit} className="login-form">
                    <div className="form-group">
                        <label htmlFor="email">Email institucional:</label>
                        <input
                            type="email"
                            id="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            placeholder="Digite seu email"
                            required
                            disabled={isLoading}
                        />
                    </div>

                    <button type="submit" className="login-button" disabled={isLoading || !email}>
                        {isLoading ? 'Entrando...' : 'Entrar'}
                    </button>
                </form>

                <div className="demo-accounts">
                    <h3>Contas de demonstração:</h3>
                    <div className="demo-list">
                        <button 
                            type="button"
                            onClick={() => setEmail('santos.dumont@escola.gov.br')}
                            className="demo-account"
                        >
                            santos.dumont@escola.gov.br
                            <span>Escola Municipal Santos Dumont (Baixa tensão)</span>
                        </button>
                        <button 
                            type="button"
                            onClick={() => setEmail('tiradentes@escola.gov.br')}
                            className="demo-account"
                        >
                            tiradentes@escola.gov.br
                            <span>Colégio Estadual Tiradentes (Sem capital)</span>
                        </button>
                        <button 
                            type="button"
                            onClick={() => setEmail('instituto@tecnologico.edu.br')}
                            className="demo-account"
                        >
                            instituto@tecnologico.edu.br
                            <span>Instituto Tecnológico BH (Média tensão)</span>
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Login;
