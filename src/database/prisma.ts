// Forçamos o Node a buscar o arquivo exato gerado no disco
import { PrismaClient } from '../../node_modules/@prisma/client';

export const prisma = new PrismaClient();