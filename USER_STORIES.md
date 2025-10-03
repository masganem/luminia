### User Stories and Requirements
# Energy Bill Management App (LuminIA)
This is a web service that receives (mocked) IOT data from (mocked) monitored electrical devices to (mock) produce analyses and solutions for energy saving.

### Technical requirements
- ~~Vite + React + Typescript~~
- ~~Code in english, user text in brazilian portuguese~~
- ~~Most of this project is simply mocked data. That said, that data needs to follow a certain structure:~~
    - ~~School (logged user)~~
        - ~~Name~~
        - ~~History of energy bills (kwh, total in R$)~~
        - ~~List of monitored electrical devices~~
            - ~~Device:~~
                - ~~name~~
                - ~~energy profile (avg. kWh)~~
                - ~~energy consumption (total kWh per day)~~
                - ~~energy consumption (total kWh per month)~~
        - ~~Electrical instalation details~~
            - ~~220/110v~~
            - ~~Média tensão/Baixa tensão~~

~~Save some mock data to a file with a constant "mockedUser".~~

### Always present
1. ~~Sticky header (burger menu, user name)~~
    - ~~Within the burger menu: my devices, generate solution~~
2. ~~Footer - Just a small text saying: "Empresa ficcional desenvolvida para a disciplina de Startups 2, DCC/UFMG@2025.2"~~

### Main Page (Dashboard)
0. ~~A CTA banner saying "Reduzir custos com IA"~~
    - ~~This leads the user to solution page~~
1. My devices: list of devices with custom sorting:
    - Highest usage (today)
    - Highest usage (all month)
    - Alphabetic

### Solution Page
A mock analysis of the user's data to provide an actual technical solution. The solution provided is either:
- implanting solar panels
- signing a contract with a "fazenda solar"
- buying energy from free energy market

The solution page starts with:
#### Spending analysis
- This brings up all the data to highlight the user's energy demand profile (how many kWh a month they need, on average).
- Cases are described in CASES.md. Each case has benefits and preconditions, so we need to generate THREE users each of which will fit each of these cases.
- After a loading screen (analyzing the client's data, big fat settimeout in our case), we go to:
#### Solution recommendation
A page highlighting the benefits of the solution, how much it would save in a month, how much it would save in a year, and how much it costs.

