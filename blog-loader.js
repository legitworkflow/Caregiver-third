// blog-loader.js
const API_URL = 'http://127.0.0.1:8000/api';

async function loadBlogPosts(category = null) {
  try {
    let url = `${API_URL}/blog/?status=published`;
    if (category) {
      url += `&category=${category}`;
    }
    
    const response = await fetch(url);
    const data = await response.json();
    
    const blogContainer = document.getElementById('blog-posts');
    blogContainer.innerHTML = '';
    
    data.results.forEach(post => {
      const blogCard = `
        <div class="col-lg-4 col-md-6">
          <article class="card blog-card h-100 shadow">
            <div class="overflow-hidden">
              <img src="${post.featured_image || 'placeholder.jpg'}" 
                   alt="${post.title}" class="card-img-top">
            </div>
            <div class="card-body">
              <div class="d-flex justify-content-between mb-3">
                <span class="blog-badge bg-primary-subtle text-primary">
                  ${post.category_display}
                </span>
                <small class="text-muted">
                  ${new Date(post.created_at).toLocaleDateString()}
                </small>
              </div>
              <h5 class="card-title fw-bold mb-3">${post.title}</h5>
              <p class="card-text text-muted mb-3">${post.excerpt}</p>
              <a href="blog-detail.html?id=${post.id}" class="read-more">
                Read More →
              </a>
            </div>
          </article>
        </div>
      `;
      blogContainer.innerHTML += blogCard;
    });
  } catch (error) {
    console.error('Error loading blog posts:', error);
  }
}

// Load on page load
document.addEventListener('DOMContentLoaded', () => {
  loadBlogPosts();
});