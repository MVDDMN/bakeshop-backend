import Product from "../models/product.model.js";

export const getAllProducts = async (request, reply) => {
    const products = await Product.find();
    reply.send(products);
};

export const createProduct = async (request, reply) => {
    const product = await Product.create(request.body);
    reply.code(201).send(product);
};