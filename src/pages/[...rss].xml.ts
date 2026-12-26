import rss from "@astrojs/rss";
import { articles } from "../data";
export function getStaticPaths() {
  return [false, true].map((en) => ({
    params: { rss: en ? "en/rss" : "rss" },
    props: { en },
  }));
}
export function GET({ site, props: { en } }: any) {
  return rss({
    site,
    title: "estifal",
    description: en
      ? "Notes on ML and optimization"
      : "Заметки о машинном обучении и оптимизации",
    items: articles(en).map((a) => ({
      title: a.title,
      description: a.description,
      link: a.url,
      pubDate: new Date(a.date),
    })),
  });
}
