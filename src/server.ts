import app from "./app";
import { env } from "./core/config/env.config";

app.listen(env.PORT, () => {
  console.log(`Server running on port ${env.PORT} [${env.NODE_ENV}]`);
});
