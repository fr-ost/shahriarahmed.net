import { skillGroups } from "@/data/portfolio";

/** Laboratory, programming and blockchain skills, side by side. */
export function SkillsGrid() {
  return (
    <div className="grid gap-x-8 gap-y-12 md:grid-cols-3">
      {skillGroups.map((group) => (
        <div key={group.id}>
          <h3 className="title">{group.title}</h3>
          <p className="mt-1 text-faint">{group.description}</p>
          <ul className="mt-5 grid grid-cols-2 gap-x-6 md:grid-cols-1">
            {group.skills.map((skill) => (
              <li key={skill} className="border-t border-line py-2.5">
                {skill}
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}
