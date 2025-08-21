import Redis from 'ioredis';

const redisClient = new Redis({
  host: process.env.REDIS_HOST || 'localhost',
  port: parseInt(process.env.REDIS_PORT, 10) || 6379,
});

export const cacheGet = async (key: string): Promise<string | null> => {
  return redisClient.get(key);
};

export const cacheSet = async (key: string, value: string, expiry: number = 3600): Promise<void> => {
  await redisClient.set(key, value, 'EX', expiry);
};

export default redisClient;