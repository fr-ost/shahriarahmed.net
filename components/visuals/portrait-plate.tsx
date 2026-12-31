import { PortraitDisc } from "@/components/ui/picture";
import { Wells } from "./wells";

/** The portrait's well sits at column 6, row 6; the rest of the plate goes around it. */
const skip = (col: number, row: number) =>
  row === 0 ||
  Math.hypot(col - 6, row - 6) < 4.7 ||
  // The name and the text are on the left.
  (col < 5 && row > 1 && row < 11) ||
  (col < 2 && row > 10);

/**
 * The portrait in a marigold well, with the wells of the plate around it.
 * `--d`, the size of the disc, comes from the section it is in.
 */
export function PortraitPlate({ sizes, develop }: { sizes: string; develop?: boolean }) {
  return (
    <div className="portrait-plate">
      <Wells cols={34} rows={13} full={12} skip={skip} develop={develop} />
      <PortraitDisc priority sizes={sizes} />
    </div>
  );
}
