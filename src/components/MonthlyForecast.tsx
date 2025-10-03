import {
    Chart as ChartJS,
    CategoryScale,
    LinearScale,
    PointElement,
    LineElement,
    Title,
    Tooltip,
    Legend,
    Filler
} from 'chart.js';
import { Line } from 'react-chartjs-2';
import { useUser } from '../context/UserContext';
import './MonthlyForecast.css';

ChartJS.register(
    CategoryScale,
    LinearScale,
    PointElement,
    LineElement,
    Title,
    Tooltip,
    Legend,
    Filler
);

const MonthlyForecast = () => {
    const { currentUser } = useUser();

    if (!currentUser) return null;

    // Generate mock forecast data based on current user's historical bills and school type
    const generateForecastData = () => {
        const historicalAvg = currentUser.energyBillHistory.reduce((sum, bill) => {
            const cost = parseFloat(bill.totalCostReais.replace('R$', '').replace('.', '').replace(',', '.'));
            return sum + cost;
        }, 0) / currentUser.energyBillHistory.length;

        const months = ['Nov', 'Dez', 'Jan', 'Fev', 'Mar', 'Abr', 'Mai', 'Jun'];
        
        // Different seasonal patterns based on school type
        const getSeasonalFactor = (monthIndex: number) => {
            const isResearchInstitute = currentUser.name.includes('Tecnológico');
            
            if (isResearchInstitute) {
                // Research institute: consistent operation year-round, slight increase in research seasons
                const researchFactors = [1.05, 1.0, 1.1, 1.08, 1.15, 1.12, 1.0, 0.95]; // Higher in Mar-May (research intensive)
                return researchFactors[monthIndex];
            } else {
                // Regular schools: lower during vacation periods, higher in summer
                const schoolFactors = [1.1, 0.7, 0.6, 0.65, 1.0, 1.15, 1.2, 1.1]; // Low Dec-Feb (vacation), high Apr-Jun (summer)
                return schoolFactors[monthIndex];
            }
        };

        const forecastData = months.map((_, index) => {
            const baseVariation = (Math.random() - 0.5) * 0.1; // ±5% random variation
            const seasonalFactor = getSeasonalFactor(index);
            return Math.round(historicalAvg * seasonalFactor * (1 + baseVariation));
        });

        return { months, data: forecastData };
    };

    const forecast = generateForecastData();

    const chartData = {
        labels: forecast.months,
        datasets: [
            {
                label: 'Previsão de Gastos (R$)',
                data: forecast.data,
                borderColor: '#10b981',
                backgroundColor: 'rgba(16, 185, 129, 0.1)',
                borderWidth: 3,
                fill: true,
                tension: 0.4,
                pointBackgroundColor: '#10b981',
                pointBorderColor: '#ffffff',
                pointBorderWidth: 2,
                pointRadius: 6,
                pointHoverRadius: 8,
            },
        ],
    };

    const options = {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
            legend: {
                display: false,
            },
            tooltip: {
                backgroundColor: 'rgba(0, 0, 0, 0.8)',
                titleColor: '#ffffff',
                bodyColor: '#ffffff',
                borderColor: '#10b981',
                borderWidth: 1,
                callbacks: {
                    label: function(context: any) {
                        return `R$ ${context.parsed.y.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}`;
                    }
                }
            },
        },
        scales: {
            y: {
                beginAtZero: false,
                grid: {
                    color: 'rgba(0, 0, 0, 0.1)',
                },
                ticks: {
                    color: '#64748b',
                    callback: function(value: any) {
                        return `R$ ${value.toLocaleString('pt-BR')}`;
                    }
                }
            },
            x: {
                grid: {
                    display: false,
                },
                ticks: {
                    color: '#64748b',
                }
            }
        },
    };

    const currentMonth = new Date().toLocaleString('pt-BR', { month: 'short' });
    const avgForecast = forecast.data.reduce((sum, val) => sum + val, 0) / forecast.data.length;
    const isResearchInstitute = currentUser.name.includes('Tecnológico');

    return (
        <section className="forecast-section">
            <div className="forecast-header">
                <h3>Previsão de Gastos - Próximos 8 Meses</h3>
                <div className="forecast-summary">
                    <div className="summary-item">
                        <span className="summary-label">Média Prevista:</span>
                        <span className="summary-value">R$ {avgForecast.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}</span>
                    </div>
                    <div className="summary-item">
                        <span className="summary-label">Próximo Mês:</span>
                        <span className="summary-value">R$ {forecast.data[0].toLocaleString('pt-BR', { minimumFractionDigits: 2 })}</span>
                    </div>
                </div>
            </div>
            
            <div className="chart-container">
                <Line data={chartData} options={options} />
            </div>
        </section>
    );
};

export default MonthlyForecast;
