import PotionInfo from "@/components/potion/PotionInfo";
import { fetchPotion } from "@/lib/github";
import { notFound } from "next/navigation";

export async function generateStaticParams() {
  const populerRepo = [
    "facebook/react",
    "tailwindlabs/tailwindcss",
    "nodejs/node",
    "vercel/next.js",
    "typescript/TypeScript",
  ];

  return populerRepo.map((repo) => ({
    slug: repo.replace("/", "_"),
  }));
}

const PotionPage = async ({
  params,
}: {
  params: Promise<{ slug: string }>;
}) => {
  const { slug } = await params;
  const [owner, repo] = slug.split("_");
  const potion = await fetchPotion(owner, repo);

  if (!owner || !repo) {
    notFound();
  }

  if (!potion) {
    notFound();
  }

  return <PotionInfo potion={potion} />;
};

export default PotionPage;
