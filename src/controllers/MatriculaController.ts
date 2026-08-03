import { Request, Response } from 'express';
import { MatriculaService } from '../services/MatriculaService';

const matriculaService = new MatriculaService();

export class MatriculaController {
  async matricular(req: Request, res: Response) {
    try {
      const { aluno_id, curso_id } = req.body;
      const novaMatricula = await matriculaService.matricular(aluno_id, curso_id);
      return res.status(201).json(novaMatricula);
    } catch (error: any) {
      if (error.status) {
        return res.status(error.status).json({ error: error.message });
      }
      return res.status(500).json({ error: 'Erro interno no servidor ao realizar matrícula.' });
    }
  }

  async listarAlunosDoCurso(req: Request, res: Response) {
    const { id } = req.params;
    const alunos = await matriculaService.listarAlunosDoCurso(id);
    if (!alunos) return res.status(404).json({ error: 'Curso não encontrado.' });
    return res.json(alunos);
  }
}