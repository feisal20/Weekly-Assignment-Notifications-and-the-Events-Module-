import { Router } from 'express';
import { z } from 'zod';
import { on } from '../../core/events.js';
import { listNotifications, markNotificationRead, notify, unreadCount } from './service.js';
export const notificationsRouter = Router();
const userQuery = z.string().min(1);
notificationsRouter.get('/',(req,res)=>{ const userId=userQuery.safeParse(req.query.userId); if(!userId.success) return res.status(400).json({error:'userId is required'}); return res.json({items:listNotifications(userId.data),unreadCount:unreadCount(userId.data)}); });
notificationsRouter.patch('/:id/read',(req,res)=>{ const userId=userQuery.safeParse(req.query.userId); if(!userId.success) return res.status(400).json({error:'userId is required'}); const item=markNotificationRead(userId.data,req.params.id); return item ? res.json(item) : res.status(404).json({error:'Notification not found'}); });
on('membership.joined', async ({payload})=>{ const userId=String(payload.userId ?? ''); const communityName=String(payload.communityName ?? 'a community'); if(userId) notify({userId,type:'membership.joined',title:'Welcome to the community',message:`You joined ${communityName}.`,data:{communityId:payload.communityId}}); });
