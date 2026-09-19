import Decimal from "break_infinity.js";
import { dec } from "./decimal";

/* Number formatting. Machine voice: tabular numerals, suffix ladders, the
   Mesh ◈ prefix. Journal voice never formats a ticking number. */

const SUFFIX = ["", "K", "M", "B", "T", "Qa", "Qi", "Sx", "Sp", "Oc", "No", "Dc"];

function fmtPlain(n: number): string {
  if (!isFinite(n) || n < 0) return "0";
  if (n < 1000) return n < 100 && !Number.isInteger(n) ? n.toFixed(1) : String(Math.floor(n));
  const tier = Math.floor(Math.log10(n) / 3);
  if (tier < SUFFIX.length) return (n / Math.pow(10, tier * 3)).toFixed(2) + SUFFIX[tier];
  const [m, e] = n.toExponential(2).split("e");
  return `${m}e${parseInt(e, 10)}`;
}

export function fmt(n: Decimal | number): string {
  if (!(n instanceof Decimal)) return fmtPlain(n);
  if (n.exponent === undefined) return fmtPlain(n.toNumber());
  if (n.lt(1000)) return fmtPlain(n.toNumber());
  const e = n.exponent;
  if (e < 33) {
    const tier = Math.floor(e / 3);
    const mant = n.mantissa * Math.pow(10, e - tier * 3);
    return mant.toFixed(2) + SUFFIX[tier];
  }
  return `${n.mantissa.toFixed(2)}e${e}`;
}

export function fmtRevenue(n: Decimal | number): string {
  return "$" + fmt(n instanceof Decimal ? n : dec(n));
}

export function fmtInference(n: Decimal | number): string {
  return "\u25c8 " + fmt(n instanceof Decimal ? n : dec(n));
}
