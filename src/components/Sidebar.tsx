"use client";

import Link from "next/link";
import { categories } from "@/data/categories";

export default function Sidebar({ currentSlug }: { currentSlug?: string }) {
  return (
    <nav
      style={{
        width: 220,
        flexShrink: 0,
        borderRight: "1px solid #a2a9b1",
        padding: "16px 12px",
        background: "#f8f9fa",
        fontSize: 13,
      }}
    >
      <div
        style={{
          fontWeight: 700,
          marginBottom: 8,
          padding: "4px 8px",
          color: "#54595d",
          fontSize: 12,
          textTransform: "uppercase",
          letterSpacing: 0.5,
        }}
      >
        카테고리
      </div>
      <ul style={{ listStyle: "none", margin: 0, padding: 0 }}>
        {categories.map((cat) => (
          <li key={cat.slug}>
            <Link
              href={`/category/${cat.slug}`}
              style={{
                display: "block",
                padding: "5px 8px",
                color: currentSlug === cat.slug ? "#202122" : "#3366cc",
                fontWeight: currentSlug === cat.slug ? 700 : 400,
                background: currentSlug === cat.slug ? "#eaecf0" : "transparent",
                borderRadius: 2,
                textDecoration: "none",
                fontSize: 13,
              }}
            >
              {cat.icon} {cat.title}
            </Link>
          </li>
        ))}
      </ul>

      <div
        style={{
          marginTop: 20,
          padding: "8px",
          background: "#eaecf0",
          borderRadius: 4,
          fontSize: 11,
          color: "#54595d",
          lineHeight: 1.5,
        }}
      >
        <strong>BARUNN WIKI</strong>
        <br />
        바른컴퍼니 사내 생활 가이드
        <br />
        총 {categories.reduce((acc, c) => acc + c.articles.length, 0)}개 문서
      </div>
    </nav>
  );
}
