import { Router } from 'express';
import { MatriculaController } from '../controllers/MatriculaController';

const matriculaRoutes = Router();
const controller = new MatriculaController();

matriculaRoutes.post('/matriculas', controller.matricular);
matriculaRoutes.get('/cursos/:id/alunos', controller.listarAlunosDoCurso);

export { matriculaRoutes };