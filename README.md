# AI Studio

Site de geração de imagens com interface em português e integração com a API de imagens da OpenAI.

## Importante sobre custos

- O site e este código são gratuitos.
- **A geração pela API não é gratuita por padrão**: a OpenAI pode cobrar pelo uso da API. A assinatura do ChatGPT não inclui automaticamente créditos de API.
- Consulte preços e disponibilidade atuais na plataforma oficial da OpenAI antes de usar.

## Rodar no computador

1. Instale Node.js (versão 18 ou superior).
2. Extraia este ZIP.
3. Abra um terminal dentro da pasta do projeto.
4. Execute `npm install`.
5. Execute `npm start`.
6. Abra `http://localhost:3000`.
7. Em **Configurações da API**, cole sua chave API e clique em **Salvar chave**.

A chave é gravada no arquivo `.env` no servidor. O arquivo `.env` está no `.gitignore` e não deve ser enviado ao GitHub.

## Publicar no GitHub

Envie os arquivos deste projeto para um repositório. Não envie sua chave API. Para hospedar online, use uma hospedagem que execute Node.js e configure `OPENAI_API_KEY` como variável secreta/ambiente no painel da hospedagem. A hospedagem pode ter limites gratuitos e a API de imagens pode gerar cobranças.

## Segurança

A rota de salvar chave foi pensada para uso local/pessoal. **Não publique um servidor aberto que permita a qualquer visitante substituir a chave API.** Em uma versão pública, remova ou proteja `/api/save-key` com autenticação e configure a chave como segredo no painel do servidor. Nunca coloque a chave no HTML, JavaScript do navegador ou em repositório público.

## Arquivos

- `server.js`: servidor e chamadas à API.
- `public/index.html`: interface do AI Studio.
- `.gitignore`: impede envio de segredos e dependências.
