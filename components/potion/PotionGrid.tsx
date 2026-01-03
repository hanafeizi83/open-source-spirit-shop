import { PotionType } from "@/types/github";
import PotionCard from "./PotionCard";

interface PotionGridProps {
  potions: PotionType[];
}
const PotionGrid = ({ potions }: PotionGridProps) => {
  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {potions.map((potion: PotionType, index: number) => {
        return <PotionCard key={`${potion.full_name}_${index}`} {...potion} />;
      })}
    </div>
  );
};

export default PotionGrid;
