export const formatNumber = (value: number): string => {
  return value.toLocaleString();
};

export const toEnglishDigits = (value: string): string => {
  const persianDigits = ["۰", "۱", "۲", "۳", "۴", "۵", "۶", "۷", "۸", "۹"];
  const arabicDigits = ["٠", "١", "٢", "٣", "٤", "٥", "٦", "٧", "٨", "٩"];

  return value
    .split("")
    .map((char) => {
      const persianIndex = persianDigits.indexOf(char);
      if (persianIndex !== -1) {
        return persianIndex.toString();
      }
      const arabicIndex = arabicDigits.indexOf(char);
      if (arabicIndex !== -1) {
        return arabicIndex.toString();
      }
      return char;
    })
    .join("");
};
