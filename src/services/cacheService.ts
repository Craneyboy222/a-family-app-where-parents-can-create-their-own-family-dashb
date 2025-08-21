import Redis from 'ioredis';

const redis = new Redis();

export const cacheService = {
  setCache: async (key: string, value: string, ttl: number) => {
    try {
      await redis.set(key, value, 'EX', ttl);
    } catch (error) {
      console.error('Cache set error:', error);
    }
  },

  getCache: async (key: string) => {
    try {
      return await redis.get(key);
    } catch (error) {
      console.error('Cache get error:', error);
      return null;
    }
  }
};