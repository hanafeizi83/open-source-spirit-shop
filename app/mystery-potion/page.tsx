import PotionInfo from "@/components/potion/PotionInfo";
import { fetchRandomTrendingPotion } from "@/lib/github";
import { notFound } from "next/navigation";

export async function generateMetadata() {
  const potion = await fetchRandomTrendingPotion();

  return {
    title: `MyStery Potion ${potion?.name}`,
    description: potion?.description,
    alternates: {
      canonical: `/mystery-potion`,
    },
  };
}

const MySteryPotionPage = async () => {
  const potion = await fetchRandomTrendingPotion();

  if (!potion) {
    notFound();
  }
  return <PotionInfo potion={potion} />;
};

export default MySteryPotionPage;
