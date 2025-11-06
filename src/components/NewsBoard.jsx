// src/components/NewsBoard.jsx

import React, { useState, useEffect } from 'react';
import NewsItem from './NewsItem';
import Spinner from './Spinner'; // Assuming you have this component
import './NewsBoard.css';

const NewsBoard = ({ category }) => {
    const [articles, setArticles] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchNews = async () => {
            setLoading(true);
            setError(null);

            try {
                // ✅ CHANGE 1: Use the correct API key for newsdata.io
                const apiKey = import.meta.env.VITE_NEWSDATA_API_KEY;

                // ✅ CHANGE 2: Handle the 'general' category by changing it to 'top' for the API call
                const apiCategory = category === 'general' ? 'top' : category;

                const url = `https://newsdata.io/api/1/news?apikey=${apiKey}&country=lk&category=${apiCategory}`;

                const response = await fetch(url);

                // Better error handling to see the API's message
                if (!response.ok) {
                    const errorData = await response.json(); // Get the error message from the API
                    throw new Error(errorData.results?.message || 'Network response was not ok');
                }

                const data = await response.json();

                // Filter out articles without an image for a cleaner UI
                const filteredArticles = (data.results || []).filter(article => article.image_url);
                setArticles(filteredArticles);

            } catch (error) {
                setError(error.message);
            } finally {
                setLoading(false);
            }
        };

        fetchNews();
    }, [category]);

    // Use LoadingSpinner component for a better UX
    if (loading) return <Spinner />;
    if (error) return <p className="status-message">Error fetching news: {error}</p>;

    return (
        <div>
            <h2 className="text-center">
                Latest <span className="badge">News</span>
            </h2>
            <div className="news-board">
                {articles.length === 0 ? (
                    <p className="status-message">No articles found for this category.</p>
                ) : (
                    articles.map((news, index) => (
                        <NewsItem
                            key={news.article_id || index} // Use a unique ID from the API if available
                            title={news.title}
                            description={news.description}
                            src={news.image_url}
                            url={news.link}
                        />
                    ))
                )}
            </div>
        </div>
    );
};

export default NewsBoard;