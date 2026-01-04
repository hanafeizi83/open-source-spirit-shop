import PotionInfo from "@/components/potion/PotionInfo";
import { fetchRandomTrendingPotion } from "@/lib/github";
import { notFound } from "next/navigation";

const MySteryPotionPage = async() => {
  const potion = await fetchRandomTrendingPotion();

  if (!potion) {
    notFound();
  }
  return <PotionInfo potion={potion} />;
};

export default MySteryPotionPage;
