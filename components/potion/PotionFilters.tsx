import { MAGICAL_TYPE } from "@/utils/constans";
import Link from "next/link";
const magicalClass = {
  ice: "from-element-ice/20",
  electric: "from-element-electric/20",
  fire: "from-element-fire/20",
};
const PotionFilters = () => {
  return (
    <div className="flex items-center gap-4">
      {MAGICAL_TYPE.map(({ id, icon, label }) => (
        <Link
          key={id}
          className={`filter-pill flex items-center gap-2 bg-linear-to-br to-transparent ${
            magicalClass[id as keyof typeof magicalClass]
          }`}
          href={id === "all" ? "/" : `?type=${id}`}
        >
          {icon}
          {label}
        </Link>
      ))}
    </div>
  );
};

export default PotionFilters;
