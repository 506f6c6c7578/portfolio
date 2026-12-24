import {
  Boxes,
  Code,
  Network,
  Server,
  ShieldCheck,
  SquareTerminal,
  type LucideIcon,
} from "lucide-react";
import type { PublicationCategory } from "@/config/publications";

export const projectIcons: Record<PublicationCategory<"projects">, LucideIcon> = {
  development: Code,
  linux: SquareTerminal,
  networking: Network,
  cybersecurity: ShieldCheck,
  virtualization: Boxes,
  homelab: Server,
};
