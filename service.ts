import { apiFetch } from '../../core/api';
export interface PlatformEvent {id:string;title:string;description:string;location:string;startsAt:string;endsAt:string;communityId?:string;createdBy:string;createdAt:string;}
export const getEvents=()=>apiFetch<{items:PlatformEvent[]}>('/api/events');
export const getEvent=(id:string)=>apiFetch<PlatformEvent>(`/api/events/${id}`);
export const createEvent=(input:Omit<PlatformEvent,'id'|'createdAt'>)=>apiFetch<PlatformEvent>('/api/events',{method:'POST',body:JSON.stringify(input)});
