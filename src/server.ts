import 'dotenv/config';
import express from 'express';
import swaggerUi from 'swagger-ui-express';
import { routes } from './routes';
import swaggerDocument from './swagger.json';

const app = express();

app.use(express.json());

// Rota do Swagger
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerDocument));

// Rotas da aplicação
app.use(routes);

const PORT = 3333;
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
  console.log(`Swagger Docs available at http://localhost:${PORT}/api-docs`);
});