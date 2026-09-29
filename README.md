# Bot de Atendimento para WhatsApp

Chatbot de atendimento para WhatsApp com catálogo de produtos, painel web e histórico de conversas salvo em banco de dados.

**Disciplina:** Projeto Aplicado I  
**Tecnologias:** Node.js, whatsapp-web.js, Express, MySQL

## Funcionalidades

- Atendimento automático no WhatsApp com saudações e horário comercial
- Busca de produtos no catálogo (`catalogo.json`) e envio do catálogo em PDF
- Respostas com IA (OpenAI) para perguntas fora do fluxo padrão
- Histórico das mensagens gravado no MySQL
- Painel web (Express, porta 3000) que mostra as últimas conversas

## Estrutura

| Arquivo | Responsabilidade |
|---|---|
| `bot02.js` | Lógica do bot no WhatsApp |
| `painel.js` | Painel web com o histórico |
| `db.js` | Conexão com o MySQL |
| `catalogo.json` / `catalogo.pdf` | Catálogo de produtos |

## Como executar

1. Crie o banco `chatbot` no MySQL, com a tabela `historico`, e ajuste os dados de acesso em `db.js`.
2. Defina a chave da OpenAI na variável de ambiente `OPENAI_KEY`.
3. Instale as dependências e inicie bot e painel juntos:

```bash
npm install
npm start
```

4. Escaneie o QR Code que aparece no terminal com o WhatsApp.

---

Desenvolvido por [Geovana Blasius](https://github.com/GeovanaBlasius) · Ciência da Computação, IFC Campus Rio do Sul
