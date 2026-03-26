import Fastify from "fastify";
import cors from "@fastify/cors";
import fastifyJwt from "@fastify/jwt";
import authPlugin from "./plugins/auth.plugin.js";
import { config } from "dotenv";

// Config
import { env } from "./config/env.config.js";
import { connectDB } from "./config/db.config.js";

// Routes
import authRoutes from "./routes/auth.routes.js";
import userRoutes from "./routes/user.routes.js";
import productRoutes from "./routes/product.routes.js";

config(); // Load .env

const app = Fastify({ logger: true });

// Plugins
app.register(cors);
app.register(fastifyJwt, { secret: env.JWT_SECRET });
app.register(authPlugin);

// Connect DB
connectDB(env.MONGO_URI);

// Routes under /api/v1
app.register(async function (api) {
    api.register(authRoutes, { prefix: "/auth" });
    api.register(userRoutes, { prefix: "/users" });
    api.register(productRoutes, { prefix: "/products" });
}, { prefix: "/api/v1" });

// Health check
app.get("/health", async () => ({ status: "OK" }));

export default app;