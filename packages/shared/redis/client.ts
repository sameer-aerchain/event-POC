import Redis from "ioredis";

const redisOptions = {
  host: "localhost",
  port: 6379,
};

export const redisPublisher = new Redis(redisOptions);
export const redisSubscriber = new Redis(redisOptions);

export function createRedisClient() {
  return new Redis(redisOptions);
}
