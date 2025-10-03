export interface EnergyBill {
    month: string;
    year: number;
    consumptionKwh: number;
    totalCostReais: string;
}

export interface Device {
    id: string;
    name: string;
    avgKwhProfile: number;
    dailyConsumptionKwh: number;
    monthlyConsumptionKwh: number;
    imagePath: string;
}

export interface ElectricalInstallation {
    voltage: '220V' | '110V' | 'Trifásico 220V' | 'Trifásico 380V';
    tensionLevel: 'Baixa tensão' | 'Média tensão';
    powerDemandKw?: number;
}

export interface School {
    id: string;
    name: string;
    energyBillHistory: EnergyBill[];
    monitoredDevices: Device[];
    electricalInstallation: ElectricalInstallation;
}

// Case 1: Baixa tensão school (suitable for rooftop solar)
export const case1School: School = {
    id: 'escola-santos-dumont',
    name: 'Escola Municipal Santos Dumont',
    energyBillHistory: [
        { month: 'Janeiro', year: 2024, consumptionKwh: 15000, totalCostReais: 'R$15.245,00' },
        { month: 'Fevereiro', year: 2024, consumptionKwh: 14500, totalCostReais: 'R$14.790,00' },
        { month: 'Março', year: 2024, consumptionKwh: 15200, totalCostReais: 'R$15.456,00' },
        { month: 'Abril', year: 2024, consumptionKwh: 14800, totalCostReais: 'R$15.024,00' },
        { month: 'Maio', year: 2024, consumptionKwh: 15100, totalCostReais: 'R$15.351,00' },
        { month: 'Junho', year: 2024, consumptionKwh: 14900, totalCostReais: 'R$15.149,00' },
        { month: 'Julho', year: 2024, consumptionKwh: 15300, totalCostReais: 'R$15.555,00' },
        { month: 'Agosto', year: 2024, consumptionKwh: 15000, totalCostReais: 'R$15.250,00' },
        { month: 'Setembro', year: 2024, consumptionKwh: 14700, totalCostReais: 'R$14.917,00' },
        { month: 'Outubro', year: 2024, consumptionKwh: 15050, totalCostReais: 'R$15.301,00' },
    ],
    monitoredDevices: [
        {
            id: 'ac-sala-12h',
            name: 'AC Sala 12H',
            avgKwhProfile: 3.2,
            dailyConsumptionKwh: 28,
            monthlyConsumptionKwh: 560, // Used only on school days
            imagePath: '/ar condicionado.png'
        },
        {
            id: 'ac-diretoria',
            name: 'AC Diretoria',
            avgKwhProfile: 2.8,
            dailyConsumptionKwh: 22,
            monthlyConsumptionKwh: 660, // Used every day
            imagePath: '/ar condicionado.png'
        },
        {
            id: 'projetor-auditorio',
            name: 'Projetor Auditório',
            avgKwhProfile: 0.8,
            dailyConsumptionKwh: 4,
            monthlyConsumptionKwh: 45, // Used only for events
            imagePath: '/projetor.png'
        },
        {
            id: 'quadro-digital-sala-8a',
            name: 'Quadro Digital Sala 8A',
            avgKwhProfile: 0.6,
            dailyConsumptionKwh: 5,
            monthlyConsumptionKwh: 100,
            imagePath: '/quadro-digital.png'
        },
        {
            id: 'freezer-cantina-001',
            name: 'Freezer Cantina 001',
            avgKwhProfile: 2.1,
            dailyConsumptionKwh: 18,
            monthlyConsumptionKwh: 540, // Runs 24/7
            imagePath: '/freezer.png'
        },
        {
            id: 'forno-eletrico-cozinha',
            name: 'Forno Elétrico Cozinha',
            avgKwhProfile: 4.5,
            dailyConsumptionKwh: 35,
            monthlyConsumptionKwh: 420, // High daily usage but only school days
            imagePath: '/microondas.png'
        },
        {
            id: 'bomba-agua-principal',
            name: 'Bomba D\'água Principal',
            avgKwhProfile: 1.8,
            dailyConsumptionKwh: 12,
            monthlyConsumptionKwh: 360,
            imagePath: '/bomba.png'
        },
        {
            id: 'iluminacao-quadra',
            name: 'Iluminação Quadra Esportiva',
            avgKwhProfile: 2.4,
            dailyConsumptionKwh: 8,
            monthlyConsumptionKwh: 120, // Used only for evening events
            imagePath: '/Iluminacao.png'
        },
        {
            id: 'servidor-laboratorio',
            name: 'Servidor Laboratório Informática',
            avgKwhProfile: 1.2,
            dailyConsumptionKwh: 29,
            monthlyConsumptionKwh: 870, // Runs 24/7
            imagePath: '/server.png'
        },
        {
            id: 'ventilador-sala-professores',
            name: 'Ventilador Sala Professores',
            avgKwhProfile: 0.3,
            dailyConsumptionKwh: 6,
            monthlyConsumptionKwh: 90,
            imagePath: '/ventilador.png'
        }
    ],
    electricalInstallation: {
        voltage: '220V',
        tensionLevel: 'Baixa tensão'
    }
};

// Case 2: School without capital (suitable for fazenda solar)
export const case2School: School = {
    id: 'escola-tiradentes',
    name: 'Colégio Estadual Tiradentes',
    energyBillHistory: [
        { month: 'Janeiro', year: 2024, consumptionKwh: 15500, totalCostReais: 'R$15.545,00' },
        { month: 'Fevereiro', year: 2024, consumptionKwh: 14200, totalCostReais: 'R$14.442,00' },
        { month: 'Março', year: 2024, consumptionKwh: 15800, totalCostReais: 'R$15.898,00' },
        { month: 'Abril', year: 2024, consumptionKwh: 14600, totalCostReais: 'R$14.846,00' },
        { month: 'Maio', year: 2024, consumptionKwh: 15200, totalCostReais: 'R$15.456,00' },
        { month: 'Junho', year: 2024, consumptionKwh: 14800, totalCostReais: 'R$15.024,00' },
        { month: 'Julho', year: 2024, consumptionKwh: 15400, totalCostReais: 'R$15.656,00' },
        { month: 'Agosto', year: 2024, consumptionKwh: 15100, totalCostReais: 'R$15.351,00' },
        { month: 'Setembro', year: 2024, consumptionKwh: 14900, totalCostReais: 'R$15.149,00' },
        { month: 'Outubro', year: 2024, consumptionKwh: 15000, totalCostReais: 'R$15.250,00' },
    ],
    monitoredDevices: [
        {
            id: 'freezer-bloco-a',
            name: 'Freezer Industrial Bloco A',
            avgKwhProfile: 12.5,
            dailyConsumptionKwh: 85,
            monthlyConsumptionKwh: 1700, // Only weekdays
            imagePath: '/freezer.png'
        },
        {
            id: 'ac-biblioteca',
            name: 'AC Central Biblioteca',
            avgKwhProfile: 4.2,
            dailyConsumptionKwh: 32,
            monthlyConsumptionKwh: 960, // Extended hours
            imagePath: '/ar condicionado.png'
        },
        {
            id: 'pc-sala-info-15',
            name: 'PC 15 - Sala Informática',
            avgKwhProfile: 0.4,
            dailyConsumptionKwh: 3,
            monthlyConsumptionKwh: 60,
            imagePath: '/computador.png'
        },
        {
            id: 'quadro-digital-sala-203',
            name: 'Quadro Digital Sala 203',
            avgKwhProfile: 0.8,
            dailyConsumptionKwh: 6,
            monthlyConsumptionKwh: 120,
            imagePath: '/quadro-digital.png'
        },
        {
            id: 'bebedouro-corredor-b2',
            name: 'Bebedouro Corredor B2',
            avgKwhProfile: 1.1,
            dailyConsumptionKwh: 8,
            monthlyConsumptionKwh: 240,
            imagePath: '/bebedouro.png'
        },
        {
            id: 'mesa-som-auditorio',
            name: 'Mesa de Som Auditório',
            avgKwhProfile: 0.9,
            dailyConsumptionKwh: 3,
            monthlyConsumptionKwh: 30, // Event usage only
            imagePath: '/mesa-de-som.png'
        },
        {
            id: 'microscópio-lab-biologia',
            name: 'Microscópio Lab. Biologia',
            avgKwhProfile: 0.2,
            dailyConsumptionKwh: 1,
            monthlyConsumptionKwh: 15,
            imagePath: '/microscopio.png'
        },
        {
            id: 'impressora-3d-maker',
            name: 'Impressora 3D Maker Space',
            avgKwhProfile: 1.8,
            dailyConsumptionKwh: 14,
            monthlyConsumptionKwh: 168, // Project-based usage
            imagePath: '/impressora.png'
        },
        {
            id: 'forno-microondas-professores',
            name: 'Microondas Sala Professores',
            avgKwhProfile: 1.2,
            dailyConsumptionKwh: 4,
            monthlyConsumptionKwh: 80,
            imagePath: '/microondas.png'
        },
        {
            id: 'projetor-sala-301',
            name: 'Projetor Sala 301',
            avgKwhProfile: 0.6,
            dailyConsumptionKwh: 5,
            monthlyConsumptionKwh: 75,
            imagePath: '/projetor.png'
        }
    ],
    electricalInstallation: {
        voltage: '220V',
        tensionLevel: 'Baixa tensão'
    }
};

// Case 3: Média tensão school (suitable for mercado livre)
export const case3School: School = {
    id: 'instituto-tecnologico',
    name: 'Instituto Tecnológico de Belo Horizonte',
    energyBillHistory: [
        { month: 'Janeiro', year: 2024, consumptionKwh: 82000, totalCostReais: 'R$82.460,00' },
        { month: 'Fevereiro', year: 2024, consumptionKwh: 78500, totalCostReais: 'R$78.955,00' },
        { month: 'Março', year: 2024, consumptionKwh: 84200, totalCostReais: 'R$84.686,00' },
        { month: 'Abril', year: 2024, consumptionKwh: 79800, totalCostReais: 'R$80.274,00' },
        { month: 'Maio', year: 2024, consumptionKwh: 81500, totalCostReais: 'R$81.945,00' },
        { month: 'Junho', year: 2024, consumptionKwh: 80200, totalCostReais: 'R$80.601,00' },
        { month: 'Julho', year: 2024, consumptionKwh: 83100, totalCostReais: 'R$83.573,00' },
        { month: 'Agosto', year: 2024, consumptionKwh: 81800, totalCostReais: 'R$82.247,00' },
        { month: 'Setembro', year: 2024, consumptionKwh: 80500, totalCostReais: 'R$80.915,00' },
        { month: 'Outubro', year: 2024, consumptionKwh: 82300, totalCostReais: 'R$82.762,00' },
    ],
    monitoredDevices: [
        {
            id: 'servidor-rack-datacenter-a1',
            name: 'Servidor Rack A1 Datacenter',
            avgKwhProfile: 8.2,
            dailyConsumptionKwh: 197,
            monthlyConsumptionKwh: 5910, // 24/7 operation
            imagePath: '/server.png'
        },
        {
            id: 'freezer-principal-bloco-c',
            name: 'Freezer Industrial Principal Bloco C',
            avgKwhProfile: 45.0,
            dailyConsumptionKwh: 380,
            monthlyConsumptionKwh: 7600, // Only business hours
            imagePath: '/freezer.png'
        },
        {
            id: 'torno-cnc-lab-mecanica',
            name: 'Torno CNC Lab. Mecânica',
            avgKwhProfile: 15.5,
            dailyConsumptionKwh: 62,
            monthlyConsumptionKwh: 620, // Project-based usage
            imagePath: '/torno.png'
        },
        {
            id: 'elevador-torre-norte',
            name: 'Elevador Torre Norte',
            avgKwhProfile: 8.8,
            dailyConsumptionKwh: 75,
            monthlyConsumptionKwh: 1500, // Business hours only
            imagePath: '/elevador.png'
        },
        {
            id: 'reator-nuclear-simulacao',
            name: 'Simulador Reator Nuclear',
            avgKwhProfile: 22.1,
            dailyConsumptionKwh: 88,
            monthlyConsumptionKwh: 880, // Class-based usage
            imagePath: '/simulador.png'
        },
        {
            id: 'sistema-som-auditorio-central',
            name: 'Sistema Som Auditório Central',
            avgKwhProfile: 3.2,
            dailyConsumptionKwh: 12,
            monthlyConsumptionKwh: 120, // Event-based usage
            imagePath: '/mesa-de-som.png'
        },
        {
            id: 'bomba-recirculacao-piscina-olimpica',
            name: 'Bomba Piscina Olímpica',
            avgKwhProfile: 6.5,
            dailyConsumptionKwh: 156,
            monthlyConsumptionKwh: 4680, // 24/7 operation
            imagePath: '/bomba.png'
        },
        {
            id: 'microscópio-eletronico-varredura',
            name: 'Microscópio Eletrônico Varredura',
            avgKwhProfile: 12.8,
            dailyConsumptionKwh: 25,
            monthlyConsumptionKwh: 200, // Research-based usage
            imagePath: '/microscopio.png'
        },
        {
            id: 'ups-datacenter-backup',
            name: 'UPS Datacenter Backup',
            avgKwhProfile: 4.2,
            dailyConsumptionKwh: 101,
            monthlyConsumptionKwh: 3030, // 24/7 standby
            imagePath: '/server.png'
        },
        {
            id: 'forno-metalurgia-alta-temp',
            name: 'Forno Metalurgia 1800°C',
            avgKwhProfile: 35.5,
            dailyConsumptionKwh: 142,
            monthlyConsumptionKwh: 1420, // Experimental usage
            imagePath: '/microondas.png'
        }
    ],
    electricalInstallation: {
        voltage: 'Trifásico 380V',
        tensionLevel: 'Média tensão',
        powerDemandKw: 650
    }
};

// Default mocked user (Case 1)
export const mockedUser: School = case1School;

// Export all cases for solution generation
export const allCases = {
    case1: case1School,
    case2: case2School,
    case3: case3School
};
