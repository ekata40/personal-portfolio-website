"use client";

import { useState, type ReactNode } from "react";

type ArticleCard = {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  card: ReactNode;
};

export function BlogList({ articles }: { articles: ArticleCard[] }) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All");
  const categories = ["All", ...new Set(articles.map(article => article.category))];
  const search = query.toLowerCase();
  const shown = articles.filter(article =>
    (category === "All" || article.category === category) &&
    (article.title + article.excerpt).toLowerCase().includes(search)
  );

  return <>
    <div className="mt-10 flex flex-col gap-4 sm:flex-row">
      <label className="sr-only" htmlFor="search">Search articles</label>
      <input id="search" value={query} onChange={event => setQuery(event.target.value)}
        className="focus-ring w-full rounded-xl border border-white/15 bg-white/5 px-4 py-3 text-white placeholder:text-slate-500 sm:max-w-sm"
        placeholder="Search insights" />
      <div className="flex flex-wrap gap-2">
        {categories.map(item => <button type="button" key={item} aria-pressed={category === item}
          onClick={() => setCategory(item)}
          className={`focus-ring rounded-full px-3 py-2 text-xs font-bold ${category === item ? "bg-cyan text-slate-950" : "border border-white/15 text-slate-300"}`}>
          {item}
        </button>)}
      </div>
    </div>
    {shown.length > 0
      ? <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">{shown.map(article => <div key={article.slug} className="contents">{article.card}</div>)}</div>
      : <p className="surface mt-8 rounded-2xl p-10 text-center text-slate-300" role="status">No articles match that search. Try another keyword or category.</p>}
  </>;
}
