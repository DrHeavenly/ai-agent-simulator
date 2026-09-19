import Decimal from "break_infinity.js";

export { Decimal };
export default Decimal;

/** Parse anything a save can hold: Decimal, numeric string, or number. */
export function dec(v: Decimal | string | number | null | undefined): Decimal {
  if (v instanceof Decimal) return v;
  if (v == null || v === "") return new Decimal(0);
  return new Decimal(v);
}
