import 'dotenv/config'; // 👈 PRECISA SER A PRIMEIRA LINHA DO ARQUIVO
import express from 'express';
import { prisma } from './database/prisma';

const app = express();

app.use(express.json());

// Rota de teste
app.get('/teste', (req, res) => {
  return res.json({ mensagem: "API funcionando com sucesso! 🚀" });
});

// 📌 1. CRIAR ALUNO (POST)
app.post('/alunos', async (req, res) => {
  try {
    const { nome, email } = req.body;

    // Usando .student porque o seu model no schema é "Student"
    const novoAluno = await prisma.student.create({
      data: {
        nome,
        email,
      },
    });

    return res.status(201).json(novoAluno);
  } catch (error) {
    return res.status(400).json({ error: "Erro ao criar aluno. Verifique se o e-mail já existe." });
  }
});

// 📌 2. LISTAR ALUNOS (GET)
app.get('/alunos', async (req, res) => {
  const alunos = await prisma.student.findMany();
  return res.json(alunos);
});

// 📌 3. BUSCAR ALUNO POR ID (GET)
app.get('/alunos/:id', async (req, res) => {
  const { id } = req.params;

  const aluno = await prisma.student.findUnique({
    where: { id },
  });

  if (!aluno) {
    return res.status(404).json({ error: "Aluno não encontrado." });
  }

  return res.json(aluno);
});

// 📌 4. ATUALIZAR ALUNO (PUT)
app.put('/alunos/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const { nome, email } = req.body;

    const alunoAtualizado = await prisma.student.update({
      where: { id },
      data: { nome, email },
    });

    return res.json(alunoAtualizado);
  } catch (error) {
    return res.status(404).json({ error: "Aluno não encontrado ou dados inválidos." });
  }
});

// 📌 5. DELETAR ALUNO (DELETE)
app.delete('/alunos/:id', async (req, res) => {
  try {
    const { id } = req.params;

    await prisma.student.delete({
      where: { id },
    });

    return res.status(204).send(); // Sucesso sem conteúdo de retorno
  } catch (error) {
    return res.status(404).json({ error: "Aluno não encontrado." });
  }
});

const PORT = 3333;
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});