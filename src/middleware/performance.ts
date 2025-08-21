import express from 'express';
import responseTime from 'response-time';
import { cacheGet, cacheSet } from '../services/cache';

const performanceMiddleware = express.Router();

performanceMiddleware.use(responseTime());

performanceMiddleware.use(async (req, res, next) => {
  const key = req.originalUrl;
  const cachedResponse = await cacheGet(key);
  if (cachedResponse) {
    res.send(JSON.parse(cachedResponse));
  } else {
    res.sendResponse = res.send;
    res.send = (body) => {
      cacheSet(key, JSON.stringify(body));
      res.sendResponse(body);
    };
    next();
  }
});

export default performanceMiddleware;