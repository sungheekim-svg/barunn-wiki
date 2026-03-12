"use client";

import Header from "@/components/Header";
import Sidebar from "@/components/Sidebar";
import Link from "next/link";
import { searchArticles, categories } from "@/data/categories";
import { useSearchParams } from "next/navigation";
import { useState, useMemo, Suspense } from "react";

function SearchContent() {
  const searchParams = useSearchParams();
  const initialQuery = searchParams.get("q") || "";
  const [query, setQuery] = useState(initialQuery);

  const results = useMemo(() => searchArticles(query), [query]);

  // Collect all unique keywords for quick search
  const allKeywords = useMemo(() => {
    const kws = new Set<string>();
    categories.forEach((cat) =>
      cat.articles.forEach((a) => a.keywords.forEach((k) => kws.add(k)))
    );
    return Array.from(kws).sort();
  }, []);

  return (
    <div style={{ minHeight: "100vh", background: "#f8f9fa" }}>
      <Header />
      <div style={{ maxWidth: 1200, margin: "0 auto", display: "flex", minHeight: "calc(100vh - 100px)" }}>
        <Sidebar />
        <main style={{ flex: 1, background: "#fff", padding: "24px 32px" }}>
          <h1
            style={{
              fontSize: 28,
              fontWeight: 400,
              borderBottom: "1px solid #a2a9b1",
              paddingBottom: 6,
              marginTop: 0,
              marginBottom: 20,
              fontFamily: "'Linux Libertine', Georgia, Times, serif",
            }}
          >
            검색
          </h1>

          {/* Search input */}
          <div style={{ marginBottom: 24 }}>
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="키워드를 입력하세요 (예: 휴가, 슬랙, 비밀번호...)"
              style={{
                width: "100%",
                maxWidth: 500,
                padding: "10px 14px",
                border: "1px solid #a2a9b1",
                borderRadius: 2,
                fontSize: 15,
                outline: "none",
              }}
              autoFocus
            />
          </div>

          {/* Popular keywords */}
          <div style={{ marginBottom: 24 }}>
            <h3 style={{ fontSize: 14, fontWeight: 600, color: "#54595d", marginBottom: 8 }}>
              자주 찾는 키워드
            </h3>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
              {["연차", "슬랙", "경비", "VPN", "육아휴직", "성과", "복지", "구매", "회의", "퇴직"].map((kw) => (
                <button
                  key={kw}
                  onClick={() => setQuery(kw)}
                  style={{
                    padding: "4px 12px",
                    border: "1px solid #c8ccd1",
                    borderRadius: 20,
                    background: query === kw ? "#3366cc" : "#f8f9fa",
                    color: query === kw ? "#fff" : "#3366cc",
                    cursor: "pointer",
                    fontSize: 13,
                  }}
                >
                  {kw}
                </button>
              ))}
            </div>
          </div>

          {/* Results */}
          {query.trim() ? (
            <>
              <div style={{ fontSize: 14, color: "#54595d", marginBottom: 16 }}>
                <strong>&quot;{query}&quot;</strong> 검색 결과: {results.length}건
              </div>

              {results.length === 0 ? (
                <div
                  style={{
                    padding: 32,
                    textAlign: "center",
                    color: "#72777d",
                    background: "#f8f9fa",
                    border: "1px solid #a2a9b1",
                    borderRadius: 4,
                  }}
                >
                  <p style={{ fontSize: 16, marginBottom: 8 }}>검색 결과가 없습니다.</p>
                  <p style={{ fontSize: 13 }}>다른 키워드로 검색하거나, 카테고리에서 직접 찾아보세요.</p>
                </div>
              ) : (
                <div>
                  {results.map((article) => (
                    <div
                      key={`${article.categorySlug}-${article.id}`}
                      style={{
                        padding: "14px 16px",
                        borderBottom: "1px solid #eaecf0",
                      }}
                    >
                      <Link
                        href={`/category/${article.categorySlug}#${article.id}`}
                        style={{
                          fontSize: 17,
                          fontWeight: 600,
                          color: "#3366cc",
                        }}
                      >
                        {article.title}
                      </Link>
                      <div style={{ fontSize: 12, color: "#00af89", marginTop: 2 }}>
                        {article.categoryTitle}
                      </div>
                      <p style={{ fontSize: 14, color: "#54595d", margin: "6px 0 4px", lineHeight: 1.5 }}>
                        {article.summary}
                      </p>
                      <div style={{ fontSize: 12, color: "#72777d" }}>
                        {article.keywords.map((kw, i) => (
                          <span key={kw}>
                            <button
                              onClick={() => setQuery(kw)}
                              style={{
                                background: "none",
                                border: "none",
                                color: "#3366cc",
                                cursor: "pointer",
                                fontSize: 12,
                                padding: 0,
                                textDecoration: "underline",
                              }}
                            >
                              {kw}
                            </button>
                            {i < article.keywords.length - 1 && " · "}
                          </span>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </>
          ) : (
            <div>
              <h3
                style={{
                  fontSize: 18,
                  fontWeight: 400,
                  borderBottom: "1px solid #a2a9b1",
                  paddingBottom: 4,
                  marginBottom: 12,
                  fontFamily: "'Linux Libertine', Georgia, Times, serif",
                }}
              >
                전체 키워드 색인
              </h3>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
                {allKeywords.map((kw) => (
                  <button
                    key={kw}
                    onClick={() => setQuery(kw)}
                    style={{
                      padding: "3px 10px",
                      border: "1px solid #c8ccd1",
                      borderRadius: 2,
                      background: "#f8f9fa",
                      color: "#3366cc",
                      cursor: "pointer",
                      fontSize: 12,
                    }}
                  >
                    {kw}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Footer */}
          <div
            style={{
              marginTop: 40,
              padding: "16px 0",
              borderTop: "1px solid #a2a9b1",
              fontSize: 12,
              color: "#72777d",
              textAlign: "center",
            }}
          >
            BARUNN WIKI - 바른컴퍼니 사내 백과사전 | 임직원 전용
          </div>
        </main>
      </div>
    </div>
  );
}

export default function SearchPage() {
  return (
    <Suspense fallback={<div>로딩 중...</div>}>
      <SearchContent />
    </Suspense>
  );
}
