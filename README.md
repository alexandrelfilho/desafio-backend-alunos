# Desafio Backend - Sistema de Cadastro de Alunos e Cursos 🎯

API REST desenvolvida para gerenciamento de alunos, cursos e matrículas utilizando arquitetura em camadas e documentação interativa.

---

## 🚀 Tecnologias Utilizadas

- **Node.js** (v24+)
- **Express** (Framework Web)
- **TypeScript & tsx**
- **Prisma ORM** (Comunicação e Migrations)
- **PostgreSQL** (Banco de dados relacional)
- **Swagger UI** (Documentação da API)

---

## 📌 Status do Projeto: Sprint 4 Concluída! 🚀

- [x] **Sprint 1:** Banco de dados relacional & CRUD completo de Alunos.
- [x] **Sprint 2:** Modelagem das tabelas de Cursos e Matrículas com relacionamentos N:N.
- [x] **Sprint 3:** Regras de negócio, prevenção de matrículas duplicadas e tratamento de erros (Status 400 e 404).
- [x] **Sprint 4:** Organização da arquitetura em camadas (`controllers`, `services`, `routes`), documentação interativa com Swagger e entrega final.

---

## 📚 Documentação da API (Swagger)

Com o servidor rodando, você pode acessar e testar todos os endpoints através da interface interativa do Swagger:

👉 **`http://localhost:3333/api-docs/`**

---

## 🛠️ Endpoints Disponíveis

### 📌 Alunos
- `POST /alunos` — Cadastrar um novo aluno
- `GET /alunos` — Listar todos os alunos
- `GET /alunos/:id` — Buscar um aluno por ID
- `PUT /alunos/:id` — Atualizar dados de um aluno
- `DELETE /alunos/:id` — Deletar um aluno

### 📌 Matrículas & Cursos
- `POST /matriculas` — Matricular um aluno em um curso (Valida existência de aluno/curso e impede duplicidade)
- `GET /alunos/:id/cursos` — Listar todos os cursos de um aluno
- `GET /cursos/:id/alunos` — Listar todos os alunos de um curso

---

## 🏗️ Estrutura do Projeto

O código foi organizado seguindo a Arquitetura em Camadas (Layered Architecture):

```text
src/
├── controllers/     # Camada de entrada/saída (HTTP Requests e Responses)
├── services/        # Regras de negócio e integração com o Prisma ORM
├── routes/          # Definições das rotas e mapeamento dos verbos HTTP
├── database/        # Instância e configuração do Prisma Client
├── swagger.json     # Especificação OpenAPI da documentação
└── server.ts        # Ponto de entrada da aplicação

---

## ⚙️ Como Rodar o Projeto Localmente
1. Clone o repositório.
   ```bash
   git clone <URL_DO_REPOSITORIO>

2. Instale as dependências:
   ```bash
   npm install

3. Configure as Variáveis de Ambiente:
   Crie um arquivo .env na raiz baseado nas configurações do seu banco PostgreSQL:
   ```bash
   DATABASE_URL="postgresql://USUARIO:SENHA@localhost:5432/NOME_DO_BANCO?schema=public"

4. Rode as Migrations:
   ```bash
   npx prisma migrate dev

5. Inicie o servidor em modo de desenvolvimento:
   ```bash
   npm run dev

6. O servidor estará rodando em http://localhost:3333 e o Swagger em http://localhost:3333/api-docs/.
