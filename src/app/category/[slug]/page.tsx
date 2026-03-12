import Header from "@/components/Header";
import Sidebar from "@/components/Sidebar";
import Link from "next/link";
import { categories } from "@/data/categories";
import { notFound } from "next/navigation";

export function generateStaticParams() {
  return categories.map((cat) => ({ slug: cat.slug }));
}

export function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  // We need to resolve params synchronously for metadata, but since generateStaticParams
  // covers all slugs, we use a workaround
  return {
    title: "BARUNN WIKI - 카테고리",
  };
}

export default async function CategoryPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const category = categories.find((c) => c.slug === slug);

  if (!category) {
    notFound();
  }

  return (
    <div style={{ minHeight: "100vh", background: "#f8f9fa" }}>
      <Header />
      <div style={{ maxWidth: 1200, margin: "0 auto", display: "flex", minHeight: "calc(100vh - 100px)" }}>
        <Sidebar currentSlug={slug} />
        <main style={{ flex: 1, background: "#fff", padding: "24px 32px" }}>
          {/* Page title */}
          <h1
            style={{
              fontSize: 28,
              fontWeight: 400,
              borderBottom: "1px solid #a2a9b1",
              paddingBottom: 6,
              marginTop: 0,
              marginBottom: 16,
              fontFamily: "'Linux Libertine', Georgia, Times, serif",
            }}
          >
            {category.icon} {category.title}
          </h1>

          {/* Infobox */}
          <div
            style={{
              float: "right",
              width: 260,
              marginLeft: 20,
              marginBottom: 16,
              border: "1px solid #a2a9b1",
              background: "#f8f9fa",
              fontSize: 13,
            }}
          >
            <div
              style={{
                background: "#eaecf0",
                padding: "8px 12px",
                fontWeight: 700,
                textAlign: "center",
                borderBottom: "1px solid #a2a9b1",
              }}
            >
              {category.title}
            </div>
            <div style={{ padding: 12 }}>
              <table style={{ width: "100%", borderCollapse: "collapse" }}>
                <tbody>
                  <tr>
                    <td style={{ padding: "4px 0", fontWeight: 600, color: "#54595d", verticalAlign: "top" }}>분류</td>
                    <td style={{ padding: "4px 0 4px 12px" }}>{category.title}</td>
                  </tr>
                  <tr>
                    <td style={{ padding: "4px 0", fontWeight: 600, color: "#54595d", verticalAlign: "top" }}>문서 수</td>
                    <td style={{ padding: "4px 0 4px 12px" }}>{category.articles.length}개</td>
                  </tr>
                  <tr>
                    <td style={{ padding: "4px 0", fontWeight: 600, color: "#54595d", verticalAlign: "top" }}>설명</td>
                    <td style={{ padding: "4px 0 4px 12px" }}>{category.description}</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          {/* Intro paragraph */}
          <p style={{ fontSize: 15, lineHeight: 1.7, marginBottom: 20, color: "#202122" }}>
            <strong>{category.title}</strong>은(는) {category.description.toLowerCase()}에 대한 문서를 모아놓은
            카테고리입니다. 아래에서 관련 문서를 확인하실 수 있습니다.
          </p>

          {/* Table of Contents */}
          <div
            style={{
              display: "inline-block",
              background: "#f8f9fa",
              border: "1px solid #a2a9b1",
              padding: "10px 16px",
              marginBottom: 24,
            }}
          >
            <div style={{ fontWeight: 700, textAlign: "center", marginBottom: 6, fontSize: 14 }}>
              목차
            </div>
            <ol style={{ margin: 0, padding: "0 0 0 20px", fontSize: 14, lineHeight: 1.8 }}>
              {category.articles.map((article, idx) => (
                <li key={article.id}>
                  <a href={`#${article.id}`} style={{ color: "#3366cc" }}>
                    {article.title}
                  </a>
                </li>
              ))}
            </ol>
          </div>

          <div style={{ clear: "both" }} />

          {/* Articles */}
          {category.articles.map((article, idx) => (
            <section key={article.id} id={article.id} style={{ marginBottom: 32 }}>
              <h2
                style={{
                  fontSize: 22,
                  fontWeight: 400,
                  borderBottom: "1px solid #a2a9b1",
                  paddingBottom: 4,
                  marginBottom: 12,
                  fontFamily: "'Linux Libertine', Georgia, Times, serif",
                }}
              >
                {article.title}
              </h2>
              <p
                style={{
                  fontSize: 14,
                  lineHeight: 1.75,
                  color: "#202122",
                  marginBottom: 8,
                }}
              >
                {article.content}
              </p>
              <div style={{ fontSize: 12, color: "#72777d" }}>
                키워드:{" "}
                {article.keywords.map((kw, i) => (
                  <span key={kw}>
                    <Link
                      href={`/search?q=${encodeURIComponent(kw)}`}
                      style={{ color: "#3366cc", fontSize: 12 }}
                    >
                      {kw}
                    </Link>
                    {i < article.keywords.length - 1 && " · "}
                  </span>
                ))}
              </div>
            </section>
          ))}

          {/* Category footer */}
          <div
            style={{
              marginTop: 24,
              padding: "10px 14px",
              background: "#f8f9fa",
              border: "1px solid #a2a9b1",
              fontSize: 13,
            }}
          >
            <strong>카테고리:</strong>{" "}
            <Link href="/" style={{ color: "#3366cc" }}>
              BARUNN WIKI
            </Link>
            {" > "}
            <span style={{ color: "#202122" }}>{category.title}</span>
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
