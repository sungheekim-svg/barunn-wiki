"use client";

import Link from "next/link";
import type { Category } from "@/data/categories";

export default function CategoryCard({ category }: { category: Category }) {
  return (
    <Link
      href={`/category/${category.slug}`}
      style={{
        display: "block",
        padding: 16,
        border: "1px solid #c8ccd1",
        borderRadius: 4,
        background: "#fff",
        textDecoration: "none",
        transition: "box-shadow 0.15s, border-color 0.15s",
      }}
      onMouseOver={(e) => {
        (e.currentTarget as HTMLElement).style.boxShadow = "0 2px 8px rgba(0,0,0,0.1)";
        (e.currentTarget as HTMLElement).style.borderColor = "#3366cc";
      }}
      onMouseOut={(e) => {
        (e.currentTarget as HTMLElement).style.boxShadow = "none";
        (e.currentTarget as HTMLElement).style.borderColor = "#c8ccd1";
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 8 }}>
        <span style={{ fontSize: 28 }}>{category.icon}</span>
        <h3 style={{ margin: 0, fontSize: 17, fontWeight: 600, color: "#3366cc" }}>
          {category.title}
        </h3>
      </div>
      <p style={{ margin: "0 0 8px 0", fontSize: 13, color: "#54595d", lineHeight: 1.5 }}>
        {category.description}
      </p>
      <div style={{ fontSize: 12, color: "#72777d" }}>
        {category.articles.length}개 문서
      </div>
    </Link>
  );
}
