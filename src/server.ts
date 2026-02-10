import fastify from "fastify";
import healthRoutes from "./routes/health.js";
import usersRoutes from "./routes/users.js";

const server = fastify();

server.get("/", async (request, reply) => {
    return "Teste"
});

healthRoutes(server);

usersRoutes(server);

server.listen({ port: 3000 }, (err, address) => {
    if (err) {
        console.error(err);
        process.exit(1);
    }
    console.log(`Server listening at ${address}`);
});