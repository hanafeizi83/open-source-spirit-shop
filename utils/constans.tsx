import { FlameIcon, SnowflakeIcon, SparklesIcon, ZapIcon } from "lucide-react";

export const MAGICAL_TYPE = [
  {
    id: "fire",
    value: "🔥",
    label: "Fire-type",
    icon: <FlameIcon className="text-element-fire" />,
  },
  {
    id: "ice",
    value: "🧊",
    label: "Ice-type",
    icon: <SnowflakeIcon className="text-element-ice" />,
  },
  {
    id: "electric",
    value: "⚡",
    label: "Electric-type",
    icon: <ZapIcon className="text-element-electric" />,
  },
  {
    id: "all",
    value: "✨",
    label: "All",
    icon: <SparklesIcon className="text-magic-purple" />,
  },
];

export const FormatNumber = (num: number): string => {
  if (num > 1000000) {
    return `${(num / 1000).toFixed(2)}M`;
  } else if (num > 1000) {
    return `${(num / 1000).toFixed(0)}K `;
  }
  return num.toString();
};
