import type {FastifyInstance} from 'fastify';
import createUserController from '../controllers/users.controller.js';

function usersRoutes(app: FastifyInstance) {
    app.post("/users", createUserController);
};

export default usersRoutes;