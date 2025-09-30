import { createClient } from "redis";
const redis_client = createClient({
  url: "redis://:wasi@localhost:6379",
});
redis_client.on("error", (err) => {
  console.log("Redis Client Error", err);
});
export default redis_client;
