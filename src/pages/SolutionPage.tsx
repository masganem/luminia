import { useState, useEffect } from 'react';
import { useUser } from '../context/UserContext';
import './SolutionPage.css';

interface SolutionRecommendation {
    type: 'solar' | 'fazenda' | 'mercado-livre';
    title: string;
    description: string;
    monthlySavings: string;
    yearlySavings: string;
    cost: string;
    payback?: string;
    benefits: string[];
}

const SolutionPage = () => {
    const { currentUser } = useUser();
    const [isLoading, setIsLoading] = useState(true);
    const [recommendation, setRecommendation] = useState<SolutionRecommendation | null>(null);

    const calculateAverageConsumption = () => {
        if (!currentUser) return 0;
        const totalKwh = currentUser.energyBillHistory.reduce((sum, bill) => sum + bill.consumptionKwh, 0);
        return Math.round(totalKwh / currentUser.energyBillHistory.length);
    };

    const calculateAverageCost = () => {
        if (!currentUser) return 'R$0,00';
        const totalCost = currentUser.energyBillHistory.reduce((sum, bill) => {
            const cost = parseFloat(bill.totalCostReais.replace('R$', '').replace('.', '').replace(',', '.'));
            return sum + cost;
        }, 0);
        const avgCost = totalCost / currentUser.energyBillHistory.length;
        return `R$${avgCost.toFixed(2).replace('.', ',').replace(/\B(?=(\d{3})+(?!\d))/g, '.')}`;
    };

    const generateRecommendation = (): SolutionRecommendation => {
        if (!currentUser) return {
            type: 'solar',
            title: 'Sem dados',
            description: 'Nenhum usuário selecionado',
            monthlySavings: 'R$0,00',
            yearlySavings: 'R$0,00',
            cost: 'R$0,00',
            benefits: []
        };
        
        const avgConsumption = calculateAverageConsumption();
        
        // Determine solution based on installation type and consumption
        if (currentUser.electricalInstallation.tensionLevel === 'Média tensão') {
            return {
                type: 'mercado-livre',
                title: 'Mercado Livre de Energia',
                description: 'Migração para o Mercado Livre de Energia com contratação de energia renovável certificada.',
                monthlySavings: 'R$27.000,00',
                yearlySavings: 'R$324.000,00',
                cost: 'Taxa de adesão: R$5.000,00',
                benefits: [
                    'Proteção contra variação de bandeiras tarifárias',
                    'Gestão de contrato de energia sob demanda',
                    'Possibilidade de contratar energia 100% renovável certificada',
                    'Redução imediata de custos sem investimento inicial'
                ]
            };
        } else if (avgConsumption >= 15000) {
            return {
                type: 'solar',
                title: 'Sistema Fotovoltaico no Telhado',
                description: 'Instalação de sistema solar de 120 kWp para reduzir drasticamente sua conta de energia.',
                monthlySavings: 'R$13.000,00',
                yearlySavings: 'R$156.000,00',
                cost: 'R$600.000,00',
                payback: '3,8 anos',
                benefits: [
                    'Conta praticamente zerada',
                    'Valorização patrimonial do imóvel',
                    'Redução de ~90 toneladas de CO₂/ano',
                    'Independência energética'
                ]
            };
        } else {
            return {
                type: 'fazenda',
                title: 'Fazenda Solar',
                description: 'Adesão a uma Fazenda Solar com desconto garantido na fatura sem investimento inicial.',
                monthlySavings: 'R$4.500,00',
                yearlySavings: 'R$54.000,00',
                cost: 'Zero investimento inicial',
                benefits: [
                    'Zero investimento inicial',
                    'Redução garantida de 30% na conta',
                    'Benefício ambiental sem propriedade do ativo',
                    'Flexibilidade contratual'
                ]
            };
        }
    };

    useEffect(() => {
        if (!currentUser) return;
        
        setIsLoading(true);
        // Simulate loading/analysis time
        const timer = setTimeout(() => {
            setRecommendation(generateRecommendation());
            setIsLoading(false);
        }, 3000);

        return () => clearTimeout(timer);
    }, [currentUser]);

    if (isLoading) {
        return (
            <div className="solution-page">
                <div className="loading-container">
                    <div className="loading-spinner"></div>
                    <h2>Analisando seus dados...</h2>
                    <p>Nossa IA está processando seu perfil de consumo para gerar a melhor solução personalizada</p>
                    <div className="loading-steps">
                        <div className="step active">✓ Analisando histórico de consumo</div>
                        <div className="step active">✓ Avaliando perfil de demanda</div>
                        <div className="step loading">⏳ Calculando economia potencial</div>
                        <div className="step">⏳ Gerando recomendação personalizada</div>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className="solution-page">
            <div className="solution-content">
                <section className="analysis-section">
                    <h2>Análise de Gastos</h2>
                    <div className="analysis-data">
                        <p className="analysis-intro">
                            Com base no seu histórico de consumo, identificamos seu perfil de demanda energética:
                        </p>
                        <div className="data-grid">
                            <div className="data-card">
                                <h4>Consumo Médio Mensal</h4>
                                <span className="value">{calculateAverageConsumption().toLocaleString()} kWh</span>
                            </div>
                            <div className="data-card">
                                <h4>Gasto Médio Mensal</h4>
                                <span className="value">{calculateAverageCost()}</span>
                            </div>
                            <div className="data-card">
                                <h4>Tipo de Instalação</h4>
                                <span className="value">{currentUser?.electricalInstallation.tensionLevel}</span>
                            </div>
                            <div className="data-card">
                                <h4>Voltagem</h4>
                                <span className="value">{currentUser?.electricalInstallation.voltage}</span>
                            </div>
                        </div>
                    </div>
                </section>

                {recommendation && (
                    <section className="recommendation-section">
                        <h2>Recomendação Personalizada</h2>
                        <div className="recommendation-card">
                            <h3>{recommendation.title}</h3>
                            <p className="recommendation-description">{recommendation.description}</p>
                            
                            <div className="savings-grid">
                                <div className="savings-card">
                                    <h4>Economia Mensal</h4>
                                    <span className="savings-value">{recommendation.monthlySavings}</span>
                                </div>
                                <div className="savings-card">
                                    <h4>Economia Anual</h4>
                                    <span className="savings-value">{recommendation.yearlySavings}</span>
                                </div>
                                <div className="savings-card">
                                    <h4>Investimento</h4>
                                    <span className="savings-value">{recommendation.cost}</span>
                                </div>
                                {recommendation.payback && (
                                    <div className="savings-card">
                                        <h4>Payback</h4>
                                        <span className="savings-value">{recommendation.payback}</span>
                                    </div>
                                )}
                            </div>

                            <div className="benefits-section">
                                <h4>Principais Benefícios:</h4>
                                <ul className="benefits-list">
                                    {recommendation.benefits.map((benefit, index) => (
                                        <li key={index}>{benefit}</li>
                                    ))}
                                </ul>
                            </div>

                            <div className="partners-cta">
                                <button className="partners-button">
                                    Ver Parceiros
                                </button>
                                <p className="partners-description">
                                    Encontre empresas especializadas para implementar sua solução energética
                                </p>
                            </div>
                        </div>
                    </section>
                )}
            </div>
        </div>
    );
};

export default SolutionPage;
