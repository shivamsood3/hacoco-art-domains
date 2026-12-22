"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

type Item = {
  href: string;
  title: string;
  description: string;
  topic: string;
  date: string;
  dateLabel: string;
  minutes: number;
  image?: string;
  imageAlt?: string;
};

/** All articles, newest first, with buttons to show one topic. */
export function ArticleList({ items, topics }: { items: Item[]; topics: string[] }) {
  const [topic, setTopic] = useState("");
  const shown = topic ? items.filter((item) => item.topic === topic) : items;

  return (
    <>
      <div aria-label="Show articles about" className="topics" role="group">
        {["", ...topics].map((name) => (
          <button
            aria-pressed={topic === name}
            key={name}
            onClick={() => setTopic(name)}
            type="button"
          >
            {name || "Everything"}
          </button>
        ))}
        <p aria-live="polite" className="visually-hidden">
          {shown.length} {shown.length === 1 ? "article" : "articles"}
        </p>
      </div>
      <ul className="articles">
        {shown.map((item, index) => (
          <li key={item.href}>
            <article>
              {item.image ? (
                <div className="article-photo">
                  <Image
                    alt={item.imageAlt ?? ""}
                    fill
                    priority={index === 0}
                    sizes={index === 0 ? "(max-width: 800px) 90vw, 60vw" : "(max-width: 800px) 90vw, 30vw"}
                    src={item.image}
                  />
                </div>
              ) : null}
              <div>
                <h2>
                  <Link href={item.href}>{item.title}</Link>
                </h2>
                <p>{item.description}</p>
                <p className="note">
                  {item.topic}, <time dateTime={item.date}>{item.dateLabel}</time>, {item.minutes}{" "}
                  minute read
                </p>
              </div>
            </article>
          </li>
        ))}
      </ul>
    </>
  );
}
