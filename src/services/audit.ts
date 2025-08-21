import { AuditLog } from '../models/AuditLog';

export const logSecurityEvent = (event) => {
  const auditLog = new AuditLog(event);
  auditLog.save();
};