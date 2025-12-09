// src/dev-seed.js

const { PrismaClient } = require("@prisma/client");
const prisma = new PrismaClient();

async function main() {
  console.log("Iniciando seed...");

  // limpa a tabela pra ficar fácil de ver que inseriu agora
  await prisma.cliente.deleteMany();
  console.log("Tabela Cliente limpa.");

  const novo = await prisma.cliente.create({
    data: {
      nome: "Yasmin Rocha",
      email: "rocha@example.com",
      celular: "(82) 99999-9999",
      observacoes: "Cliente inserido via seed",
    },
  });

  console.log("Cliente criado:", novo);
}

main()
  .then(async () => {
    await prisma.$disconnect();
    console.log("Seed finalizado com sucesso.");
  })
  .catch(async (e) => {
    console.error("Erro no seed:", e);
    await prisma.$disconnect();
    process.exit(1);
  });
