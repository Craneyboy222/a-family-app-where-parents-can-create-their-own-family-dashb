export interface SecurityEvent {
  type: string;
  message: string;
  userId: number;
  timestamp: Date;
}