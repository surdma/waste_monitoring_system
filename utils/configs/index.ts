import { StatusConfig, PriorityConfig } from '@/interfaces';
import { RobotStatus, AlertPriority, BinStatus, AirQualityStatus } from '@/types';
import { 
  PlayCircle, 
  PauseCircle, 
  Zap, 
  Wrench, 
  AlertTriangle, 
  AlertCircle, 
  Bot 
} from 'lucide-react';


export const getStatusConfig = (status: RobotStatus): StatusConfig => {
  switch (status) {
    case 'Active': 
      return { 
        color: 'from-emerald-500 to-green-500', 
        textColor: 'text-emerald-500',
        bgColor: 'bg-emerald-500/10',
        icon: PlayCircle,
        pulse: true
      };
    case 'Idle': 
      return { 
        color: 'from-blue-500 to-indigo-500', 
        textColor: 'text-blue-500',
        bgColor: 'bg-blue-500/10',
        icon: PauseCircle,
        pulse: false
      };
    case 'Charging': 
      return { 
        color: 'from-yellow-500 to-amber-500', 
        textColor: 'text-yellow-500',
        bgColor: 'bg-yellow-500/10',
        icon: Zap,
        pulse: true
      };
    case 'Maintenance': 
      return { 
        color: 'from-purple-500 to-violet-500', 
        textColor: 'text-purple-500',
        bgColor: 'bg-purple-500/10',
        icon: Wrench,
        pulse: false
      };
    case 'Emergency': 
      return { 
        color: 'from-red-500 to-rose-500', 
        textColor: 'text-red-500',
        bgColor: 'bg-red-500/10',
        icon: AlertTriangle,
        pulse: true
      };
    case 'Offline': 
      return { 
        color: 'from-gray-500 to-slate-500', 
        textColor: 'text-gray-500',
        bgColor: 'bg-gray-500/10',
        icon: AlertCircle,
        pulse: false
      };
    default: 
      return { 
        color: 'from-gray-500 to-slate-500', 
        textColor: 'text-gray-500',
        bgColor: 'bg-gray-500/10',
        icon: Bot,
        pulse: false
      };
  }
};

export const getPriorityConfig = (priority: AlertPriority): PriorityConfig => {
  switch (priority) {
    case 'Critical': return { color: 'bg-red-500', textColor: 'text-red-500', bgColor: 'bg-red-500/10' };
    case 'High': return { color: 'bg-orange-500', textColor: 'text-orange-500', bgColor: 'bg-orange-500/10' };
    case 'Medium': return { color: 'bg-yellow-500', textColor: 'text-yellow-500', bgColor: 'bg-yellow-500/10' };
    case 'Low': return { color: 'bg-blue-500', textColor: 'text-blue-500', bgColor: 'bg-blue-500/10' };
    default: return { color: 'bg-gray-500', textColor: 'text-gray-500', bgColor: 'bg-gray-500/10' };
  }
};

export const getBinStatusConfig = (status: BinStatus): PriorityConfig => {
  switch (status) {
    case 'Empty': return { color: 'bg-slate-500', textColor: 'text-slate-500', bgColor: 'bg-slate-500/10' };
    case 'Low': return { color: 'bg-blue-500', textColor: 'text-blue-500', bgColor: 'bg-blue-500/10' };
    case 'Medium': return { color: 'bg-yellow-500', textColor: 'text-yellow-500', bgColor: 'bg-yellow-500/10' };
    case 'High': return { color: 'bg-orange-500', textColor: 'text-orange-500', bgColor: 'bg-orange-500/10' };
    case 'Critical': return { color: 'bg-red-500', textColor: 'text-red-500', bgColor: 'bg-red-500/10' };
    case 'Overflow': return { color: 'bg-purple-500', textColor: 'text-purple-500', bgColor: 'bg-purple-500/10' };
    default: return { color: 'bg-gray-500', textColor: 'text-gray-500', bgColor: 'bg-gray-500/10' };
  }
};

export const getAirQualityConfig = (status: AirQualityStatus): PriorityConfig => {
  switch (status) {
    case 'Excellent': return { color: 'bg-emerald-500', textColor: 'text-emerald-500', bgColor: 'bg-emerald-500/10' };
    case 'Good': return { color: 'bg-green-500', textColor: 'text-green-500', bgColor: 'bg-green-500/10' };
    case 'Moderate': return { color: 'bg-yellow-500', textColor: 'text-yellow-500', bgColor: 'bg-yellow-500/10' };
    case 'Poor': return { color: 'bg-orange-500', textColor: 'text-orange-500', bgColor: 'bg-orange-500/10' };
    case 'Hazardous': return { color: 'bg-red-500', textColor: 'text-red-500', bgColor: 'bg-red-500/10' };
    default: return { color: 'bg-gray-500', textColor: 'text-gray-500', bgColor: 'bg-gray-500/10' };
  }
};