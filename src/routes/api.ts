import express from 'express';
export const api = express.Router();
api.get('/health', (_req, res) => {
  res.status(200).json({ status: 'ok', timestamp: new Date().toISOString() });
});
api.get('/info', (_req, res) => {
  res.json({ name: "a family app where parents can create their own family dashboard that they can add features to that can be used by the whole family e.g. dinner schedule, chores, pocket money, family calendar etc. The app is loaded with helpful features and has a membership for each member of the family ie mum, dad, kids, grandparents", description: "Modern a family app where parents can create their own family dashboard that they can add features to that can be used by the whole family e.g. dinner schedule, chores, pocket money, family calendar etc. The app is loaded with helpful features and has a membership for each member of the family ie mum, dad, kids, grandparents app with enterprise quality.", quality: 'enterprise' });
});
export default api;
