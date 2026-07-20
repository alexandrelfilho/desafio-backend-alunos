Desafio Backend - Sistema de Cadastro de Alunos 🎯
Este projeto é uma API REST funcional desenvolvida para o 
gerenciamento de alunos e cursos, como parte de um desafio prático de 
backend.

🚀 Tecnologias Utilizadas
Node.js (v24+)
Express (Framework Web)
TypeScript & tsx
Prisma ORM (Comunicação com o banco)
PostgreSQL (Banco de dados relacional)

📌 Status do Projeto: Sprint 2 Concluída! 🚀
- Criação do Banco de Dados via Migrations.
- Modelagem das tabelas alunos (`Student`), cursos (`Course`) e matrículas (`Enrollment`).
- Implementação do CRUD completo de Alunos.
- Implementação do sistema de relacionamentos e matrículas.

🛠️ Endpoints Disponíveis

# Sprint 1 - Alunos
- `POST /alunos` - Criar aluno
- `GET /alunos` - Listar todos os alunos
- `GET /alunos/:id` - Buscar aluno por ID
- `PUT /alunos/:id` - Atualizar aluno
- `DELETE /alunos/:id` - Deletar aluno

# Sprint 2 - Matrículas & Relacionamentos
- `POST /matriculas` - Matricular um aluno em um curso
- `GET /alunos/:id/cursos` - Listar todos os cursos de um aluno específico
- `GET /cursos/:id/alunos` - Listar todos os alunos matriculados em um curso específico

⚙️ Como Rodar o Projeto Localmente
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
