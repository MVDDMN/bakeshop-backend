import { register, login } from "../controllers/auth.controller.js";
import { validateRequest } from "../middlewares/validateRequest.js";
import { registerSchema, loginSchema } from "../utils/validator.js";

export default async function routes(fastify) {
    fastify.post("/register", {
        preHandler: validateRequest(registerSchema),
        handler: register
    });

    fastify.post("/login", {
        preHandler: validateRequest(loginSchema),
        handler: login
    });
}