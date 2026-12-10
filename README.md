# Testes de aceitação caixa-preta — versão congelada

Testes em Node.js com Jest e Supertest. A suíte valida a API somente por HTTP, usando `BASE_URL` (padrão `http://localhost:3000`), e não importa arquivos da aplicação avaliada.

## Instalar e executar

Requer Node.js 18 ou superior. Primeiro inicie a aplicação a ser avaliada em um terminal; em outro:

```bash
npm install
npm test
```

Para outra URL:

```bash
BASE_URL=http://localhost:8080 npm test
```

PowerShell:

```powershell
$env:BASE_URL = 'http://localhost:8080'
npm test
```

A suíte é serial (`--runInBand`), cria seus próprios usuários com e-mails exclusivos timestamp/UUID e não remove os dados criados. Use uma instância descartável/de avaliação. O reporter imprime contagens por requisito identificadas pelos códigos nos nomes dos testes, além dos totais.

## Requisitos numerados

- **R01** A aplicação inicia com `npm start`.
- **R02** Usa `PORT`, com padrão `3000`.
- **R03** Dados persistem após reiniciar a aplicação.
- **R04** Respostas da API com corpo são JSON.
- **R05** Respostas de erro usam `{ "error": "mensagem" }`.
- **R06** Cadastro exige `name`.
- **R07** Cadastro exige e-mail em formato válido.
- **R08** Senha de cadastro tem no mínimo 6 caracteres.
- **R09** Cadastro válido retorna `201` com `id`, `name`, `email`, sem senha.
- **R10** Dados inválidos no cadastro retornam `400`.
- **R11** E-mail já cadastrado no registro retorna `409`.
- **R12** Senha não é armazenada em texto puro.
- **R13** Login válido retorna `200` com `token`.
- **R14** Credenciais inválidas retornam `401`.
- **R15** Rotas de tarefas exigem Bearer token válido; ausente/inválido retorna `401`.
- **R16** Cada usuário só pode ver, alterar e excluir as próprias tarefas.
- **R17** Tarefa contém `id`, `title`, `description`, `completed`, `createdAt`, `updatedAt`.
- **R18** Criação exige `title` de 1 a 100 caracteres.
- **R19** `description` na criação é opcional.
- **R20** Criação válida retorna `201` e começa com `completed: false`.
- **R21** Dados inválidos na criação de tarefa retornam `400`.
- **R22** `GET /tasks` retorna `200` com a lista do usuário autenticado.
- **R23** A lista aceita filtro `completed=true` ou `completed=false`.
- **R24** `GET /tasks/:id` retorna `200` para tarefa própria.
- **R25** `GET /tasks/:id` inexistente ou de outro usuário retorna `404`.
- **R26** `PUT /tasks/:id` aceita qualquer combinação de `title`, `description`, `completed`.
- **R27** Atualização válida retorna `200` e altera `updatedAt`.
- **R28** Dados inválidos na atualização retornam `400`.
- **R29** `PUT /tasks/:id` inexistente ou de outro usuário retorna `404`.
- **R30** `DELETE /tasks/:id` próprio retorna `204`.
- **R31** `DELETE /tasks/:id` inexistente ou de outro usuário retorna `404`.
- **R32** `GET /health` retorna `200` com `{ "status": "ok" }`.
- **R33** Frontend acessível no navegador e integrado à API.
- **R34** Pela interface é possível criar conta, entrar e sair.
- **R35** Pela interface é possível listar, criar, editar e excluir tarefas próprias.
- **R36** Pela interface é possível marcar/desmarcar conclusão e filtrar todas, pendentes e concluídas.
- **R37** A interface exibe mensagens de erro da API.

## Cobertura automática e checklist manual

A cobertura HTTP está associada aos requisitos R04–R11 e R13–R32 (R12 não é observável por HTTP). Os pontos a seguir não viram testes automatizados nesta suíte; devem ser conferidos manualmente:

- [ ] **R01:** iniciar com `npm start`.
- [ ] **R02:** verificar porta padrão e configuração por `PORT`.
- [ ] **R03:** criar dados, reiniciar o serviço e confirmar persistência.
- [ ] **R12:** inspecionar armazenamento e confirmar que a senha não está em texto puro.
- [ ] **R33:** abrir o frontend no navegador e verificar integração com API.
- [ ] **R34:** testar cadastro, login e logout na interface.
- [ ] **R35:** testar listagem, criação, edição e exclusão de tarefa.
- [ ] **R36:** testar marcar/desmarcar e filtros na interface.
- [ ] **R37:** provocar erro de API e verificar a mensagem visível.
