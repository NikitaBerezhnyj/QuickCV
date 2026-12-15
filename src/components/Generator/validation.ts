export const isEmail = (v: string) => !v || /^\S+@\S+\.\S+$/.test(v);
export const isUrl = (v: string) => !v || /^(https?:\/\/)?[^\s/.]+\.\S+$/.test(v);
export const isYear = (v: string) => !v || /^\d{4}$/.test(v);

export const YEAR_ERROR = "Use a four-digit year, for example 2020.";
