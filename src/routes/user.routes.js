import { getAllUsers } from "../controllers/user.controller.js";

export default async function routes(fastify) {
    fastify.get("/", {
        preHandler: [fastify.authenticate]
    }, getAllUsers);

}