import { Router } from 'express';
import { AlunoController } from '../controllers/AlunoController';

const alunoRoutes = Router();
const controller = new AlunoController();

alunoRoutes.post('/alunos', controller.criar);
alunoRoutes.get('/alunos', controller.listar);
alunoRoutes.get('/alunos/:id', controller.buscarPorId);
alunoRoutes.put('/alunos/:id', controller.atualizar);
alunoRoutes.delete('/alunos/:id', controller.deletar);
alunoRoutes.get('/alunos/:id/cursos', controller.listarCursos);

export { alunoRoutes };