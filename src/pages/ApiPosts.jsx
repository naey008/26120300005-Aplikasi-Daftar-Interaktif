
import { useEffect, useState } from "react";

function ApiPosts() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [retry, setRetry] = useState(0);

  useEffect(() => {
    const controller = new AbortController();

    const fetchPosts = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await fetch(
          "https://jsonplaceholder.typicode.com/posts?_limit=5",
          { signal: controller.signal }
        );

        if (!response.ok) {
          throw new Error("Failed to fetch data. Please try again.");
        }

        const data = await response.json();

        setPosts(data);
      } catch (err) {
        if (err.name !== "AbortError") {
          setError(err.message || "Something went wrong.");
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    };

    fetchPosts();

    return () => {
      controller.abort();
    };
  }, [retry]);

  return (
    <section className="api-section">
      <div className="section-heading">
        <div>
          <p className="section-subtitle">DISCOVER & LEARN</p>
          <h2>Productivity Insights</h2>
        </div>

        <span className="task-count">Powered by API</span>
      </div>

      {loading && (
        <div className="api-message">
          <p>Loading productivity insights...</p>
        </div>
      )}

      {!loading && error && (
        <div className="api-error">
          <p>{error}</p>
          <button onClick={() => setRetry((value) => value + 1)}>
            Try Again
          </button>
        </div>
      )}

      {!loading && !error && (
        <div className="api-post-list">
          {posts.map((post) => (
            <article className="api-post-card" key={post.id}>
              <span className="api-post-number">
                ARTICLE {String(post.id).padStart(2, "0")}
              </span>

              <h3>{post.title}</h3>

              <p>{post.body}</p>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}

export default ApiPosts;
