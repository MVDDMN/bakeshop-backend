import app from "./app.js";
import { env } from "./config/env.config.js";

const PORT = env.PORT;

app.listen({ port: PORT, host: "0.0.0.0" }, (err, address) => {
    if (err) {
        app.log.error(err);
        process.exit(1);
    }
    console.log(`Server running at ${address}`);
});