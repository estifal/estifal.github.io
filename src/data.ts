export const projects = [
  {
    slug: "price",
    name: ["Цена и выручка", "Price and revenue"],
    tag: "Optimization",
    desc: [
      "Как найти максимум выручки, если спрос зависит от цены?",
      "How do you maximize revenue when demand changes with price?",
    ],
  },
  {
    slug: "entropy",
    name: ["Цена ошибки в битах", "The cost of a wrong guess"],
    tag: "Information theory",
    desc: [
      "Сколько лишних бит стоит неверная оценка вероятности?",
      "How many extra bits does a poor probability estimate cost?",
    ],
  },
];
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
