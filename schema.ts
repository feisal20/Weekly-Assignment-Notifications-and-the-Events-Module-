import { z } from 'zod';
export const notificationSchema = z.object({ id:z.string().uuid(), userId:z.string().min(1), type:z.string().min(1), title:z.string().min(1).max(160), message:z.string().min(1).max(500), read:z.boolean().default(false), createdAt:z.string().datetime(), data:z.record(z.unknown()).default({}) });
export const createNotificationSchema = notificationSchema.omit({id:true,read:true,createdAt:true});
export type Notification = z.infer<typeof notificationSchema>;
