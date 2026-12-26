export const winter = true;
const files = import.meta.glob("./posts/*/*.{md,mdx}", {
  eager: true,
}) as Record<string, any>;
export const posts = Object.entries(files)
  .map(([path, mod]) => {
    const [, , lang, file] = path.split("/");
    const slug = file.replace(/\.mdx?$/, "");
    return {
      ...mod.frontmatter,
      lang,
      slug,
      Content: mod.Content,
      url: (lang === "en" ? "/en" : "") + "/blog/" + slug + "/",
    };
  })
  .sort(
    (a, b) =>
      Date.parse(b.date) - Date.parse(a.date) ||
      a.slug.localeCompare(b.slug, "en"),
  );
export const articles = (en: boolean) =>
  posts.filter((p) => p.lang === (en ? "en" : "ru"));

const agreementSlugs = ["agreement", "monotone-agreement", "inverse-majority"];
export const agreementSeries = (en: boolean) => {
  const localized = articles(en);
  return agreementSlugs.flatMap((slug) => localized.filter((p) => p.slug === slug));
};

export const dateText = (iso: string, en: boolean) =>
  new Date(iso.slice(0, 10)).toLocaleDateString(en ? "en-GB" : "ru-RU", {
    year: "numeric",
    month: "short",
    day: "numeric",
    timeZone: "UTC",
  });
