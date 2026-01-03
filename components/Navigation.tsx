import { SparklesIcon } from "lucide-react";
import Link from "next/link";

const Navigation = () => {
  return (
    <header className="container mx-auto py-4 flex items-center justify-between">
      <Link href="/" className="flex items-center gap-2">
        <SparklesIcon className="text-magic-purple w-6 h-6" />
        <span className="text-magic-purple font-bold text-xl">Spirit Shop</span>
      </Link>

      <Link
        href="/mystery-potion"
        className="text-foreground bg-secondary rounded-lg hover:bg-secondary/80 transition-colors px-4 py-2"
      >
        Mystery Potion 🔥
      </Link>
    </header>
  );
};

export default Navigation;
