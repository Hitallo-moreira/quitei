# quitei

**Racha a conta, não a amizade:** registre os gastos do grupo e acerte tudo com o menor número de Pix possível.

![Status](https://img.shields.io/badge/status-em%20desenvolvimento-yellow)

## 🤔 O problema

Depois de uma viagem ou de um churrasco com amigos, cada um pagou uma coisa diferente: um bancou a hospedagem, outro o mercado, outro a gasolina. Na hora de acertar as contas, começa a confusão de transferências cruzadas, com gente mandando Pix para quem também deve para ela, planilhas improvisadas no grupo e alguém sempre ficando no prejuízo.

## 💡 A solução

O **quitei** registra quem pagou o quê e calcula o **menor número de transferências** para que todo mundo fique quite.

**Exemplo:** quatro amigos dividem os gastos de um fim de semana. Se cada um acertar diretamente com cada um dos outros, podem ser necessárias até **6 transferências** cruzadas. O quitei olha só para o saldo final de cada pessoa (quanto pagou a mais ou a menos do que devia) e resolve tudo com **2 ou 3 Pix**.

Para cada dívida, o app gera um **código Pix copia-e-cola** com o valor exato, pronto para colar no app do banco.

> **Importante:** o quitei não movimenta dinheiro nem acessa contas bancárias. Ele só calcula as dívidas e gera os códigos Pix; o pagamento é feito por cada pessoa, no app do próprio banco.

## ✅ Funcionalidades

### Versão 1

- [ ] Criar um grupo (viagem, evento, república...)
- [ ] Convidar participantes por link
- [ ] Registrar gastos: quem pagou, o valor e entre quem ele é dividido
- [ ] Divisão igual ou personalizada
- [ ] Ver o saldo de cada pessoa
- [ ] Calcular as transferências otimizadas
- [ ] Gerar o Pix copia-e-cola de cada transferência (padrão BR Code)
- [ ] Marcar transferências como pagas

### Próximos passos

- [ ] QR Code do Pix para escanear
- [ ] Gráfico dos gastos por categoria
- [ ] Despesas em moedas diferentes, para viagens internacionais
- [ ] Exportar o resumo em PDF

## 🛠️ Stack

| Camada         | Tecnologias                                  |
| -------------- | -------------------------------------------- |
| Front-end      | React, TypeScript, Vite                      |
| Back-end       | Node.js, Express, TypeScript                 |
| Banco de dados | PostgreSQL (Neon)                            |
| Deploy         | Vercel (front) e um serviço a definir (back) |

## 📁 Estrutura de pastas

O projeto é um monorepo com npm workspaces:

```text
quitei/
├── api/                  # Back-end: servidor Express
│   ├── src/server.ts     # Rotas da API
│   └── .env.example      # Exemplo de variáveis de ambiente
├── shared/               # Tipos TypeScript usados pela API e pelo front
│   └── src/index.ts
├── web/                  # Front-end: React + Vite
│   ├── src/
│   └── vite.config.ts    # Inclui o proxy de /api para a API local
├── eslint.config.js      # Regras de lint de todo o projeto
├── tsconfig.base.json    # Configuração de TypeScript compartilhada
└── package.json          # Workspaces e scripts da raiz
```

## 🚀 Como rodar

**Pré-requisito:** [Node.js](https://nodejs.org) 22.22.1 ou mais recente.

```bash
# Clone o repositório e entre na pasta
git clone https://github.com/Hitallo-moreira/quitei.git
cd quitei

# Instale as dependências de todos os workspaces
npm install

# Suba a API e o front juntos
npm run dev
```

O front abre em `http://localhost:5173` e a API em `http://localhost:3333`.

A API usa a porta 3333 por padrão, então o `.env` é opcional. Para mudar a porta, copie `api/.env.example` para `api/.env` e ajuste também o proxy em `web/vite.config.ts`.

### Scripts

| Comando                | O que faz                                 |
| ---------------------- | ----------------------------------------- |
| `npm run dev`          | Sobe a API e o front em modo dev          |
| `npm run lint`         | Verifica o código com o ESLint            |
| `npm run format`       | Formata os arquivos com o Prettier        |
| `npm run format:check` | Confere a formatação sem alterar arquivos |

## 🧠 Destaques técnicos

### 1. Algoritmo de simplificação de dívidas

Em vez de registrar quem deve para quem gasto a gasto, o app calcula o saldo líquido de cada pessoa: quem pagou mais do que a sua parte tem saldo positivo, e quem pagou menos tem saldo negativo. A partir desses saldos, o desafio é combinar devedores e credores de forma que a soma feche com o menor número possível de transferências. Encontrar o mínimo exato é um problema combinatório difícil, então o projeto explora o equilíbrio entre uma solução ótima para grupos pequenos e uma estratégia gulosa eficiente para grupos maiores.

### 2. Pix copia-e-cola implementado do zero

O código Pix é gerado sem bibliotecas prontas, seguindo a especificação **BR Code** do Banco Central. Isso envolve montar o payload no formato EMV (campos no padrão ID, tamanho e valor, como chave Pix, valor, nome e cidade do recebedor) e calcular o **CRC16** no final, que garante que o código seja aceito pelos apps dos bancos.

## 👤 Autor

Feito por **Hitallo Moreira Feitosa**.

- GitHub: [@Hitallo-moreira](https://github.com/Hitallo-moreira)
- Portfólio: [hitallomoreira.vercel.app](https://hitallomoreira.vercel.app/)

## 📄 Licença

Distribuído sob a licença MIT. Veja o arquivo [LICENSE](LICENSE) para mais detalhes.
