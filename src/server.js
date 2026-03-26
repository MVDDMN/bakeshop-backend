import app from "./app.js";
import { env } from "./config/env.config.js";

const startServer = async () => {
    try {
        await app.listen({ port: env.PORT, host: "0.0.0.0" });
        console.log(`Server running at http://localhost:${env.PORT}`);
    } catch (err) {
        app.log.error(err);
        process.exit(1);
    }
};

startServer();