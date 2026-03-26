import { createProduct } from "../controllers/product.controller.js";
import { productSchema } from "../utils/validator.js";
import { validateRequest } from "../middlewares/validateRequest.js";

export default async function routes(fastify) {
    fastify.post("/", {
        preHandler: [fastify.authenticate, validateRequest(productSchema)]
    }, createProduct);

    // Example GET route
    fastify.get("/", {
        preHandler: [fastify.authenticate]
    }, async (request, reply) => {
        return { message: "List products" };
    });
}