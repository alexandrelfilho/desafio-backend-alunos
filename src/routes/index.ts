import { Router } from 'express';
import { alunoRoutes } from './aluno.routes';
import { matriculaRoutes } from './matricula.routes';

const routes = Router();

routes.use(alunoRoutes);
routes.use(matriculaRoutes);

export { routes };