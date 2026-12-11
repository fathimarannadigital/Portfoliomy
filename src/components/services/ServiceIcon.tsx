import React from "react";
import {
  PenTool,
  Share2,
  Globe,
  Target,
  Search,
  Sparkles,
  Lightbulb,
} from "lucide-react";
import type { ServiceIconName } from "@/data/services";

const ICON_MAP = {
  PenTool,
  Share2,
  Globe,
  Target,
  Search,
  Sparkles,
  Lightbulb,
};

export default function ServiceIcon({
  name,
  className = "h-6 w-6",
}: {
  name: ServiceIconName;
  className?: string;
}) {
  const Icon = ICON_MAP[name] ?? Sparkles;
  return <Icon className={className} aria-hidden="true" />;
}
