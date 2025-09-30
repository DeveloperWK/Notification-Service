import redis_client from "./configs/redis.config";
interface event {
  recipientId: string;
  data: {
    likerId: string;
    postId: string;
  };
}
(async () => {
  await redis_client.connect();
  console.log("Connected to Redis");
})();
(async () => {
  redis_client.subscribe("POST_LIKED", (message) => {
    console.log("👍 Received event for liking a post...");
    const events = JSON.parse(message);
    events.map((event: event) => {
      console.log(`\nRecipient Id: ${event.recipientId}`);
      console.log(`Like Id, ${event.data.likerId}`);
      console.log(`Post Id"${event.data.postId}"\n`);
    });
  });
  redis_client.subscribe("token_created", (message) => {
    console.log(message);
  });
})();
