# LuminIA - Sistema de Monitoramento de Energia para Escolas

LuminIA é uma plataforma web de monitoramento e gestão de energia elétrica desenvolvida especialmente para instituições de ensino. O sistema permite que escolas acompanhem o consumo energético de seus dispositivos, recebam recomendações personalizadas para otimização e visualizem projeções de gastos futuros.

## Funcionalidades

### 🏠 Dashboard Principal
- Visão geral do consumo energético da instituição
- Lista detalhada de dispositivos monitorados (ar condicionado, computadores, servidores, iluminação, etc.)
- Informações de consumo diário e mensal em kWh e valores em R$
- Ordenação por nome, consumo diário, mensal ou custo

### 📊 Previsão de Gastos Mensais
- Gráfico interativo com projeção de gastos para os próximos 12 meses
- Análise sazonal adaptada ao tipo de instituição
- Valores personalizados baseados no perfil da escola

### 💡 Soluções Personalizadas
- Recomendações específicas baseadas no perfil da instituição
- Sistema de casos com soluções direcionadas:
  - **Escola Regular**: Foco em economia durante férias e otimização de ar condicionado
  - **Instituto de Pesquisa**: Estratégias para servidores e equipamentos especializados
  - **Escola Técnica**: Balanceamento entre laboratórios e salas convencionais

### 👤 Sistema de Usuários
- Login simulado com diferentes perfis de escolas
- Contexto de usuário mantido durante a sessão
- Dados e recomendações personalizados por instituição

## Como Executar

### Pré-requisitos
- Node.js (versão 16 ou superior)
- npm ou yarn

### Instalação e Execução

1. **Clone o repositório e instale as dependências:**
```bash
npm install
```

2. **Execute o servidor de desenvolvimento:**
```bash
npm run dev
```

3. **Acesse a aplicação:**
Abra seu navegador e vá para `http://localhost:5173`

### Usuários de Teste

Para testar diferentes cenários, use os seguintes emails no login:

- **ana.silva@escola-central.edu.br** - Escola Regular (Escola Central)
- **carlos.santos@pesquisa-avancada.edu.br** - Instituto de Pesquisa (Instituto de Pesquisa Avançada)
- **beatriz.costa@tecnico-industrial.edu.br** - Escola Técnica (Escola Técnica Industrial)

## Tecnologias Utilizadas

- **React 18** com **TypeScript**
- **Vite** para build e desenvolvimento
- **Chart.js** e **react-chartjs-2** para gráficos
- **React Router** para navegação
- **CSS3** para estilização
- **Context API** para gerenciamento de estado

## Estrutura do Projeto

```
src/
├── components/          # Componentes reutilizáveis
│   ├── Header.tsx       # Cabeçalho com navegação
│   ├── MonthlyForecast.tsx  # Gráfico de previsão mensal
│   └── *.css           # Estilos dos componentes
├── pages/              # Páginas principais
│   ├── Dashboard.tsx   # Página principal com dispositivos
│   ├── Solution.tsx    # Página de soluções personalizadas
│   └── Login.tsx       # Página de login
├── context/            # Gerenciamento de estado
│   └── UserContext.tsx # Contexto do usuário
├── data/               # Dados mockados
│   └── mockData.ts     # Dispositivos, escolas e casos
└── App.tsx             # Componente principal
```

## Scripts Disponíveis

- `npm run dev` - Inicia o servidor de desenvolvimento
- `npm run build` - Gera build de produção
- `npm run preview` - Visualiza o build de produção
- `npm run lint` - Executa o linter
