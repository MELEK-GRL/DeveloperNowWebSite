/**
 * Global site settings. Update the URL here (or via NEXT_PUBLIC_SITE_URL)
 * when the Vercel project name or a custom domain changes.
 */
export const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

export const siteConfig = {
  name: "DeveloperNow",
  url: (process.env.NEXT_PUBLIC_SITE_URL ?? "https://developer-now.vercel.app").replace(/\/$/, ""),
  founder: {
    name: "Melek Gürel",
    location: "İzmir, Türkiye",
    email: "melekgrl35@gmail.com",
    github: "https://github.com/MELEK-GRL",
    githubHandle: "MELEK-GRL",
    linkedin: "https://www.linkedin.com/in/melek-g%C3%BCrel-65a927234/",
  },
} as const;

/** Absolute URL for a site path, including the optional base path. */
export function absoluteUrl(path = "/"): string {
  return `${siteConfig.url}${basePath}${path}`;
}
