import type { ComponentType } from 'react';
import { CalendarDays } from 'lucide-react';
import { EventsPage } from '../modules/events/EventsPage';

export interface PlatformModule {
  id: string;
  name: string;
  path: string;
  description?: string;
  enabled: boolean;
  navigationLabel?: string;
  icon?: ComponentType<{ size?: number }>;
  component?: ComponentType;
}

// Add modules here as the platform grows. Disabled modules are excluded from navigation/routes.
export const platformModules: PlatformModule[] = [{ id:'events', name:'Events', path:'/events', description:'Discover community events', enabled: import.meta.env.VITE_FEATURE_EVENTS !== 'false', navigationLabel:'Events', icon:CalendarDays, component:EventsPage }];

export function getEnabledModules(modules: PlatformModule[] = platformModules): PlatformModule[] {
  return modules.filter((module) => module.enabled);
}
