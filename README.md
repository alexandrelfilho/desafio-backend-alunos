# Desafio Backend - Sistema de Cadastro de Alunos e Cursos 🎯

API REST desenvolvida para gerenciamento de alunos, cursos e matrículas como parte de um desafio prático de backend.

## 🚀 Tecnologias Utilizadas

- **Node.js** (v24+)
- **Express** (Framework Web)
- **TypeScript** & `tsx`
- **Prisma ORM** (Comunicação e Migrations)
- **PostgreSQL** (Banco de dados relacional)

---

## 📌 Status do Projeto: Sprint 3 Concluída! 🚀

- [x] **Sprint 1:** Banco de dados relacional & CRUD completo de Alunos.
- [x] **Sprint 2:** Modelagem das tabelas de Cursos e Matrículas com relacionamentos N:N.
- [x] **Sprint 3:** Regras de negócio, prevenção de matrículas duplicadas e tratamento de erros (Status 400 e 404).
- [ ] **Sprint 4:** Organização da arquitetura em pastas, documentação (Swagger) e entrega final.

---

## 🛠️ Endpoints Disponíveis

### 📌 Alunos
- `POST /alunos` — Cadastrar um novo aluno
- `GET /alunos` — Listar todos os alunos
- `GET /alunos/:id` — Buscar um aluno por ID
- `PUT /alunos/:id` — Atualizar dados de um aluno
- `DELETE /alunos/:id` — Deletar um aluno

### 📌 Matrículas & Cursos
- `POST /matriculas` — Matricular um aluno em um curso *(Valida existência de aluno/curso e impede duplicidade)*
- `GET /alunos/:id/cursos` — Listar todos os cursos de um aluno
- `GET /cursos/:id/alunos` — Listar todos os alunos de um curso

---

## ⚙️ Como Rodar o Projeto Localmente
1. Clone o repositório.
2. Instale as dependências:
   ```bash
   npm install
3. Crie um arquivo .env na raiz baseado nas configurações do seu banco PostgreSQL:
   ```bash
   DATABASE_URL="postgresql://USUARIO:SENHA@localhost:5432/NOME_DO_BANCO?schema=public"
4. Rode as migrations para criar as tabelas:
   ```bash
   npx prisma migrate dev
5. Inicie o servidor em modo de desenvolvimento:
   ```bash
   npm run dev
6. O servidor estará rodando em http://localhost:3333.
