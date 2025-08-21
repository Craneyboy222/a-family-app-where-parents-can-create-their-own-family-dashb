import fs from 'fs';

export const readFile = (path: string): string => {
  return fs.readFileSync(path, 'utf-8');
};

export const writeFile = (path: string, data: string) => {
  fs.writeFileSync(path, data);
};