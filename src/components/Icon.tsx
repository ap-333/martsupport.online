import {
  Scale,
  Home,
  Cpu,
  Hammer,
  Search,
  Layers,
  Puzzle,
  MessageCircle,
  Users,
  ClipboardList,
  Phone,
  Tag,
  type LucideIcon,
} from "lucide-react";
import type { IconName } from "@/config/content";

const map: Record<IconName, LucideIcon> = {
  scale: Scale,
  home: Home,
  cpu: Cpu,
  hammer: Hammer,
  search: Search,
  layers: Layers,
  puzzle: Puzzle,
  message: MessageCircle,
  users: Users,
  clipboard: ClipboardList,
  phone: Phone,
  tag: Tag,
};

export default function Icon({ name, className = "h-6 w-6" }: { name: IconName; className?: string }) {
  const C = map[name];
  return <C className={className} aria-hidden="true" />;
}
