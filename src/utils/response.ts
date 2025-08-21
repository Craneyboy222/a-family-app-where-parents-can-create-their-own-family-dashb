export const createResponse = (status: number, data: any) => {
  return {
    status,
    data,
    timestamp: new Date().toISOString()
  };
};