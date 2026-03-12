import Header from "@/components/Header";
import Sidebar from "@/components/Sidebar";
import CategoryCard from "@/components/CategoryCard";
import Link from "next/link";
import { categories } from "@/data/categories";

export default function Home() {
  const totalArticles = categories.reduce((acc, c) => acc + c.articles.length, 0);

  return (
    <div style={{ minHeight: "100vh", background: "#f8f9fa" }}>
      <Header />
      <div style={{ maxWidth: 1200, margin: "0 auto", display: "flex", minHeight: "calc(100vh - 100px)" }}>
        <Sidebar />
        <main style={{ flex: 1, background: "#fff", padding: "24px 32px" }}>
          {/* Welcome banner */}
          <div
            style={{
              textAlign: "center",
              padding: "36px 20px",
              marginBottom: 24,
              background: "#1a1a1a",
              borderRadius: 4,
            }}
          >
            <h1
              style={{
                fontSize: 36,
                fontWeight: 700,
                margin: "0 0 10px 0",
                color: "#ffffff",
                letterSpacing: "0.3em",
                fontFamily: "'Arial Black', 'Helvetica Neue', Arial, sans-serif",
              }}
            >
              BARUNN WIKI
            </h1>
            <p style={{ fontSize: 15, color: "#b0b0b0", margin: "0 0 4px 0" }}>
              바른컴퍼니의 모든 임직원이 회사 생활을 하며 참고할 수 있는 생활 가이드입니다
            </p>
            <p style={{ fontSize: 13, color: "#888" }}>
              현재 <strong style={{ color: "#fff" }}>{categories.length}개 카테고리</strong>, <strong style={{ color: "#fff" }}>{totalArticles}개 문서</strong>가 등록되어 있습니다
            </p>
          </div>

          {/* Category grid */}
          <h2
            style={{
              fontSize: 22,
              fontWeight: 400,
              borderBottom: "1px solid #a2a9b1",
              paddingBottom: 4,
              marginBottom: 16,
              fontFamily: "'Linux Libertine', Georgia, Times, serif",
            }}
          >
            카테고리별 둘러보기
          </h2>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))",
              gap: 16,
            }}
          >
            {categories.map((cat) => (
              <CategoryCard key={cat.slug} category={cat} />
            ))}
          </div>

          {/* Recent articles section */}
          <h2
            style={{
              fontSize: 22,
              fontWeight: 400,
              borderBottom: "1px solid #a2a9b1",
              paddingBottom: 4,
              marginTop: 32,
              marginBottom: 16,
              fontFamily: "'Linux Libertine', Georgia, Times, serif",
            }}
          >
            전체 문서 목록
          </h2>
          <div style={{ columns: 2, columnGap: 32 }}>
            {categories.map((cat) => (
              <div key={cat.slug} style={{ breakInside: "avoid", marginBottom: 16 }}>
                <h3 style={{ fontSize: 15, fontWeight: 600, margin: "0 0 6px 0", color: "#202122" }}>
                  {cat.icon} {cat.title}
                </h3>
                <ul style={{ margin: 0, padding: "0 0 0 20px", fontSize: 14, lineHeight: 1.8 }}>
                  {cat.articles.map((article) => (
                    <li key={article.id}>
                      <Link href={`/category/${cat.slug}#${article.id}`}>
                        {article.title}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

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
