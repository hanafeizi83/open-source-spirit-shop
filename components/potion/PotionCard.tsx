import { Card, CardContent, CardHeader } from "@/components/ui/card";
import Image from "next/image";
import { getMagicalTypeIcon } from "@/utils";
import { PackageIcon, StarIcon } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { PotionType } from "@/types/github";
import { FormatNumber } from "@/utils/constans";
import Link from "next/link";

const magicalClass = {
  ice: "potion-ice",
  electric: "potion-electric",
  fire: "potion-fire",
};
const PotionCard = ({
  full_name,
  name,
  topics,
  description,
  owner: { login, avatar_url },
  magicalType,
  potionEffect,
  stargazers_count,
  forks_count,
}: PotionType) => {
  return (
    <Link href={`/potions/${full_name.replace("/", "_")}`} prefetch={false}>
      <Card
        className={`potion-card relative cursor-pointer h-full gap-4 group duration-300
      ${magicalClass[magicalType as keyof typeof magicalClass]}`}
      >
        <div className="absolute top-4 right-4 z-10">
          {getMagicalTypeIcon(magicalType)}
        </div>
        <CardHeader className="p-6 pb-0">
          <div className="flex items-center mb-2">
            <div className="flex items-center mr-3 justify-center rounded-full bg-secondary/50 ">
              <div className="w-10 h-10 relative rounded-full bg-secondary/50 overflow-hidden ring-2 ring-purple-500/20">
                <Image
                  src={avatar_url}
                  alt={login}
                  fill
                  className="object-cover"
                />
              </div>
            </div>
            <div>
              <h3 className="text-lg font-bold">{name}</h3>
              <p className="text-xs text-muted-foreground">{login}</p>
            </div>
          </div>
        </CardHeader>
        <CardContent className="px-6 pt-3">
          <p className="text-sm text-foreground/70 mt-3 mb-4 line-clamp-3 h-15 overflow-hidden text-ellipsis">
            {description}
          </p>
          <p className="text-sm text-magic-light-purple flex items-center gap-1.5 mb-1">
            <span>✨</span>
            Effect:{potionEffect}
          </p>
          <div className="mb-4">
            <div className="flex items-center justify-between text-xs text-muted-foreground">
              <div className="flex items-center gap-1">
                <StarIcon className="w-3.5 h-3.5 text-yellow-400" />
                <span>{FormatNumber(stargazers_count)}</span>
              </div>
              <div className="flex items-center gap-1">
                <PackageIcon className="w-3.5 h-3.5 text-blue-400" />
                <span>{FormatNumber(forks_count)}</span>
              </div>
            </div>
          </div>
          <div className="flex items-center flex-wrap gap-2">
            {topics.map((topic, index) => (
              <Badge
                key={index}
                className="bg-magic-purple/15 hover:bg-magic-purple/25 px-2 py-1 text-xs text-white/80"
              >
                {topic}
              </Badge>
            ))}
          </div>
        </CardContent>
      </Card>
    </Link>
  );
};

export default PotionCard;
