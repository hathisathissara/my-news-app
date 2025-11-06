
import React from 'react';
import './NewsItem.css';

const NewsItem = ({ title, description, src, url }) => {
    const imageSrc = src ? src : "https://via.placeholder.com/150";
    return (
        <div>
            <img src={imageSrc} alt={title} className="news-image" />
            <div className="news-content">
                <h3 className="news-title">{title}</h3>
                <p className="news-description">
                    {description ? description.slice(0, 90) + "..." : "No description available."}
                </p>
                <a href={url} target="_blank" rel="noopener noreferrer" className="read-more-btn">
                    Read More
                </a>
            </div>
        </div>
    )
}

export default NewsItem;