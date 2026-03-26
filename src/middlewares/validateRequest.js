export const validateRequest = (schema) => {
    return async (request, reply) => {
        const { error, value } = schema.validate(request.body, {
            abortEarly: false,
            stripUnknown: true,
        });

        if (error) {
            return reply.code(400).send({
                message: "Validation Error",
                errors: error.details.map((err) => err.message),
            });
        }

        request.body = value; // sanitized data
    };
};