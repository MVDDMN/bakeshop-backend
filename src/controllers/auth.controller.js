import User from "../models/user.model.js";

export const register = async (request, reply) => {
    const { name, email, password } = request.body;

    const existing = await User.findOne({ email });
    if (existing) return reply.code(400).send({ message: "Email already exists" });

    const user = await User.create({ name, email, password }); // password already hashed by middleware
    const token = request.jwtSign({ id: user._id });

    reply.send({ user, token });
};

export const login = async (request, reply) => {
    const { email, password } = request.body;
    const user = await User.findOne({ email });
    if (!user) return reply.code(400).send({ message: "Invalid credentials" });

    const isMatch = await user.comparePassword(password);
    if (!isMatch) return reply.code(400).send({ message: "Invalid credentials" });

    const token = request.jwtSign({ id: user._id });
    reply.send({ user, token });
};