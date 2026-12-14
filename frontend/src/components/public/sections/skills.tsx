import {
  Code2,
  Database,
  Layers,
  Monitor,
  Server,
} from "lucide-react";
import {
  SiCss,
  SiFastapi,
  SiGit,
  SiGithub,
  SiHtml5,
  SiJavascript,
  SiMysql,
  SiNextdotjs,
  SiPython,
  SiReact,
  SiSupabase,
  SiTailwindcss,
  SiTypescript,
  SiUbuntu,
} from "react-icons/si";
import type { IconType } from "react-icons";

import SectionHeading from "@/components/shared/section-heading";
import { apiRequest } from "@/lib/api";

interface Skill {
  id: string;
  name: string;
  category: string;
  proficiency: number;
  icon: string | null;
  display_order: number;
  created_at: string;
  updated_at: string;
}

const brandIcons: Record<string, IconType> = {
  html: SiHtml5,
  html5: SiHtml5,
  css: SiCss,
  css3: SiCss,
  javascript: SiJavascript,
  js: SiJavascript,
  typescript: SiTypescript,
  ts: SiTypescript,
  react: SiReact,
  reactjs: SiReact,
  nextjs: SiNextdotjs,
  next: SiNextdotjs,
  tailwind: SiTailwindcss,
  tailwindcss: SiTailwindcss,
  python: SiPython,
  fastapi: SiFastapi,
  git: SiGit,
  github: SiGithub,
  supabase: SiSupabase,
  mysql: SiMysql,
  ubuntu: SiUbuntu,
  vscode: Code2,
  visualstudiocode: Code2,
};

const brandColors: Record<string, string> = {
  html: "#E34F26",
  html5: "#E34F26",
  css: "#1572B6",
  css3: "#1572B6",
  javascript: "#F7DF1E",
  js: "#F7DF1E",
  typescript: "#3178C6",
  ts: "#3178C6",
  react: "#61DAFB",
  reactjs: "#61DAFB",
  nextjs: "#FFFFFF",
  next: "#FFFFFF",
  tailwind: "#06B6D4",
  tailwindcss: "#06B6D4",
  python: "#3776AB",
  fastapi: "#009688",
  git: "#F05032",
  github: "#FFFFFF",
  supabase: "#3FCF8E",
  mysql: "#4479A1",
  ubuntu: "#E95420",
  vscode: "#007ACC",
  visualstudiocode: "#007ACC",
};

function normalize(value: string) {
  return value.toLowerCase().replace(/[^a-z0-9]/g, "");
}

function getIconifyName(icon: string | null) {
  if (!icon) return null;

  // New icons selected through the Admin Iconify picker.
  if (icon.includes(":")) return icon;

  // Preserve compatibility with existing saved skill identifiers.
  const legacyIcons: Record<string, string> = {
    html: "logos:html-5",
    css: "logos:css-3",
    javascript: "logos:javascript",
    typescript: "logos:typescript",
    react: "logos:react",
    nextjs: "logos:nextjs",
    tailwindcss: "logos:tailwindcss",
    python: "logos:python",
    fastapi: "logos:fastapi",
    git: "logos:git-icon",
    github: "logos:github-icon",
    supabase: "logos:supabase-icon",
    mysql: "logos:mysql",
    ubuntu: "logos:ubuntu",
  };

  return legacyIcons[icon.toLowerCase()] ?? null;
}

export default async function Skills() {
  let skills: Skill[] = [];
  let hasError = false;

  try {
    skills = await apiRequest<Skill[]>("/skills/");
  } catch {
    hasError = true;
  }

  // Normalize category names and remove visual duplicates.
  const groups = new Map<
    string,
    { category: string; skills: Skill[]; skillNames: Set<string> }
  >();

  for (const skill of skills) {
    const categoryKey = normalize(skill.category);

    if (!groups.has(categoryKey)) {
      groups.set(categoryKey, {
        category: skill.category.trim(),
        skills: [],
        skillNames: new Set(),
      });
    }

    const group = groups.get(categoryKey)!;
    const skillKey = normalize(skill.name);

    if (!group.skillNames.has(skillKey)) {
      group.skillNames.add(skillKey);
      group.skills.push(skill);
    }
  }

  const skillGroups = Array.from(groups.values());

  return (
    <section id="skills" className="section-padding bg-muted">
      <div className="container">
        <SectionHeading
          label="02 / TECHNICAL SKILLS"
          title="Technologies behind my work."
          description="The tools and technologies I use to build web applications, develop backend services, and manage data."
        />

        <div className="mt-14 grid items-start gap-5 md:grid-cols-2 lg:grid-cols-3">
          {skillGroups.map((group) => {
            const categoryKey = normalize(group.category);

            const CategoryIcon = categoryKey.includes("frontend")
              ? Monitor
              : categoryKey.includes("backend")
                ? Server
                : categoryKey.includes("tool") ||
                    categoryKey.includes("database")
                  ? Database
                  : Layers;

            return (
              <article
                key={categoryKey}
                className="portfolio-card group p-6 transition-all duration-300 hover:-translate-y-1 hover:border-primary/40"
              >
                <div className="flex items-center justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-border bg-primary/10 text-primary">
                      <CategoryIcon size={21} />
                    </div>

                    <div>
                      <h3 className="font-semibold tracking-tight">
                        {group.category
                          .trim()
                          .replace(/\b\w/g, (letter) =>
                            letter.toUpperCase(),
                          )}
                      </h3>
                      <p className="mt-1 text-xs text-muted-foreground">
                        {group.skills.length} technologies
                      </p>
                    </div>
                  </div>

                  <span className="text-xs font-semibold tracking-widest text-primary/70">
                    {String(skillGroups.indexOf(group) + 1).padStart(2, "0")}
                  </span>
                </div>

                <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-3">
                  {group.skills.map((skill) => {
                    const iconKey = normalize(skill.icon ?? "");
                    const skillKey = normalize(skill.name);
                    const resolvedIconKey = brandIcons[iconKey]
                      ? iconKey
                      : skillKey;
                    const BrandIcon = brandIcons[resolvedIconKey];
                    const brandColor = brandColors[resolvedIconKey];
                    const iconifyName = getIconifyName(skill.icon);

                    return (
                      <div
                        key={skill.id}
                        className="skill-tile flex min-w-0 flex-col items-center justify-center text-center transition-all duration-300"
                        title={skill.name}
                      >
                        <div className="flex h-8 w-8 items-center justify-center">
                          {iconifyName ? (
                            <img
                              src={`https://api.iconify.design/${iconifyName.replace(':', '/')}.svg`}
                              alt=""
                              width={32}
                              height={32}
                              aria-hidden="true"
                            />
                          ) : BrandIcon ? (
                            <BrandIcon
                              size={32}
                              aria-hidden="true"
                              style={{ color: brandColor || "currentColor" }}
                            />
                          ) : skill.icon && !skill.icon.includes(":") ? (
                            <span className="text-2xl" aria-hidden="true">
                              {skill.icon}
                            </span>
                          ) : (
                            <Code2
                              size={28}
                              className="text-primary"
                              aria-hidden="true"
                            />
                          )}
                        </div>

                        <span className="skill-tile-name w-full truncate text-[13px] font-medium text-foreground sm:text-sm">
                          {skill.name}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </article>
            );
          })}
        </div>

        {hasError && (
          <p className="mt-8 text-sm text-muted-foreground">
            Skills are temporarily unavailable. Please try again later.
          </p>
        )}

        {!hasError && skills.length === 0 && (
          <p className="mt-8 text-sm text-muted-foreground">
            Skills will be added soon.
          </p>
        )}
      </div>
    </section>
  );
}
