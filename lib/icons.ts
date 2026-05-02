/**
 * Typed icon registry — maps icon name strings from content files to
 * lucide-react components. Add entries when new icon names are used in
 * site-content.ts, portfolio.ts, or blog-posts.ts.
 *
 * Using a registry instead of dynamic import keeps tree-shaking intact
 * (only icons in this map are bundled) and gives a type error when an
 * icon name in content doesn't exist here.
 */
import {
  ArrowRight,
  BarChart2,
  CheckCircle2,
  ChevronDown,
  Clock,
  Eye,
  Gauge,
  Globe,
  Globe2,
  HeartHandshake,
  Infinity,
  Mail,
  MapPin,
  Minus,
  Monitor,
  Palette,
  PenLine,
  Phone,
  Plus,
  Rocket,
  Rss,
  Search,
  Send,
  Share2,
  ShieldCheck,
  Star,
  Target,
  TrendingUp,
  Users,
  X,
  Zap,
  type LucideProps,
} from "lucide-react";
import type { ComponentType } from "react";

export const ICON_MAP = {
  ArrowRight,
  BarChart2,
  CheckCircle2,
  ChevronDown,
  Clock,
  Eye,
  Gauge,
  Globe,
  Globe2,
  HeartHandshake,
  Infinity,
  Mail,
  MapPin,
  Minus,
  Monitor,
  Palette,
  PenLine,
  Phone,
  Plus,
  Rocket,
  Rss,
  Search,
  Send,
  Share2,
  ShieldCheck,
  Star,
  Target,
  TrendingUp,
  Users,
  X,
  Zap,
} as const satisfies Record<string, ComponentType<LucideProps>>;

export type IconName = keyof typeof ICON_MAP;

/** Renders a lucide icon by name string. Returns null for unknown names. */
export function getIcon(name: string): ComponentType<LucideProps> | null {
  return (ICON_MAP as Record<string, ComponentType<LucideProps>>)[name] ?? null;
}
