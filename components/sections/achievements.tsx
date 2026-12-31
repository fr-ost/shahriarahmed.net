import { achievements } from "@/data/portfolio";

/** Awards and recognition, newest first, with the rank set large. */
export function AchievementsList() {
  return (
    <ol className="rows">
      {achievements.map((item) => (
        <li key={item.id} className="grid gap-x-10 gap-y-3 py-9 md:grid-cols-[13rem_1fr]">
          <p className="display-2" aria-label={item.placement}>
            {item.rank}
          </p>
          <article>
            <h2 className="text-2xl font-semibold leading-tight">{item.title}</h2>
            <p className="mt-1.5 font-semibold">{item.event}</p>
            <p className="text-muted">
              {item.institution}, <time dateTime={item.dateTime}>{item.date}</time>
            </p>
            {item.description ? (
              <p className="mt-3 max-w-3xl text-muted">{item.description}</p>
            ) : null}
          </article>
        </li>
      ))}
    </ol>
  );
}
