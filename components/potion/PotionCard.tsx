import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { getMagicalTypeIcon } from "@/utils";
import { Badge } from "@/components/ui/badge";
import { PotionType } from "@/types/github";
import Link from "next/link";
import { PotionHeader, PotionStats } from "./PotionCommen";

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
  owner,
  magicalType,
  potionEffect,
  stargazers_count,
  forks_count,
}: PotionType) => {
  return (
    <>
      <Link href={`/potions/${full_name.replace("/", "_")}`} prefetch={false}>
        <Card
          className={`potion-card relative cursor-pointer h-full gap-4 group duration-300
      ${magicalClass[magicalType as keyof typeof magicalClass]}`}
        >
          <div className="absolute top-4 right-4 z-10">
            {getMagicalTypeIcon(magicalType)}
          </div>
          <CardHeader className="p-6 pb-0">
            <PotionHeader owner={owner} name={name} />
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
              <PotionStats
                stars={stargazers_count}
                forks={forks_count}
                classNames=" items-center text-xs text-muted-foreground"
              />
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
    </>
  );
};

export default PotionCard;
