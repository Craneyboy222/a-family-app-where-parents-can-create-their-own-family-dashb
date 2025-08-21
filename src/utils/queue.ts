import { Queue } from 'bull';

const myQueue = new Queue('tasks');

export const addToQueue = async (data: any) => {
  await myQueue.add(data);
};