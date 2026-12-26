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
  .sort((a, b) => Date.parse(b.date) - Date.parse(a.date));
export const articles = (en: boolean) =>
  posts.filter((p) => p.lang === (en ? "en" : "ru"));
export const dateText = (iso: string, en: boolean) =>
  new Date(iso).toLocaleDateString(en ? "en-GB" : "ru-RU", {
    year: "numeric",
    month: "short",
    day: "numeric",
    timeZone: "UTC",
  });
