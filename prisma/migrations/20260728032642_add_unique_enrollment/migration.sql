/*
  Warnings:

  - A unique constraint covering the columns `[aluno_id,curso_id]` on the table `matriculas` will be added. If there are existing duplicate values, this will fail.

*/
-- CreateIndex
CREATE UNIQUE INDEX "matriculas_aluno_id_curso_id_key" ON "matriculas"("aluno_id", "curso_id");
