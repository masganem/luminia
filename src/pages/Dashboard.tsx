import { useNavigate } from 'react-router-dom';
import { useState, useMemo } from 'react';
import { useUser } from '../context/UserContext';
import MonthlyForecast from '../components/MonthlyForecast';
import './Dashboard.css';

const Dashboard = () => {
    const navigate = useNavigate();
    const { currentUser } = useUser();
    const [sortBy, setSortBy] = useState<'today' | 'month' | 'alphabetic'>('today');
    
    const sortedDevices = useMemo(() => {
        if (!currentUser) return [];
        const devices = [...currentUser.monitoredDevices];
        
        switch (sortBy) {
            case 'today':
                return devices.sort((a, b) => b.dailyConsumptionKwh - a.dailyConsumptionKwh);
            case 'month':
                return devices.sort((a, b) => b.monthlyConsumptionKwh - a.monthlyConsumptionKwh);
            case 'alphabetic':
                return devices.sort((a, b) => a.name.localeCompare(b.name));
            default:
                return devices;
        }
    }, [sortBy, currentUser]);

    return (
        <div className="dashboard">
            <div className="cta-banner">
                <div className="cta-content">
                    <h2>Reduzir custos com IA</h2>
                    <p>Descubra como nossa inteligência artificial pode otimizar seu consumo de energia</p>
                    <button 
                        className="cta-button"
                        onClick={() => navigate('/solucao')}
                    >
                        Gerar Solução
                    </button>
                </div>
            </div>

            <div className="dashboard-content">
                <section className="devices-section">
                    <h3>Meus Dispositivos</h3>
                    <div className="sorting-options">
                        <select 
                            className="sort-select" 
                            value={sortBy} 
                            onChange={(e) => setSortBy(e.target.value as 'today' | 'month' | 'alphabetic')}
                        >
                            <option value="today">Maior uso (hoje)</option>
                            <option value="month">Maior uso (mês)</option>
                            <option value="alphabetic">Alfabético</option>
                        </select>
                    </div>
                    
                    <div className="devices-grid">
                        {sortedDevices.map((device) => (
                            <div key={device.id} className="device-card">
                                <div className="device-icon">
                                    <img 
                                        src={device.imagePath}
                                        alt={device.name}
                                        className="device-image"
                                    />
                                </div>
                                <div className="device-info">
                                    <h4 className="device-name">{device.name}</h4>
                                    <div className="device-consumption">
                                        <div className="consumption-item">
                                            <span className="consumption-label">Hoje:</span>
                                            <span className="consumption-value">{device.dailyConsumptionKwh} kWh</span>
                                        </div>
                                        <div className="consumption-item">
                                            <span className="consumption-label">Mês:</span>
                                            <span className="consumption-value">{device.monthlyConsumptionKwh} kWh</span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </section>

                <MonthlyForecast />
            </div>
        </div>
    );
};

export default Dashboard;
