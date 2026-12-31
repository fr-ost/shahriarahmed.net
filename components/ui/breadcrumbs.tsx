import { SmartLink } from "./smart-link";

/** Breadcrumb navigation; the last item is the current page. */
export function Breadcrumbs({ trail }: { trail: { label: string; href: string }[] }) {
  return (
    <nav aria-label="Breadcrumb">
      <ol className="small flex flex-wrap gap-x-2 text-faint">
        {trail.map((item, index) => {
          const last = index === trail.length - 1;
          return (
            <li key={item.href}>
              {last ? (
                <span aria-current="page" className="inline-block py-1">
                  {item.label}
                </span>
              ) : (
                <>
                  <SmartLink
                    href={item.href}
                    className="link-quiet inline-block py-1 hover:text-fg"
                  >
                    {item.label}
                  </SmartLink>
                  <span aria-hidden="true" className="ml-2">
                    /
                  </span>
                </>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
