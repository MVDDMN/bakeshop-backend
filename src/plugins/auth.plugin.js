export default async function auth(fastify) {
    fastify.decorate("authenticate", async (request, reply) => {
        try {
            await request.jwtVerify();
        } catch (err) {
            reply.code(401).send({ message: "Unauthorized" });
        }
    });
}