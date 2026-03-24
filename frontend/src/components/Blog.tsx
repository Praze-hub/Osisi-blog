import { useQuery } from "convex/react";
import { api } from "../convex/_generated/api";
import { useNavigate } from "react-router-dom";
import { useState } from "react";

const POSTS_PER_PAGE = 6;

export default function Blog() {
  const posts = useQuery(api.queries.getPublishedPosts);
  const navigate = useNavigate();
  const [page, setPage] = useState(1);

  const totalPages = posts ? Math.ceil(posts.length / POSTS_PER_PAGE) : 1;
  const paginated = posts
    ? posts.slice((page - 1) * POSTS_PER_PAGE, page * POSTS_PER_PAGE)
    : [];

  const goTo = (p: number) => {
    setPage(p);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,700;1,400&family=DM+Sans:wght@400;500&display=swap');

        .blog-wrap {
          min-height: 100vh;
          background: #0f0e0c;
          font-family: 'DM Sans', sans-serif;
          padding: 0 2rem 6rem;
        }

        .blog-hero {
          max-width: 800px;
          margin: 0 auto;
          padding: 5rem 0 4rem;
          border-bottom: 1px solid #2e2b25;
          margin-bottom: 4rem;
        }

        .blog-hero-label {
          font-size: 0.7rem;
          letter-spacing: 0.25em;
          text-transform: uppercase;
          color: #c9a84c;
          margin-bottom: 1rem;
        }

        .blog-hero-title {
          font-family: 'Playfair Display', serif;
          font-size: clamp(2.5rem, 6vw, 4rem);
          color: #f0ebe0;
          line-height: 1.1;
          margin: 0 0 1.25rem;
        }

        .blog-hero-sub {
          font-size: 1rem;
          color: #7a7060;
          line-height: 1.6;
          max-width: 480px;
        }

        .blog-grid {
          max-width: 800px;
          margin: 0 auto;
          display: flex;
          flex-direction: column;
        }

        .blog-card {
          display: grid;
          grid-template-columns: 1fr auto;
          align-items: start;
          gap: 2rem;
          padding: 2rem 0;
          border-bottom: 1px solid #1e1c18;
          cursor: pointer;
          transition: border-color 0.2s;
          animation: fadeUp 0.4s ease forwards;
          opacity: 0;
        }

        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(12px); }
          to { opacity: 1; transform: translateY(0); }
        }

        .blog-card:hover { border-color: #2e2b25; }
        .blog-card:hover .blog-card-title { color: #c9a84c; }
        .blog-card:hover .blog-card-arrow { opacity: 1; transform: translateX(0); }

        .blog-card-meta {
          font-size: 0.7rem;
          letter-spacing: 0.15em;
          text-transform: uppercase;
          color: #4a4640;
          margin-bottom: 0.6rem;
        }

        .blog-card-title {
          font-family: 'Playfair Display', serif;
          font-size: 1.4rem;
          color: #f0ebe0;
          margin: 0 0 0.6rem;
          line-height: 1.3;
          transition: color 0.2s;
        }

        .blog-card-slug {
          font-size: 0.78rem;
          color: #4a4640;
        }

        .blog-card-arrow {
          font-size: 1.2rem;
          color: #c9a84c;
          opacity: 0;
          transform: translateX(-6px);
          transition: all 0.2s;
          padding-top: 0.25rem;
        }

        /* Pagination */
        .blog-pagination {
          max-width: 800px;
          margin: 3rem auto 0;
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding-top: 2rem;
          border-top: 1px solid #2e2b25;
        }

        .blog-page-info {
          font-size: 0.75rem;
          letter-spacing: 0.1em;
          text-transform: uppercase;
          color: #4a4640;
        }

        .blog-page-info span {
          color: #c9a84c;
        }

        .blog-page-controls {
          display: flex;
          align-items: center;
          gap: 0.25rem;
        }

        .blog-page-btn {
          width: 36px;
          height: 36px;
          display: flex;
          align-items: center;
          justify-content: center;
          background: transparent;
          border: 1px solid #2e2b25;
          border-radius: 2px;
          color: #7a7060;
          font-family: 'DM Sans', sans-serif;
          font-size: 0.82rem;
          cursor: pointer;
          transition: all 0.2s;
        }

        .blog-page-btn:hover:not(:disabled) {
          border-color: #c9a84c;
          color: #c9a84c;
        }

        .blog-page-btn.active {
          background: #c9a84c;
          border-color: #c9a84c;
          color: #0f0e0c;
          font-weight: 500;
        }

        .blog-page-btn:disabled {
          opacity: 0.25;
          cursor: not-allowed;
        }

        .blog-page-arrow {
          width: 36px;
          height: 36px;
          display: flex;
          align-items: center;
          justify-content: center;
          background: transparent;
          border: 1px solid #2e2b25;
          border-radius: 2px;
          color: #7a7060;
          font-size: 0.9rem;
          cursor: pointer;
          transition: all 0.2s;
        }

        .blog-page-arrow:hover:not(:disabled) {
          border-color: #c9a84c;
          color: #c9a84c;
        }

        .blog-page-arrow:disabled {
          opacity: 0.25;
          cursor: not-allowed;
        }

        .blog-empty {
          max-width: 800px;
          margin: 4rem auto;
          text-align: center;
          color: #4a4640;
        }

        .blog-empty-icon {
          font-size: 3rem;
          opacity: 0.2;
          margin-bottom: 1rem;
        }

        .blog-loading {
          max-width: 800px;
          margin: 4rem auto;
          display: flex;
          flex-direction: column;
          gap: 1.5rem;
        }

        .blog-skeleton {
          height: 80px;
          background: linear-gradient(90deg, #1a1814 25%, #2e2b25 50%, #1a1814 75%);
          background-size: 200% 100%;
          animation: shimmer 1.5s infinite;
          border-radius: 2px;
        }

        @keyframes shimmer {
          0% { background-position: 200% 0; }
          100% { background-position: -200% 0; }
        }
      `}</style>

      <div className="blog-wrap">
        <div className="blog-hero">
          <p className="blog-hero-label">The Osisi Blog</p>
          <h1 className="blog-hero-title">Stories, ideas<br /><em>& perspectives</em></h1>
          <p className="blog-hero-sub">A collection of family stories</p>
        </div>

        {!posts ? (
          <div className="blog-loading">
            {[1, 2, 3].map((i) => <div key={i} className="blog-skeleton" />)}
          </div>
        ) : posts.length === 0 ? (
          <div className="blog-empty">
            <div className="blog-empty-icon">✦</div>
            <p>No posts published yet.</p>
          </div>
        ) : (
          <>
            <div className="blog-grid">
              {paginated.map((post: any, i: number) => (
                <div
                  key={post._id}
                  className="blog-card"
                  style={{ animationDelay: `${i * 0.06}s` }}
                  onClick={() => navigate(`/blog/${post.slug}`)}
                >
                  <div>
                    <p className="blog-card-meta">
                      {post.updatedAt
                        ? new Date(post.updatedAt).toLocaleDateString("en-US", {
                            year: "numeric", month: "long", day: "numeric",
                          })
                        : "Published"}
                    </p>
                    <h2 className="blog-card-title">{post.title}</h2>
                    <span className="blog-card-slug">/{post.slug}</span>
                  </div>
                  <span className="blog-card-arrow">→</span>
                </div>
              ))}
            </div>

            {totalPages > 1 && (
              <div className="blog-pagination">
                <span className="blog-page-info">
                  Page <span>{page}</span> of <span>{totalPages}</span>
                  {" "}· <span>{posts.length}</span> posts
                </span>

                <div className="blog-page-controls">
                  <button
                    className="blog-page-arrow"
                    onClick={() => goTo(page - 1)}
                    disabled={page === 1}
                  >
                    ←
                  </button>

                  {Array.from({ length: totalPages }, (_, i) => i + 1)
                    .filter((p) => p === 1 || p === totalPages || Math.abs(p - page) <= 1)
                    .reduce<(number | "...")[]>((acc, p, idx, arr) => {
                      if (idx > 0 && p - (arr[idx - 1] as number) > 1) acc.push("...");
                      acc.push(p);
                      return acc;
                    }, [])
                    .map((p, i) =>
                      p === "..." ? (
                        <span key={`ellipsis-${i}`} style={{ color: "#4a4640", padding: "0 0.25rem", fontSize: "0.8rem" }}>
                          …
                        </span>
                      ) : (
                        <button
                          key={p}
                          className={`blog-page-btn ${page === p ? "active" : ""}`}
                          onClick={() => goTo(p as number)}
                        >
                          {p}
                        </button>
                      )
                    )}

                  <button
                    className="blog-page-arrow"
                    onClick={() => goTo(page + 1)}
                    disabled={page === totalPages}
                  >
                    →
                  </button>
                </div>
              </div>
            )}
          </>
        )}
      </div>
    </>
  );
}