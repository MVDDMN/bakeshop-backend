import User from "../models/user.model.js";

export const getAllUsers = async (request, reply) => {
    const users = await User.find();
    reply.send(users);
};