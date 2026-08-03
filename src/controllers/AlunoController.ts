import { Request, Response } from 'express';
import { AlunoService } from '../services/AlunoService';

const alunoService = new AlunoService();

export class AlunoController {
  async criar(req: Request, res: Response) {
    try {
      const { nome, email } = req.body;
      const novoAluno = await alunoService.criar(nome, email);
      return res.status(201).json(novoAluno);
    } catch (error) {
      return res.status(400).json({ error: 'Erro ao criar aluno. Verifique se o e-mail já existe.' });
    }
  }

  async listar(req: Request, res: Response) {
    const alunos = await alunoService.listar();
    return res.json(alunos);
  }

  async buscarPorId(req: Request, res: Response) {
    const { id } = req.params;
    const aluno = await alunoService.buscarPorId(id);
    if (!aluno) return res.status(404).json({ error: 'Aluno não encontrado.' });
    return res.json(aluno);
  }

  async atualizar(req: Request, res: Response) {
    try {
      const { id } = req.params;
      const { nome, email } = req.body;
      const alunoAtualizado = await alunoService.atualizar(id, nome, email);
      return res.json(alunoAtualizado);
    } catch (error) {
      return res.status(404).json({ error: 'Aluno não encontrado ou dados inválidos.' });
    }
  }

  async deletar(req: Request, res: Response) {
    try {
      const { id } = req.params;
      await alunoService.deletar(id);
      return res.status(204).send();
    } catch (error) {
      return res.status(404).json({ error: 'Aluno não encontrado.' });
    }
  }

  async listarCursos(req: Request, res: Response) {
    const { id } = req.params;
    const cursos = await alunoService.listarCursosDoAluno(id);
    if (!cursos) return res.status(404).json({ error: 'Aluno não encontrado.' });
    return res.json(cursos);
  }
}