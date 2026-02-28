/* eslint-disable react/prop-types */
import { useEffect, useState } from "react";
import NewsItem from "./NewsItem";


const VALID_CATEGORIES = [
  "top", "business", "entertainment", "environment", "food",
  "health", "lifestyle", "politics", "science", "sports",
  "technology", "tourism", "world", "domestic"
];

const NewsBoard = ({ category }) => {
  const [articles, setArticles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchNews = async () => {
      try {
        setLoading(true);
        setError(null);

        
        const newsCategory = category && VALID_CATEGORIES.includes(category) 
          ? category 
          : "top";
        
        console.log("Fetching news for category:", newsCategory);

        const url = `https://newsdata.io/api/1/news?apikey=pub_f0d5ac60d9f54b599700bce0d6666d02&country=in&category=${newsCategory}&language=en`;
        console.log("Request URL:", url);

        const response = await fetch(url);
        const data = await response.json();
        console.log("API Response:", data);

        if (data.status === "success" && data.results) {
          setArticles(data.results);
        } else {
          const errorMsg = data.message || "Failed to fetch news. Please try again.";
          setError(errorMsg);
          setArticles([]);
        }
      } catch (error) {
        console.error("Fetch error:", error);
        setError("Network error. Please check your connection.");
        setArticles([]);
      } finally {
        setLoading(false);
      }
    };

    fetchNews();
  }, [category]);

  return (
    <div>
      <h2 className="text-center">
        Latest <span className="badge bg-danger">News</span>
        {category && VALID_CATEGORIES.includes(category) && category !== "top" && (
          <span className="badge bg-secondary ms-2">{category}</span>
        )}
      </h2>

      {loading && <p className="text-center">Loading...</p>}

      {error && (
        <div className="alert alert-danger text-center" role="alert">
          {error}
        </div>
      )}

      {!loading && !error && articles.length === 0 && (
        <p className="text-center">No articles found. Try a different category.</p>
      )}

      {!loading && !error && articles.map((news) => (
        <NewsItem
          key={news.article_id}
          title={news.title}
          description={news.description || "No description available"}
          src={news.image_url}
          url={news.link}
          source={news.source_name}
          publishedAt={news.pubDate}
        />
      ))}
    </div>
  );
};

export default NewsBoard;