export interface QueryResult<T> {
  rows: T[];
  rowCount: number;
}

export type QueryFunction = <T>(text: string, params?: any[]) => Promise<QueryResult<T>>;