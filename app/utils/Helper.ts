export const cleanInput = (value: string) => {
  value = value.replace(/^\s+/g, "");
  value = value.replace(/\s{2,}/g, " ");
  value = value.replace(/\s+$/g, " ");

  return value;
};