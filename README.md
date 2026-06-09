# MetanoBR

Inteligência orbital contra o metano. Aplicativo mobile, em React Native com Expo, que detecta
vazamentos de metano por satélite e converte cada pluma detectada em uma decisão acionável, com
retorno ambiental e financeiro mensurável.

![Expo SDK](https://img.shields.io/badge/Expo_SDK-54-000020)
![React Native](https://img.shields.io/badge/React_Native-0.81-20232A)
![React](https://img.shields.io/badge/React-19-149ECA)
![TypeScript](https://img.shields.io/badge/TypeScript-strict-3178C6)
![Plataformas](https://img.shields.io/badge/Plataformas-Android%20e%20iOS-2F7D4F)

Projeto desenvolvido para a FIAP Global Solution 2026.1 — tema de indústria espacial aplicada ao
monitoramento ambiental do Brasil.

---

## Sumário

1. [Visão geral](#visao-geral)
2. [Arquitetura de quatro camadas](#arquitetura-de-quatro-camadas)
3. [Perfis de usuário](#perfis-de-usuario)
4. [Alinhamento com os ODS da ONU](#alinhamento-com-os-ods-da-onu)
5. [Telas](#telas)
6. [Identidade visual](#identidade-visual)
7. [Arquitetura técnica](#arquitetura-tecnica)
8. [Integração com o backend e modo de demonstração](#integracao-com-o-backend-e-modo-de-demonstracao)
9. [Estrutura de pastas](#estrutura-de-pastas)
10. [Como executar](#como-executar)
11. [Stack tecnológica](#stack-tecnologica)
12. [Requisitos atendidos](#requisitos-atendidos)
13. [Fontes científicas](#fontes-cientificas)
14. [Equipe](#equipe)

---

## Visão geral

O metano (CH4) possui potencial de aquecimento global aproximadamente 80 vezes superior ao do CO2
nos primeiros 20 anos após a emissão. O Brasil está entre os maiores emissores mundiais, porém a
fiscalização tradicional é lenta, pontual e de alto custo operacional.

O MetanoBR fecha o ciclo que vai da observação orbital até o plano de ação executável, organizando a
informação em quatro camadas encadeadas: detecção, identificação da fonte, prescrição de medidas e
verificação de impacto. O resultado é uma ferramenta que transforma um dado técnico de satélite em
uma decisão de gestão, com custo, prazo de retorno e potencial de crédito de carbono associados.

---

## Arquitetura de quatro camadas

| Camada        | Função | Origem dos dados |
| ------------- | ------ | ---------------- |
| 1. Detecção   | Identifica plumas de CH4 por satélite (Sentinel-5P / TROPOMI), com concentração, taxa de emissão e índice de confiança. | Backend ou demonstração |
| 2. Identificação | Cruza a pluma com bases geoespaciais públicas para inferir a fonte provável (aterro, refino, rebanho, mineração, emissão urbana). | Backend ou demonstração |
| 3. Prescrição | Gera um plano de ação com custo estimado, redução esperada, payback, fornecedores e linha de crédito. | Demonstração |
| 4. Verificação | Certifica o tCO2e evitado e o valor em créditos de carbono após a reavaliação satelital. | Demonstração |

---

## Perfis de usuário

O painel se adapta ao perfil selecionado no onboarding, ajustando saudação e foco de análise:

- Prefeito ou prefeita — gestão municipal, com ênfase em aterros sanitários e biogás.
- Pecuarista — produção rural, com ênfase em emissões entéricas e no Plano ABC+.
- Refinaria — óleo e gás, com ênfase em detecção de vazamentos pelo protocolo LDAR.
- Governo ou auditor — fiscalização independente, com visão nacional do território.

---

## Alinhamento com os ODS da ONU

- ODS 7 — Energia limpa e acessível (biogás e recuperação de gás).
- ODS 11 — Cidades e comunidades sustentáveis (aterros e saneamento).
- ODS 12 — Consumo e produção responsáveis (LDAR e eficiência).
- ODS 13 — Ação contra a mudança global do clima (redução de CH4).

---

## Telas

### Visão geral do app

O MetanoBR foi desenhado para que um gestor consiga sair da visão nacional para o incidente específico em poucos toques, mantendo sempre à vista o impacto ambiental e financeiro de cada decisão.

| Apresentação | Dashboard e visão geral |
| --- | --- |
| <img width="220" alt="Onboarding e seleção de perfil" src="https://github.com/user-attachments/assets/5a3d0f94-8e86-4ea9-865b-6a2ede0bf7cd" /> | <img width="220" alt="Dashboard com indicadores e mapa" src="https://github.com/user-attachments/assets/5383a952-4ff6-4555-b455-72d005898224" /> |

| Lista de incidentes | Detalhe do incidente |
| --- | --- |
| <img width="220" alt="Lista de incidentes priorizados por severidade" src="https://github.com/user-attachments/assets/fed2b8ff-424b-4b7c-bb5a-a2812fdd3a22" /> | <img width="220" alt="Detalhe do incidente com plano de ação" src="https://github.com/user-attachments/assets/7bb1eacb-2f12-4656-a7b7-2a35d1bf69fd" /> |

| Lista de satélites | Ajustes e detalhes  |
| --- | --- |
| <img width="220" alt="Formulário de novo incidente com validação" src="https://github.com/user-attachments/assets/1ba03314-394e-44b9-954e-3659f10a35de" /> | <img width="220" alt="Lista de certificados e tCO2e evitado" src="https://github.com/user-attachments/assets/aa6d706a-b228-43f0-a3cd-eae8b6dfeb33" /> |

---

## Identidade visual

O aplicativo adota um sistema de design minimalista e neutro:

- Base cromática em preto, branco e tons de cinza.
- Verde como único acento de marca (verde escuro no tema claro e verde mais vivo no tema escuro).
- Vermelho reservado exclusivamente para sinalização de alertas críticos.
- Mapa do Brasil renderizado em SVG, em escala de cinza, com destaque vermelho para os focos mais graves.
- Tipografia compacta, cantos discretos e superfícies planas apoiadas em bordas finas.
- Suporte completo a tema claro e escuro, controlado por tokens centrais de cor, tipografia e espaçamento.
  
---

## Arquitetura tecnica

- Navegacao baseada em arquivos com Expo Router (abas, pilha e rota dinamica `[id]`).
- Camada de estado por Context API, com tres contextos independentes: tema, usuario e dados.
- Camada de servicos isolada (`services/`), responsavel por requisicoes HTTP, normalizacao de dados e estrategia de fallback.
- Persistencia local com AsyncStorage (tema, perfil, conclusao do onboarding, cache de dados e fila offline).
- Tipagem estatica em TypeScript no modo `strict` em todo o codigo.
- Tema central que dirige a aparencia de todos os componentes a partir de um unico conjunto de tokens.

### Fluxo de dados

1. Na inicializacao, o aplicativo exibe imediatamente os dados em cache, quando existentes.
2. Em paralelo, dispara as requisicoes ao backend para atualizar as informacoes.
3. O resultado e persistido em cache para o proximo carregamento.
4. A acao de puxar para atualizar repete o ciclo sob demanda.

---

## Integracao com o backend e modo de demonstracao

O aplicativo tenta consumir os endpoints REST do backend de forma automatica, na inicializacao e a
cada atualizacao manual. Toda requisicao possui tempo limite de 8 segundos e tratamento de erro. Se o
backend estiver indisponivel — por ausencia de conexao, tempo esgotado ou resposta invalida — os
servicos recorrem de maneira transparente aos dados de demonstracao, sem qualquer intervencao do
usuario.

Pontos importantes deste comportamento:

- Nao existe tela de configuracao de backend nem de limpeza de cache. A decisao entre dados reais e
  dados de demonstracao e tomada automaticamente em tempo de execucao.
- Quando os dados de demonstracao estao em uso, um selo de "Modo demonstracao" e exibido no cabecalho.
- O conjunto de demonstracao contem 15 incidentes, 4 perfis e 5 certificados, suficientes para uma
  apresentacao completa de ponta a ponta.
- Incidentes criados sem conexao sao armazenados em uma fila de pendentes no AsyncStorage para
  sincronizacao futura.

Para apontar o aplicativo a um backend real, ajuste a constante `DEFAULT_BASE_URL` em
`services/api.ts`. No dispositivo fisico (Expo Go), utilize o IP da maquina que hospeda o backend na
mesma rede Wi-Fi; nao utilize `localhost`, pois no aparelho ele resolve para o proprio dispositivo.
Exemplo: `http://192.168.0.10:8080/api/v1`.

Endpoints consumidos (prefixo `/api/v1`):

```
GET    /incident/list
GET    /incident/search/{id}
POST   /incident/register
PATCH  /incident/{id}
DELETE /incident/{id}
GET    /satellite/list
POST   /satellite/register
POST   /satellite/status/{id}
```

---

## Estrutura de pastas

```
metanobr/
├── app/                      # Rotas (Expo Router)
│   ├── _layout.tsx           # Provedores de contexto e pilha raiz
│   ├── index.tsx             # Roteamento inicial: onboarding ou painel
│   ├── onboarding.tsx        # Carrossel de apresentacao e selecao de perfil
│   ├── novo-incidente.tsx
│   ├── certificados.tsx
│   ├── incidente/[id].tsx    # Detalhe (rota dinamica)
│   └── (tabs)/               # Navegacao por abas
│       ├── _layout.tsx
│       ├── dashboard.tsx
│       ├── incidentes.tsx
│       ├── satelites.tsx
│       └── configuracoes.tsx
├── components/               # Componentes reutilizaveis (inclui o mapa BrazilHeatMap)
├── contexts/                 # ThemeContext, UserContext e DataContext
├── services/                 # Cliente HTTP com timeout e servicos de incidentes e satelites
├── data/                     # Dados de demonstracao: incidentes, planos, certificados e personas
├── theme/                    # Tokens de cores, tipografia e espacamento
├── types/                    # Definicoes de tipos TypeScript
├── utils/                    # Formatadores (pt-BR) e validadores
└── metro.config.js           # Alias react-native-linear-gradient para expo-linear-gradient
```

---

## Como executar

### Pre-requisitos

- Node.js LTS instalado.
- Aplicativo Expo Go no dispositivo fisico, ou um emulador Android ou iOS.
- Dispositivo e computador na mesma rede Wi-Fi quando utilizar o Expo Go.

### Passos

```bash
# 1. Instalar as dependencias
npm install

# 2. Iniciar o servidor de desenvolvimento
npx expo start
```

Em seguida, leia o QR Code com o Expo Go no Android, ou com a camera no iOS. O aplicativo inicia em
modo de demonstracao caso nenhum backend esteja acessivel, garantindo execucao imediata.

---

## Stack tecnologica

- Expo SDK 54, React Native 0.81 e React 19 (Nova Arquitetura, com Fabric).
- Expo Router para navegacao baseada em arquivos.
- TypeScript em modo `strict`.
- Context API para gerenciamento de estado.
- AsyncStorage para persistencia local.
- react-native-gifted-charts para os graficos do painel.
- react-native-svg para o mapa monocromatico do Brasil.
- react-native-reanimated para animacoes de entrada.
- expo-linear-gradient como dependencia indireta de react-native-gifted-charts, resolvida pelo alias
  configurado em `metro.config.js` para compatibilidade com o Expo Go.
- @expo/vector-icons (Ionicons) para iconografia.

---

## Requisitos atendidos

- Expo Router com abas, pilha e rota dinamica `[id]`.
- Uso de `useState` e `useEffect` nas telas.
- Tres contextos com Context API (tema, usuario e dados).
- Leitura e escrita em AsyncStorage.
- Formularios com validacao (novo incidente e novo satelite).
- Dois paineis com graficos reais (distribuicao, tendencia e severidade).
- Componentizacao e tipagem completa em TypeScript.
- Integracao com backend real e fallback automatico para dados de demonstracao.
- Tema claro e escuro a partir de tema central.
- Animacoes com Reanimated.
- Identidade visual consistente e minimalista.
- Ausencia de erros criticos no console.

---

## Fontes cientificas

- Sentinel-5P / TROPOMI — ESA e Copernicus.
- IPCC AR6 WG3 (2022) — Energy Systems e Waste.
- OGMP 2.0 — UNEP, protocolo de reporte de metano.
- Embrapa e Plano ABC+ (BNDES) — agricultura de baixo carbono.

Os dados das camadas de prescricao e verificacao sao demonstrativos e baseados nessas referencias.

---

## Equipe

FIAP Global Solution 2026.1.

| Nome | RM |
| ---- | -- |
| Leonardo Rocha Scarpitta | RM555460 |
| Gustavo Morais Ildefonso | RM554972 |
| Murilo Justi Rodrigues | RM554512 |
| Vitor Alves Titus Eskes | RM555137 |
