import type { Metadata } from "next";
import { ButtonLink } from "@/components/ui/button";
import { Wells } from "@/components/visuals/wells";

/**
 * The layout's title template adds " | Shahriar Ahmed". Next.js adds noindex
 * to 404 pages, so the layout's "index, follow" and its homepage canonical
 * are removed here.
 */
export const metadata: Metadata = {
  title: "Page not found",
  robots: null,
  alternates: null,
};

/** One empty well in the plate, where the page would be. */
const missing = (col: number, row: number) => col === 6 && row === 2;

export default function NotFound() {
  return (
    <header id="top" className="page-header pb-24">
      <div className="wrap">
        <div className="page-header-text">
          <p className="text-muted">Error 404</p>
          <h1 className="display-2 mt-4">Nothing to see here.</h1>
          <p className="lead mt-6 max-w-md">
            The page you were looking for does not exist or has moved.
          </p>
          <div className="mt-9">
            <ButtonLink href="/">Back to home</ButtonLink>
          </div>
        </div>
      </div>
      <div className="plate">
        <Wells cols={10} rows={12} skip={missing} develop />
      </div>
    </header>
  );
}
