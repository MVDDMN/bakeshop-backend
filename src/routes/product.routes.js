import { productSchema } from "../utils/validator.js";
import { validateRequest } from "../middlewares/validateRequest.js";

fastify.post("/", {
    preHandler: [fastify.authenticate, validateRequest(productSchema)],
    handler: createProduct
});