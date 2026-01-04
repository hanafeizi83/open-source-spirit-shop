import { cn } from "@/lib/utils";
import { FormatNumber } from "@/utils/constans";
import { PackageIcon, StarIcon } from "lucide-react";
import Image from "next/image";
import { ReactNode } from "react";

interface PotionHeaderProps {
  owner: { login: string; avatar_url: string };
  name: string;
  size?: "medium" | "small";
}
export const PotionHeader = ({
  owner: { login, avatar_url },
  name,
  size = "small",
}: PotionHeaderProps) => {
  return (
    <div
      className={cn("flex items-center", size === "medium" ? "mb-6" : " mb-2")}
    >
      <div
        className={cn(
          "flex items-center mr-3 justify-center rounded-full bg-secondary/50",
          size === "medium" ? "w-12 h-12" : "w-10 h-10"
        )}
      >
        <div
          className={cn(
            "relative rounded-full bg-secondary/50 overflow-hidden ring-2 ring-purple-500/20",
            size === "medium" ? "w-12 h-12" : "w-10 h-10"
          )}
        >
          <Image src={avatar_url} alt={login} fill className="object-cover" />
        </div>
      </div>
      <div>
        <h3
          className={cn(
            "font-bold",
            size === "medium" ? "text-xl" : "text-base"
          )}
        >
          {name}
        </h3>
        <p className="text-xs text-muted-foreground">{login}</p>
      </div>
    </div>
  );
};
interface PotionCardInfoProps {
  title: string;
  children?: ReactNode;
}
export const PotionCardInfo = ({ title, children }: PotionCardInfoProps) => {
  return (
    <div className="p-4 rounded-lg bg-background/40 border border-magic-purple/10">
      <h4 className="text-sm font-medium text-magic-light-purple mb-2">
        {title}
      </h4>
      {children}
    </div>
  );
};
interface PotionStatsProps {
  forks: number;
  stars: number;
  classNames?: string;
}
export const PotionStats = ({ forks, stars, classNames }: PotionStatsProps) => {
  return (
    <div className={cn("flex justify-between", classNames)}>
      <div className="flex items-center gap-1">
        <StarIcon className="w-3.5 h-3.5 text-yellow-400" />
        <span>{FormatNumber(stars)}</span>
      </div>
      <div className="flex items-center gap-1">
        <PackageIcon className="w-3.5 h-3.5 text-blue-400" />
        <span>{FormatNumber(forks)}</span>
      </div>
    </div>
  );
};
