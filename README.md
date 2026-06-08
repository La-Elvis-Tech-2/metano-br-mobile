# MetanoBR

Inteligencia orbital contra o metano. Aplicativo mobile, em React Native com Expo, que detecta
vazamentos de metano por satelite e converte cada pluma detectada em uma decisao acionavel, com
retorno ambiental e financeiro mensuravel.

![Expo SDK](https://img.shields.io/badge/Expo_SDK-54-000020)
![React Native](https://img.shields.io/badge/React_Native-0.81-20232A)
![React](https://img.shields.io/badge/React-19-149ECA)
![TypeScript](https://img.shields.io/badge/TypeScript-strict-3178C6)
![Plataformas](https://img.shields.io/badge/Plataformas-Android%20e%20iOS-2F7D4F)

Projeto desenvolvido para a FIAP Global Solution 2026.1 — tema de industria espacial aplicada ao
monitoramento ambiental do Brasil.

---

## Sumario

1. [Visao geral](#visao-geral)
2. [Arquitetura de quatro camadas](#arquitetura-de-quatro-camadas)
3. [Perfis de usuario](#perfis-de-usuario)
4. [Alinhamento com os ODS da ONU](#alinhamento-com-os-ods-da-onu)
5. [Telas](#telas)
6. [Identidade visual](#identidade-visual)
7. [Arquitetura tecnica](#arquitetura-tecnica)
8. [Integracao com o backend e modo de demonstracao](#integracao-com-o-backend-e-modo-de-demonstracao)
9. [Estrutura de pastas](#estrutura-de-pastas)
10. [Como executar](#como-executar)
11. [Stack tecnologica](#stack-tecnologica)
12. [Requisitos atendidos](#requisitos-atendidos)
13. [Fontes cientificas](#fontes-cientificas)
14. [Equipe](#equipe)

---

## Visao geral

O metano (CH4) possui potencial de aquecimento global aproximadamente 80 vezes superior ao do CO2
nos primeiros 20 anos apos a emissao. O Brasil esta entre os maiores emissores mundiais, porem a
fiscalizacao tradicional e lenta, pontual e de alto custo operacional.

O MetanoBR fecha o ciclo que vai da observacao orbital ate o plano de acao executavel, organizando a
informacao em quatro camadas encadeadas: deteccao, identificacao da fonte, prescricao de medidas e
verificacao de impacto. O resultado e uma ferramenta que transforma um dado tecnico de satelite em
uma decisao de gestao, com custo, prazo de retorno e potencial de credito de carbono associados.

---

## Arquitetura de quatro camadas

| Camada | Funcao | Origem dos dados |
| ------ | ------ | ---------------- |
| 1. Deteccao | Identifica plumas de CH4 por satelite (Sentinel-5P / TROPOMI), com concentracao, taxa de emissao e indice de confianca. | Backend ou demonstracao |
| 2. Identificacao | Cruza a pluma com bases geoespaciais publicas para inferir a fonte provavel (aterro, refino, rebanho, mineracao, emissao urbana). | Backend ou demonstracao |
| 3. Prescricao | Gera um plano de acao com custo estimado, reducao esperada, payback, fornecedores e linha de credito. | Demonstracao |
| 4. Verificacao | Certifica o tCO2e evitado e o valor em creditos de carbono apos a reverificacao satelital. | Demonstracao |

---

## Perfis de usuario

O painel se adapta ao perfil selecionado no onboarding, ajustando saudacao e foco de analise:

- Prefeito ou prefeita — gestao municipal, com enfase em aterros sanitarios e biogas.
- Pecuarista — producao rural, com enfase em emissoes entericas e no Plano ABC+.
- Refinaria — oleo e gas, com enfase em deteccao de vazamentos pelo protocolo LDAR.
- Governo ou auditor — fiscalizacao independente, com visao nacional do territorio.

---

## Alinhamento com os ODS da ONU

- ODS 7 — Energia limpa e acessivel (biogas e recuperacao de gas).
- ODS 11 — Cidades e comunidades sustentaveis (aterros e saneamento).
- ODS 12 — Consumo e producao responsaveis (LDAR e eficiencia).
- ODS 13 — Acao contra a mudanca global do clima (reducao de CH4).

---

## Telas

1. Onboarding — apresentacao em carrossel horizontal com a proposta da solucao, as quatro camadas e a selecao de perfil.
2. Painel — mapa monocromatico do Brasil destacando as areas mais criticas em vermelho, indicadores principais e tres graficos (distribuicao por fonte, tendencia de concentracao e severidade).
3. Incidentes — lista com busca textual, filtros por fonte, ordenacao e acao flutuante para registrar nova deteccao.
4. Detalhe do incidente — as quatro camadas completas e a marcacao de falso positivo.
5. Novo incidente — formulario validado, com persistencia local em fila de pendentes quando offline.
6. Satelites — constelacao de monitoramento, com ativacao, desativacao e registro de novos sensores.
7. Certificados — carteira da camada de verificacao, com tCO2e evitado e valor em creditos.
8. Ajustes — tema claro ou escuro, perfil e persona, e informacoes do aplicativo (ODS, fontes cientificas e equipe).

---

## Identidade visual

O aplicativo adota um sistema de design minimalista e neutro:

- Base cromatica em preto, branco e tons de cinza.
- Verde como unico acento de marca (verde escuro no tema claro e verde mais vivo no tema escuro).
- Vermelho reservado exclusivamente para sinalizacao de alertas criticos.
- Mapa do Brasil renderizado em SVG, em escala de cinza, com destaque vermelho para os focos mais graves.
- Tipografia compacta, cantos discretos e superficies planas apoiadas em bordas finas.
- Suporte completo a tema claro e escuro, controlado por tokens centrais de cor, tipografia e espacamento.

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
