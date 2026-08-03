import swaggerAutogen from 'swagger-autogen';

const doc = {
  info: {
    title: 'Sistema de Cadastro de Alunos e Cursos - API',
    description: 'Documentação da API REST gerada para o desafio backend.',
  },
  host: 'localhost:3333',
  schemes: ['http'],
};

const outputFile = './src/swagger.json';
const endpointsFiles = ['./src/routes/index.ts'];

// Instancia primeiro e depois executa a função de geração
const generateSwagger = swaggerAutogen();

generateSwagger(outputFile, endpointsFiles, doc).then(() => {
  console.log('✅ Swagger gerado com sucesso em src/swagger.json!');
});