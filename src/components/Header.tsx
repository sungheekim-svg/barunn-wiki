"use client";

import Link from "next/link";
import Image from "next/image";
import { useState } from "react";
import { useRouter } from "next/navigation";

export default function Header() {
  const [query, setQuery] = useState("");
  const router = useRouter();

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (query.trim()) {
      router.push(`/search?q=${encodeURIComponent(query.trim())}`);
    }
  };

  return (
    <header style={{ background: "#fff", borderBottom: "1px solid #a2a9b1" }}>
      {/* Top bar */}
      <div
        style={{
          maxWidth: 1200,
          margin: "0 auto",
          padding: "10px 20px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: 16,
        }}
      >
        <Link
          href="/"
          style={{
            display: "flex",
            alignItems: "center",
            gap: 12,
            textDecoration: "none",
            flexShrink: 0,
          }}
        >
          <Image
            src="/logo-icon.svg"
            alt="BARUNN WIKI"
            width={40}
            height={40}
            style={{ display: "block" }}
          />
          <div>
            <div
              style={{
                fontSize: 24,
                fontWeight: 700,
                color: "#1a1a1a",
                letterSpacing: "0.25em",
                fontFamily: "'Arial Black', 'Helvetica Neue', Arial, sans-serif",
                lineHeight: 1.1,
              }}
            >
              BARUNN WIKI
            </div>
            <div style={{ fontSize: 11, color: "#54595d", letterSpacing: "0.05em" }}>
              바른컴퍼니 사내 백과사전
            </div>
          </div>
        </Link>

        <form
          onSubmit={handleSearch}
          style={{ display: "flex", alignItems: "center", gap: 4, flex: 1, maxWidth: 400 }}
        >
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="BARUNN WIKI 검색..."
            style={{
              flex: 1,
              padding: "6px 12px",
              border: "1px solid #a2a9b1",
              borderRadius: 2,
              fontSize: 14,
              outline: "none",
            }}
          />
          <button
            type="submit"
            style={{
              padding: "6px 14px",
              background: "#1a1a1a",
              border: "1px solid #1a1a1a",
              borderRadius: 2,
              cursor: "pointer",
              fontSize: 14,
              fontWeight: 600,
              color: "#fff",
            }}
          >
            검색
          </button>
        </form>
      </div>

      {/* Nav tabs */}
      <div
        style={{
          maxWidth: 1200,
          margin: "0 auto",
          padding: "0 20px",
          display: "flex",
          gap: 0,
          borderTop: "1px solid #a2a9b1",
        }}
      >
        <Link
          href="/"
          style={{
            padding: "8px 16px",
            fontSize: 13,
            color: "#1a1a1a",
            background: "#fff",
            borderBottom: "2px solid #1a1a1a",
            textDecoration: "none",
            fontWeight: 600,
          }}
        >
          대문
        </Link>
        <Link
          href="/search?q="
          style={{
            padding: "8px 16px",
            fontSize: 13,
            color: "#54595d",
            textDecoration: "none",
          }}
        >
          검색
        </Link>
      </div>
    </header>
  );
}
