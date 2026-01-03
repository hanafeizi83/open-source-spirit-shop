import { FlameIcon, SnowflakeIcon, SparklesIcon, ZapIcon } from "lucide-react";
export const MAGICAL_TYPE = [
  {
    id: "fire",
    value: "🔥",
    label: "Fire_type",
    icon: <FlameIcon className="text-element-fire" />,
  },
  {
    id: "ice",
    value: "🧊",
    label: "Ice_type",
    icon: <SnowflakeIcon className="text-element-ice" />,
  },
  {
    id: "electric",
    value: "⚡",
    label: "Electric_type",
    icon: <ZapIcon className="text-element-electric" />,
  },
  {
    id: "all",
    value: "✨",
    label: "All",
    icon: <SparklesIcon className="text-magic-purple" />,
  },
];
