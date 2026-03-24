import { getAllUsers } from "../controllers/user.controller.js";
import authPlugin from "../plugins/auth.plugin.js";

export default async function routes(fastify) {
    fastify.register(authPlugin);
    fastify.get("/", { preHandler: [fastify.authenticate] }, getAllUsers);
}