import { MAGICAL_TYPE } from "./constans";

export const getMagicalTypeIcon = (magicalType: string) => {
  return MAGICAL_TYPE.filter((type) => magicalType === type.id)[0].icon
};

