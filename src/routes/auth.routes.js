import { register, login } from "../controllers/auth.controller.js";

export default async function routes(fastify) {
    fastify.post("/register", register);
    fastify.post("/login", login);
}