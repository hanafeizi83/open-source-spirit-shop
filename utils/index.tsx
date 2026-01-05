import { MAGICAL_TYPE } from "./constans";

const isDev = process.env.NODE_ENV === "development";
export const ORIGIN_URL = isDev ? "http://localhost:3000" : "https://open-source-spirit-shop.vercel.app";

export const getMagicalTypeIcon = (magicalType: string) => {
  return MAGICAL_TYPE.filter((type) => magicalType === type.id)[0].icon
};

