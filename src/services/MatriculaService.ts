import { prisma } from '../database/prisma';

export class MatriculaService {
  async matricular(aluno_id: string, curso_id: string) {
    const alunoExiste = await prisma.student.findUnique({ where: { id: aluno_id } });
    if (!alunoExiste) throw { status: 404, message: 'Aluno não encontrado.' };

    const cursoExiste = await prisma.course.findUnique({ where: { id: curso_id } });
    if (!cursoExiste) throw { status: 404, message: 'Curso não encontrado.' };

    const matriculaExistente = await prisma.enrollment.findUnique({
      where: {
        studentId_courseId: {
          studentId: aluno_id,
          courseId: curso_id,
        },
      },
    });

    if (matriculaExistente) throw { status: 400, message: 'Aluno já está matriculado neste curso.' };

    return await prisma.enrollment.create({
      data: { studentId: aluno_id, courseId: curso_id },
    });
  }

  async listarAlunosDoCurso(id: string) {
    const curso = await prisma.course.findUnique({
      where: { id },
      include: {
        matriculas: {
          include: { student: true },
        },
      },
    });

    if (!curso) return null;
    return curso.matriculas.map((m) => m.student);
  }
}