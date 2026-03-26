import bcrypt from "bcryptjs";

/**
 * Middleware to hash password in request body before saving user
 */
export const hashPassword = async (request, reply) => {
    if (!request.body.password) return;
    const salt = await bcrypt.genSalt(10);
    request.body.password = await bcrypt.hash(request.body.password, salt);
};