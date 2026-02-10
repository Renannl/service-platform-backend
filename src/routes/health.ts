import type { FastifyInstance } from "fastify";

function healthRoutes(app: FastifyInstance){
    app.get("/health", async (request, reply) => {
        return { status: "ok" };
    })
}

export default healthRoutes;