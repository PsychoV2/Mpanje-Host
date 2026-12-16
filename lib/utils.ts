import { pricing } from "@/config/site";
export const money = (n: number | null) => (n === null ? "Contact us" : `${pricing.currency} ${n.toLocaleString("en-US")}`);
export const cx = (...c: (string | false | undefined)[]) => c.filter(Boolean).join(" ");
