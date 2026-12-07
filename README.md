<div align="center">
  <img src="public/assets/ury-logo.png" width="150" alt="Logo do Ury: Urano azul-esverdeado inclinado com anéis" />
  <h1>Ury · Seasons Atlas</h1>
  <p><strong>Um atlas interativo para as estações extremas de Urano.</strong></p>
  <p>
    <img src="https://img.shields.io/badge/vers%C3%A3o-1.0.0-9be8d2?style=for-the-badge" alt="Versão 1.0.0" />
    <img src="https://img.shields.io/badge/TypeScript-Vite-78a9ff?style=for-the-badge&logo=typescript&logoColor=white" alt="TypeScript e Vite" />
    <img src="https://img.shields.io/badge/licen%C3%A7a-MIT-a1e6cf?style=for-the-badge" alt="Licença MIT" />
  </p>
</div>

<p align="center">
  <img src="public/assets/ury-preview.png" alt="Tela do Ury Seasons Atlas mostrando a órbita de Urano, o ano orbital e a estação atual" width="100%" />
</p>

## Um planeta quase de lado

O **Ury** é um explorador sazonal de Urano. Percorra o ano do planeta, observe sua posição ao redor do Sol e acompanhe a passagem entre equinócios e solstícios. A experiência coloca em perspectiva uma das inclinações mais incomuns do Sistema Solar: o eixo de Urano está inclinado em cerca de 98°.

<p align="center">
  <img src="public/assets/ury-seasons-demo.gif" alt="Animação de Urano avançando pela órbita e pelas estações ao redor do Sol" width="720" />
</p>

## O que você pode explorar

- **Atlas orbital interativo:** percorra de 0 a 84 anos terrestres e acompanhe Urano em sua órbita.
- **Estações do hemisfério norte:** visualize primavera, verão, outono e inverno em quatro etapas didáticas.
- **Marcos astronômicos:** salte para os equinócios e solstícios.
- **Indicador sazonal de luz:** veja uma estimativa visual da mudança de iluminação no hemisfério norte.
- **Controles de percurso:** iniciar, pausar, reiniciar, escolher a velocidade e arrastar o controle de tempo.
- **Atalho de teclado:** pressione `Espaço` para iniciar ou pausar.
- **Layout adaptável:** interface ajustada para telas grandes e pequenas.

## Como ler o modelo

| Referência | Valor aproximado |
| --- | ---: |
| Inclinação axial | 97,77° |
| Uma volta ao redor do Sol | 84 anos terrestres |
| Duração de cada quarto da órbita | 21 anos terrestres |
| Períodos de dia ou noite polar | até 42 anos em algumas regiões |

O diagrama é uma representação educativa, não está em escala e simplifica a geometria das estações. A barra de luz é um indicador visual aproximado, não uma previsão de iluminação para uma localização específica. As etapas de 21 anos são uma divisão didática do ano orbital em quatro partes.

## Tecnologia

- **TypeScript** cuida do calendário, da simulação e dos controles.
- **Vite** empacota o app como uma aplicação estática leve.
- **SVG e CSS** desenham o mapa orbital e a interface.

## Executar localmente

Requer Node.js 18 ou superior.

```bash
git clone https://github.com/allyxzs/ury.git
cd ury
npm install
npm run dev
```

Gerar e visualizar a versão de produção:

```bash
npm run build
npm run preview
```

## Estrutura do projeto

```text
ury/
├── public/assets/       # Logo, prévia e GIF de demonstração
├── src/main.ts          # Calendário sazonal e interações
├── src/style.css        # Tema visual responsivo
├── index.html
└── package.json
```

## Referências astronômicas

- [NASA — Uranus: Facts](https://science.nasa.gov/uranus/facts/) — inclinação axial e período orbital.
- [NASA — Hubble Monitors Changing Weather and Seasons at Jupiter and Uranus](https://science.nasa.gov/missions/hubble/hubble-monitors-changing-weather-and-seasons-at-jupiter-and-uranus/) — consequências sazonais da inclinação de Urano e períodos prolongados sem luz solar em partes de um hemisfério.
- [NASA Space Place — What Is the Weather Like on Other Planets?](https://spaceplace.nasa.gov/weather-on-other-planets/en/) — contexto didático sobre as estações uranianas.

## Acessibilidade e privacidade

Os controles têm nomes acessíveis, aceitam uso por teclado e respeitam a configuração de movimento reduzido do sistema. O app roda no navegador sem conta, não envia dados pessoais e não usa ferramentas de análise.

## Licença

Este projeto é distribuído sob a licença [MIT](LICENSE).

<div align="center"><sub>Uma volta de cada vez, rumo ao azul. 🪐</sub></div>
