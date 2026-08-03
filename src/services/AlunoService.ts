import { prisma } from '../database/prisma';

export class AlunoService {
  async criar(nome: string, email: string) {
    return await prisma.student.create({ data: { nome, email } });
  }

  async listar() {
    return await prisma.student.findMany();
  }

  async buscarPorId(id: string) {
    return await prisma.student.findUnique({ where: { id } });
  }

  async atualizar(id: string, nome?: string, email?: string) {
    return await prisma.student.update({
      where: { id },
      data: { nome, email },
    });
  }

  async deletar(id: string) {
    return await prisma.student.delete({ where: { id } });
  }

  async listarCursosDoAluno(id: string) {
    const aluno = await prisma.student.findUnique({
      where: { id },
      include: {
        matriculas: {
          include: { course: true },
        },
      },
    });

    if (!aluno) return null;
    return aluno.matriculas.map((m) => m.course);
  }
}