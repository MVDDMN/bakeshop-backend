import Fastify from "fastify";
import cors from "@fastify/cors";
import fastifyJwt from "@fastify/jwt";
import { config } from "dotenv";
import { env } from "./config/env.config.js";
import authRoutes from "./routes/auth.routes.js";
import userRoutes from "./routes/user.routes.js";
import productRoutes from "./routes/product.routes.js";
import { connectDB } from "./config/db.config.js";

config(); // Load .env

const app = Fastify({ logger: true });

// Plugins
app.register(cors);
app.register(fastifyJwt, { secret: env.JWT_SECRET });

// Replace process.env usage
connectDB(env.MONGO_URI);

// Routes
app.register(authRoutes, { prefix: "/api/v1/auth" });
app.register(userRoutes, { prefix: "/api/v1/users" });
app.register(productRoutes, { prefix: "/api/v1/products" });

export default app;