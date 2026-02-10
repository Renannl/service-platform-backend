import type { FastifyRequest, FastifyReply } from 'fastify';
import createUserService from '../services/create-user.service.js';

function createUserController(request: FastifyRequest, reply: FastifyReply) {
    const body = request.body as {
        name: unknown;
        email: unknown;
        password: unknown;
    };

    const { name, email, password } = body;

    if (
        typeof name !== "string" ||
        name.length < 3 ||
        typeof email !== "string" ||
        !email.includes("@") ||
        typeof password !== "string" ||
        password.length < 6
    ) {
        return reply
            .status(400)
            .send({ error: "Invalid data" });
    }

    const user = createUserService({
        name,
        email,
        password,
    });

    return reply
        .status(201)
        .send(user);
}

export default createUserController;
