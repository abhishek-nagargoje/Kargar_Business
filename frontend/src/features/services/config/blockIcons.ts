import {
  Activity,
  AlertTriangle,
  Award,
  BadgeCheck,
  BatteryCharging,
  BatteryWarning,
  Box,
  Brush,
  Building,
  Building2,
  CalendarCheck,
  CheckCircle,
  ClipboardCheck,
  Factory,
  Fan,
  FileCheck,
  FileQuestion,
  GraduationCap,
  HardHat,
  Heart,
  Home,
  Maximize,
  Network,
  Package,
  PhoneCall,
  PlusSquare,
  Power,
  Receipt,
  RefreshCw,
  Server,
  Shield,
  ShieldCheck,
  Sparkles,
  Store,
  TrendingDown,
  Users,
  Wind,
  Wrench,
  Zap,
} from 'lucide-react';
import type { ElementType } from 'react';

/**
 * Icons that service content blocks may reference by `iconKey` (kebab-case lucide names).
 *
 * Previously FeatureGridSection and CollectionSection did `import * as LucideIcons` and searched it
 * at runtime, which pulled the whole lucide library (~1,500 icons) into the main bundle for every
 * page. Only the keys used in src/features/services/config are listed here — add an entry when a
 * new iconKey is introduced (an unknown key falls back and logs a warning in development).
 */
const BLOCK_ICONS: Record<string, ElementType> = {
  activity: Activity,
  'alert-triangle': AlertTriangle,
  award: Award,
  'badge-check': BadgeCheck,
  'battery-charging': BatteryCharging,
  'battery-warning': BatteryWarning,
  box: Box,
  brush: Brush,
  building: Building,
  'building-2': Building2,
  'calendar-check': CalendarCheck,
  'check-circle': CheckCircle,
  'clipboard-check': ClipboardCheck,
  factory: Factory,
  fan: Fan,
  'file-check': FileCheck,
  'file-question': FileQuestion,
  'graduation-cap': GraduationCap,
  'hard-hat': HardHat,
  heart: Heart,
  home: Home,
  maximize: Maximize,
  network: Network,
  package: Package,
  'phone-call': PhoneCall,
  'plus-square': PlusSquare,
  power: Power,
  receipt: Receipt,
  'refresh-cw': RefreshCw,
  server: Server,
  shield: Shield,
  'shield-check': ShieldCheck,
  sparkles: Sparkles,
  store: Store,
  'trending-down': TrendingDown,
  users: Users,
  wind: Wind,
  wrench: Wrench,
  zap: Zap,
};

export function resolveBlockIcon(key: string | undefined, fallback: ElementType): ElementType {
  if (!key) return fallback;
  const icon = BLOCK_ICONS[key.toLowerCase()];
  if (!icon && import.meta.env.DEV) console.warn(`[services] Unknown iconKey "${key}" — add it to blockIcons.ts`);
  return icon ?? fallback;
}
