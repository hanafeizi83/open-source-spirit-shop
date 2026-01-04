import { PotionType } from "@/types/github";
import {
  PotionCardInfo,
  PotionHeader,
  PotionStats,
} from "@/components/potion/PotionCommen";
import { CalendarIcon, CodeIcon, GithubIcon, StarIcon } from "lucide-react";
import Image from "next/image";
import { Badge } from "@/components/ui/badge";

interface PotionInfoProps {
  potion: PotionType;
}

const magicalClass = {
  ice: "potion-ice",
  electric: "potion-electric",
  fire: "potion-fire",
};

const PotionInfo = ({ potion }: PotionInfoProps) => {
  const {
    name,
    forks_count,
    stargazers_count,
    magicalType,
    language,
    owner,
    potionEffect,
    updated_at,
    description,
    topics,
  } = potion;

  const brewingDifficulty = (forks_count / (stargazers_count || 1)) * 100;
  const potency = Math.min(
    5,
    Math.max(1, Math.floor(stargazers_count / 50000))
  );
  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-purple-200 font-bold text-4xl mb-2">
          Potion Detail
        </h1>
        <p className="text-purple-300/70">
          Discover the magical properties of this enchanted brew
        </p>
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column  */}
        <div className="md:col-span-1">
          <div
            className={`p-6 rounded-2xl border border-magic-purple/20 h-full ${
              magicalClass[magicalType as keyof typeof magicalClass]
            }`}
          >
            <PotionHeader owner={owner} name={name} size="medium" />
            <div className="space-y-4">
              <PotionCardInfo title="Effect">
                <p>{potionEffect}</p>
              </PotionCardInfo>

              <PotionCardInfo title="Github Stats">
                <PotionStats stars={stargazers_count} forks={forks_count} />
              </PotionCardInfo>

              <PotionCardInfo title="Language">
                <div className="flex items-center gap-2">
                  <CodeIcon className="h-4 w-4 text-green-400" />
                  <span>{language}</span>
                </div>
              </PotionCardInfo>

              <PotionCardInfo title="Last Updated">
                <div className="flex items-center gap-2">
                  <CalendarIcon className="h-4 w-4 text-purple-400" />
                  <span>
                    {new Date(updated_at).toLocaleDateString("en-US", {
                      year: "numeric",
                      month: "long",
                      day: "numeric",
                    })}
                  </span>
                </div>
              </PotionCardInfo>
            </div>
          </div>
        </div>
        {/* Right Column  */}
        <div className="md:col-span-2">
          <div className="p-6 rounded-2xl border border-magic-purple/20 mb-6">
            <div className="flex items-center justify-between">
              <h2 className="text-2xl font-bold mb-4 text-transparent bg-clip-text bg-linear-to-r from-magic-light-purple via-magic-purple to-magic-pink">
                Repository Details
              </h2>
              <a
                className="bg-magic-pink rounded-md px-4 py-2 flex items-center gap-2 hover:bg-magic-pink/80 transition-colors duration-300"
                href={`https://github.com/${owner.login}/${name}`}
              >
                <GithubIcon className="w-4 h-4 " />
                View on Github
              </a>
            </div>
            <p className="text-foreground/80 mb-6">{description}</p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
              <PotionCardInfo title="Organization">
                <div className="flex items-center gap-2">
                  <div className="relative rounded-full bg-secondary/50 overflow-hidden ring-2 ring-purple-500/20 w-8 h-8">
                    <Image
                      src={owner.avatar_url}
                      alt={owner.login}
                      className="object-cover"
                      fill
                    />
                  </div>
                  <span>{owner.login}</span>
                </div>
              </PotionCardInfo>
              <PotionCardInfo title="Repository Name">
                <p>{name}</p>
              </PotionCardInfo>
            </div>
            <div className="mb-6">
              <PotionCardInfo title="Topics">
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
              </PotionCardInfo>
            </div>
          </div>
          <div className="p-6 rounded-2xl border border-magic-purple/20">
            <h3 className="text-xl font-semibold mb-4 bg-clip-text text-transparent  bg-linear-to-r from-magic-light-purple via-magic-purple to-magic-pink">
              Magical Properties
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
              <PotionCardInfo title="Brewing Defficalty">
                <div className="flex items-center gap-2">
                  <div className="relative w-full h-2 bg-secondary/50 rounded-full overflow-hidden">
                    <div
                      className="absolute h-full bg-linear-to-r from-magic-purple to-magic-pink rounded-full"
                      style={{ width: `${brewingDifficulty}%` }}
                    ></div>
                  </div>
                  <span>{brewingDifficulty.toFixed(0)}%</span>
                </div>
              </PotionCardInfo>
              <PotionCardInfo title="Potency">
                <div className="flex items-center">
                  {Array.from({ length: potency }).map((_, i) => (
                    <span key={i} className="text-yellow-400">
                      <StarIcon className="w-5 h-5" fill="currentColor" />
                    </span>
                  ))}
                </div>
              </PotionCardInfo>
            </div>
            <div className="mb-6">
              <PotionCardInfo title="Notes from the Alchemist">
                <p className="italic text-sm">
                  &qout;This powerful brew contains the essence of open source
                  magic, harnessed from the contributions of developers
                  worldwide. Use it wisely to enhance your coding abilities and
                  bring your digital creations to life &qout;
                </p>
              </PotionCardInfo>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PotionInfo;
