
import React, { useEffect, useState, useRef } from 'react'
import New from './New'

function Newmain({ mode, pagesize, category }) {
  const [topnew, setTopnew] = useState([])
  const [page, setPage] = useState(1)
  const [totalpage, setTotalpage] = useState()
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)
  const loader = useRef(null);

  useEffect(() => {
    const fetchNews = async () => {
      setLoading(true);
      setError(null);
      
      try {
        const url = `https://newsapi.org/v2/top-headlines?country=us&category=${category}&apiKey=03068ec412c742189a526a10754fdd76&page=${page}&pageSize=${pagesize}`;
        const response = await fetch(url);
        
        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }
        
        const data = await response.json();
        
        if (data.status === 'error') {
          throw new Error(data.message || 'Failed to fetch news');
        }
        
        setTopnew((prevNews) => [...prevNews, ...data.articles]);
        setTotalpage(data.totalResults);
      } catch (err) {
        console.error('Error fetching news:', err);
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchNews();
  }, [page, category, pagesize]);

  useEffect(() => {
    setTopnew([]);
    setPage(1);
    setError(null);
  }, [category, pagesize]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (
          entries[0].isIntersecting &&
          page < Math.ceil(totalpage / pagesize) &&
          !loading
        ) {
          setPage((prevPage) => prevPage + 1);
        }
      },
      { threshold: 0.5 }
    );

    if (loader.current) {
      observer.observe(loader.current);
    }

    return () => {
      if (loader.current) observer.unobserve(loader.current);
    };
  }, [loader, page, totalpage, pagesize, loading]);

  // Format category name
  const formatCategoryName = (cat) => {
    if (!cat) return 'Top Headlines';
    return cat.charAt(0).toUpperCase() + cat.slice(1) + ' News';
  };

  return (
    <div className={`container mt-4 ${mode ? 'bg-light' : 'bg-dark text-light'}`} style={{ minHeight: '100vh' }}>
      {/* Header Section */}
      <div className="row mb-4">
        <div className="col-12">
          <div className="d-flex justify-content-between align-items-center">
            <h1 style={{ 
              color: mode ? '#2E7D32' : '#4CAF50', 
              fontFamily: 'Georgia, serif', 
              fontWeight: '700',
              fontSize: '2.5rem',
              margin: 0
            }}>
              {formatCategoryName(category)}
            </h1>
            <div>
              <span className={`badge ${mode ? 'bg-primary' : 'bg-success'}`}>
                {topnew.length} {topnew.length === 1 ? 'article' : 'articles'}
              </span>
            </div>
          </div>
          <hr style={{ 
            border: 0, 
            height: '2px', 
            background: mode ? 'linear-gradient(90deg, #4CAF50, transparent)' : 'linear-gradient(90deg, #4CAF50, #333)',
            margin: '1rem 0 2rem 0'
          }} />
        </div>
      </div>

      {/* Error Message */}
      {error && (
        <div className="row mb-4">
          <div className="col-12">
            <div className={`alert alert-danger d-flex align-items-center ${mode ? '' : 'bg-dark border border-danger'}`} role="alert">
              <i className="bi bi-exclamation-triangle-fill me-2"></i>
              <div>
                <strong>Error loading news:</strong> {error}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* News Grid */}
      <div className="row">
        {topnew.map((data, index) => (
          <div 
            className="col-12 col-md-6 col-lg-4 mb-4" 
            key={`${data.url}-${index}`}
          >
            <New
              mode={mode}
              title={data.title?.slice(0, 60) || "No Title Available"}
              desc={data.description}
              img={data.urlToImage}
              newsUrl={data.url}
              pub={data.publishedAt}
              author={data.author}
              source={data.source?.name}
            />
          </div>
        ))}
      </div>

      {/* Initial Loading State */}
      {loading && topnew.length === 0 && (
        <div className="row">
          {[...Array(pagesize)].map((_, index) => (
            <div className="col-12 col-md-6 col-lg-4 mb-4" key={index}>
              <div className={`news-skeleton ${mode ? 'bg-light' : 'bg-dark'}`}>
                <div className="skeleton-image"></div>
                <div className="skeleton-title"></div>
                <div className="skeleton-text"></div>
                <div className="skeleton-text short"></div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Load More Indicator */}
      {page < Math.ceil(totalpage / pagesize) && (
        <div ref={loader} className="load-more-container">
          {loading ? (
            <div className="loading-indicator">
              <div className="spinner-border text-primary" role="status">
                <span className="visually-hidden">Loading more articles...</span>
              </div>
              <p className="mt-2 text-muted">Loading more articles...</p>
            </div>
          ) : (
            <div className="scroll-indicator">
              <i className="bi bi-arrow-down"></i>
              <small className="text-muted">Scroll down to load more</small>
            </div>
          )}
        </div>
      )}

      {/* End of Results */}
      {topnew.length > 0 && page >= Math.ceil(totalpage / pagesize) && (
        <div className="end-of-results text-center py-4">
          <div className="text-muted">
            <i className="bi bi-check-circle-fill text-success me-2"></i>
            You've reached the end of the results
          </div>
        </div>
      )}

      {/* No Results */}
      {topnew.length === 0 && !loading && !error && (
        <div className="no-results text-center py-5">
          <i className="bi bi-newspaper display-1 text-muted"></i>
          <h4 className="mt-3 text-muted">No articles found</h4>
          <p className="text-muted">Try changing your search criteria</p>
        </div>
      )}
    </div>
  )
}

export default Newmain