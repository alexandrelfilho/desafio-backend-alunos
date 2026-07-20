import 'dotenv/config'; // 👈 PRECISA SER A PRIMEIRA LINHA DO ARQUIVO
import express from 'express';
import { prisma } from './database/prisma';

const app = express();

app.use(express.json());

// Rota de teste
app.get('/teste', (req, res) => {
  return res.json({ mensagem: "API funcionando com sucesso! 🚀" });
});

// ==========================================
// 📌 SPRINT 1 - CRUD DE ALUNOS
// ==========================================

// 1. CRIAR ALUNO (POST)
app.post('/alunos', async (req, res) => {
  try {
    const { nome, email } = req.body;
    const novoAluno = await prisma.student.create({
      data: { nome, email },
    });
    return res.status(201).json(novoAluno);
  } catch (error) {
    return res.status(400).json({ error: "Erro ao criar aluno. Verifique se o e-mail já existe." });
  }
});

// 2. LISTAR ALUNOS (GET)
app.get('/alunos', async (req, res) => {
  const alunos = await prisma.student.findMany();
  return res.json(alunos);
});

// 3. BUSCAR ALUNO POR ID (GET)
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

// 4. ATUALIZAR ALUNO (PUT)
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

// 5. DELETAR ALUNO (DELETE)
app.delete('/alunos/:id', async (req, res) => {
  try {
    const { id } = req.params;
    await prisma.student.delete({
      where: { id },
    });
    return res.status(204).send();
  } catch (error) {
    return res.status(404).json({ error: "Aluno não encontrado." });
  }
});


// ==========================================
// 📌 SPRINT 2 - RELACIONAMENTOS E MATRÍCULAS
// ==========================================

// 1. MATRICULAR UM ALUNO EM UM CURSO (POST)
app.post('/matriculas', async (req, res) => {
  try {
    const { aluno_id, curso_id } = req.body;

    const novaMatricula = await prisma.enrollment.create({
      data: {
        studentId: aluno_id,
        courseId: curso_id
      }
    });

    return res.status(201).json(novaMatricula);
  } catch (error) {
    return res.status(400).json({ error: "Erro ao realizar matrícula. Verifique se o aluno e o curso existem." });
  }
});

// 2. LISTAR CURSOS DE UM ALUNO (GET)
app.get('/alunos/:id/cursos', async (req, res) => {
  const { id } = req.params;

  const alunoComCursos = await prisma.student.findUnique({
    where: { id },
    include: {
      matriculas: {
        include: {
          course: true // Traz os dados do curso dentro da matrícula
        }
      }
    }
  });

  if (!alunoComCursos) {
    return res.status(404).json({ error: "Aluno não encontrado." });
  }

  // Mapeia o resultado para retornar apenas a lista de cursos de forma limpa
  const cursos = alunoComCursos.matriculas.map(m => m.course);

  return res.json(cursos);
});

// 3. LISTAR ALUNOS DE UM CURSO (GET)
app.get('/cursos/:id/alunos', async (req, res) => {
  const { id } = req.params;

  const cursoComAlunos = await prisma.course.findUnique({
    where: { id },
    include: {
      matriculas: {
        include: {
          student: true // Traz os dados do aluno dentro da matrícula
        }
      }
    }
  });

  if (!cursoComAlunos) {
    return res.status(404).json({ error: "Curso não encontrado." });
  }

  // Mapeia o resultado para retornar apenas a lista de alunos de forma limpa
  const alunos = cursoComAlunos.matriculas.map(m => m.student);

  return res.json(alunos);
});


// ==========================================
// 📌 INICIALIZAÇÃO DO SERVIDOR
// ==========================================
const PORT = 3333;
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});