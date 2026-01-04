import { PotionType } from "@/types/github";
import {
  PotionCardInfo,
  PotionHeader,
  PotionStats,
} from "@/components/potion/PotionCommen";
import { CalendarIcon, CodeIcon } from "lucide-react";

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
  } = potion;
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
        <div className="md:grid-cols-2">
          <div
            className={`p-6 rounded-2xl border border-magic-purple/20 h-full ${
              magicalClass[magicalType as keyof typeof magicalClass]
            }`}
          >
            <PotionHeader owner={owner} name={name} size="medium"/>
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
      </div>
    </div>
  );
};

export default PotionInfo;
