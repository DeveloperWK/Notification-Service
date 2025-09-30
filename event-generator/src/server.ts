import { configDotenv } from "dotenv";
import APP from "./APP";
import redis_client from "./configs/redis.config";
configDotenv();
const _PORT = process.env.PORT;
(async () => {
  await redis_client.connect();
  APP.listen(_PORT, () => {
    console.log(`server is running port ${_PORT}`);
  });
})();
