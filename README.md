# Bot de Atendimento para WhatsApp

Chatbot de atendimento para WhatsApp da Blasfen (lubrificantes industriais), com catálogo de produtos, respostas com IA, painel web e histórico das conversas salvo em MySQL.

![Node.js](https://img.shields.io/badge/Node.js-18%2B-339933) ![MySQL](https://img.shields.io/badge/MySQL-banco-4479A1) ![Status](https://img.shields.io/badge/status-prot%C3%B3tipo%20acad%C3%AAmico-lightgrey)

## Contexto

Projeto da disciplina **Projeto Aplicado I** do curso de Ciência da Computação do IFC Campus Rio do Sul. É a versão com banco de dados do [Bot-Atendimento-IA](https://github.com/GeovanaBlasius/Bot-Atendimento-IA).

## Funcionalidades

- Atendimento automático no WhatsApp (via `whatsapp-web.js`, login por QR Code).
- Menu ao receber uma saudação (oi, olá, bom dia...):
  1. envia o catálogo em PDF (`catalogo.pdf`);
  2. aciona atendimento humano (o bot para de responder aquele número);
  3. dúvidas sobre produtos.
- Horário comercial: fora das 8h–18h o bot responde com um aviso de horário.
- Busca pelo nome do produto em `catalogo.json` e responde com a descrição.
- Perguntas fora do fluxo vão para a API da OpenAI (`gpt-3.5-turbo`), com uma base de conhecimento técnica embutida em `bot02.js`.
- Histórico das mensagens gravado no MySQL.
- Painel web (Express, porta 3000) com as 10 últimas conversas e os produtos mais procurados.
- O bot encerra sozinho depois de 5 minutos sem mensagens.

## Stack

- Node.js
- [whatsapp-web.js](https://github.com/pedroslopez/whatsapp-web.js) + `qrcode-terminal`
- Express (painel)
- MySQL (`mysql2`)
- Axios (chamadas à API da OpenAI)
- `concurrently` (sobe bot e painel juntos)

## Pré-requisitos

- Node.js 18 ou mais novo
- MySQL acessível (local ou na rede)
- Um número de WhatsApp para escanear o QR Code
- Chave da API da OpenAI

## Configuração

### 1. Banco de dados

Crie o banco `chatbot` e as tabelas usadas pelo código (`historico` é lida pelo painel; `atendimentos` recebe as respostas da IA):

```sql
CREATE DATABASE IF NOT EXISTS chatbot;
USE chatbot;

CREATE TABLE IF NOT EXISTS historico (
  id INT AUTO_INCREMENT PRIMARY KEY,
  numero VARCHAR(50),
  mensagem TEXT,
  resposta TEXT,
  horario VARCHAR(40),
  produto VARCHAR(255)
);

CREATE TABLE IF NOT EXISTS atendimentos (
  id INT AUTO_INCREMENT PRIMARY KEY,
  usuario_id INT,
  mensagem TEXT,
  produto VARCHAR(255),
  resposta TEXT,
  horario VARCHAR(40)
);
```

> Esse esquema foi deduzido das consultas em `bot02.js` e `painel.js`; ajuste os tipos se precisar.

### 2. Variáveis de ambiente

Os dados de acesso ao banco e a chave da OpenAI **não ficam no código**: são lidos de variáveis de ambiente. O modelo está em [`.env.example`](.env.example).

| Variável | Uso | Padrão |
|---|---|---|
| `DB_HOST` | Host do MySQL | `localhost` |
| `DB_PORT` | Porta do MySQL | `3306` |
| `DB_USER` | Usuário do MySQL | — |
| `DB_PASSWORD` | Senha do MySQL | — |
| `DB_NAME` | Nome do banco | `chatbot` |
| `OPENAI_KEY` | Chave da API da OpenAI | — |

O projeto não usa `dotenv`, então exporte as variáveis no terminal antes de iniciar.

Linux / macOS (bash ou zsh):

```bash
export DB_USER=seu_usuario
export DB_PASSWORD=sua_senha
export OPENAI_KEY=sua_chave
```

Windows (PowerShell):

```powershell
$env:DB_USER = "seu_usuario"
$env:DB_PASSWORD = "sua_senha"
$env:OPENAI_KEY = "sua_chave"
```

Com Node.js 20.6 ou mais novo também dá para usar um arquivo `.env` sem instalar nada: copie `.env.example` para `.env`, preencha e rode cada processo com `node --env-file=.env painel.js` e `node --env-file=.env bot02.js`. O `.env` está no `.gitignore`.

### 3. Dependências

O `package.json` hoje declara só `mysql2`, `pg` e `concurrently`. As bibliotecas que o código usa e ainda não estão declaradas precisam ser instaladas junto:

```bash
npm install
npm install whatsapp-web.js qrcode-terminal axios express
```

## Como rodar

```bash
npm start
```

O script `start` sobe o painel (`painel.js`) e o bot (`bot02.js`) ao mesmo tempo. Depois:

1. Escaneie o QR Code que aparece no terminal com o WhatsApp.
2. Abra o painel em <http://localhost:3000>.

A sessão do WhatsApp fica salva na pasta `session/` (ignorada pelo Git, porque guarda o login).

## Testes

Ainda não há testes automatizados (`npm test` só imprime a mensagem padrão do npm).

## Estrutura

```
.
├── bot02.js        # bot do WhatsApp, base de conhecimento e chamada à OpenAI
├── painel.js       # painel web (Express) com o histórico
├── db.js           # conexão com o MySQL (lê as variáveis de ambiente)
├── catalogo.json   # catálogo usado na busca por produto
├── catalogo.pdf    # catálogo enviado ao cliente (opção 1)
├── .env.example    # modelo das variáveis de ambiente
└── package.json
```

## Status e próximos passos

Protótipo acadêmico. Próximos passos:

- Declarar no `package.json` todas as dependências usadas pelo código.
- Corrigir as referências a `notificarAtendente` e `conhecimentos`, que não estão definidas em `bot02.js`.
- Escapar o texto das mensagens exibidas no painel.
- Unificar o registro do histórico em uma tabela só.
- Testes para a busca no catálogo e para o horário comercial.

## Autoria

Desenvolvido por [Geovana Blasius](https://github.com/GeovanaBlasius) · Ciência da Computação, IFC Campus Rio do Sul.
