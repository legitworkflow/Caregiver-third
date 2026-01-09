// admin-dashboard.js - Complete Admin Dashboard Functionality

const API_URL = 'http://127.0.0.1:8000/api';

// Check authentication on page load
if (sessionStorage.getItem('adminLoggedIn') !== 'true') {
    window.location.href = 'admin-login.html';
}

// Initialize dashboard
document.addEventListener('DOMContentLoaded', () => {
    loadDashboardStats();
    loadBlogPosts();
    loadServices();
    loadContactMessages();
    loadNewsletterSubscribers();
});

// ===== NAVIGATION =====
function showSection(sectionId) {
    // Hide all sections
    document.querySelectorAll('.section').forEach(section => {
        section.classList.remove('active');
    });
    
    // Show selected section
    document.getElementById(sectionId).classList.add('active');
    
    // Update active menu item
    document.querySelectorAll('.sidebar-menu a').forEach(link => {
        link.classList.remove('active');
    });
    event.target.classList.add('active');
    
    // Load data for the section
    if (sectionId === 'blog') loadBlogPosts();
    if (sectionId === 'services') loadServices();
    if (sectionId === 'contacts') loadContactMessages();
    if (sectionId === 'newsletter') loadNewsletterSubscribers();
}

// ===== DASHBOARD STATS =====
async function loadDashboardStats() {
    try {
        const response = await fetch(`${API_URL}/dashboard/stats/`, {
            credentials: 'include'
        });
        const stats = await response.json();
        
        const statsHTML = `
            <div class="col-lg-3 col-md-6">
                <div class="stat-card">
                    <div class="d-flex justify-content-between align-items-center">
                        <div>
                            <h3 class="mb-1">${stats.total_blog_posts}</h3>
                            <p class="text-muted mb-0">Blog Posts</p>
                        </div>
                        <div class="fs-1">📝</div>
                    </div>
                </div>
            </div>
            <div class="col-lg-3 col-md-6">
                <div class="stat-card">
                    <div class="d-flex justify-content-between align-items-center">
                        <div>
                            <h3 class="mb-1">${stats.active_services}</h3>
                            <p class="text-muted mb-0">Active Services</p>
                        </div>
                        <div class="fs-1">🥼</div>
                    </div>
                </div>
            </div>
            <div class="col-lg-3 col-md-6">
                <div class="stat-card">
                    <div class="d-flex justify-content-between align-items-center">
                        <div>
                            <h3 class="mb-1">${stats.new_messages}</h3>
                            <p class="text-muted mb-0">New Messages</p>
                        </div>
                        <div class="fs-1">📧</div>
                    </div>
                </div>
            </div>
            <div class="col-lg-3 col-md-6">
                <div class="stat-card">
                    <div class="d-flex justify-content-between align-items-center">
                        <div>
                            <h3 class="mb-1">${stats.active_subscribers}</h3>
                            <p class="text-muted mb-0">Subscribers</p>
                        </div>
                        <div class="fs-1">👥</div>
                    </div>
                </div>
            </div>
        `;
        
        document.getElementById('statsContainer').innerHTML = statsHTML;
    } catch (error) {
        console.error('Error loading stats:', error);
        showResponseModal('Error', 'Failed to load dashboard statistics', 'error');
    }
}

// ===== BLOG POSTS =====
async function loadBlogPosts() {
    try {
        const response = await fetch(`${API_URL}/blog/`, {
            credentials: 'include'
        });
        const data = await response.json();
        
        let tableHTML = `
            <table class="table table-hover">
                <thead>
                    <tr>
                        <th>Title</th>
                        <th>Category</th>
                        <th>Status</th>
                        <th>Views</th>
                        <th>Date</th>
                        <th>Actions</th>
                    </tr>
                </thead>
                <tbody>
        `;
        
        data.results.forEach(post => {
            const statusClass = post.status === 'published' ? 'success' : 'warning';
            tableHTML += `
                <tr>
                    <td>${post.title}</td>
                    <td><span class="badge bg-primary">${post.category_display}</span></td>
                    <td><span class="badge bg-${statusClass}">${post.status}</span></td>
                    <td>${post.views_count}</td>
                    <td>${new Date(post.created_at).toLocaleDateString()}</td>
                    <td>
                        <button class="btn btn-sm btn-outline-primary me-1" onclick="editBlogPost(${post.id})">
                            ✏️ Edit
                        </button>
                        <button class="btn btn-sm btn-outline-danger" onclick="deleteBlogPost(${post.id})">
                            🗑️ Delete
                        </button>
                    </td>
                </tr>
            `;
        });
        
        tableHTML += '</tbody></table>';
        document.getElementById('blogTableContainer').innerHTML = tableHTML;
    } catch (error) {
        console.error('Error loading blog posts:', error);
        showResponseModal('Error', 'Failed to load blog posts', 'error');
    }
}

function showBlogModal(postId = null) {
    const modal = new bootstrap.Modal(document.getElementById('blogModal'));
    const title = document.getElementById('blogModalTitle');
    
    if (postId) {
        title.textContent = 'Edit Blog Post';
        loadBlogPostData(postId);
    } else {
        title.textContent = 'New Blog Post';
        document.getElementById('blogForm').reset();
        document.getElementById('blogId').value = '';
    }
    
    modal.show();
}

async function loadBlogPostData(postId) {
    try {
        const response = await fetch(`${API_URL}/blog/${postId}/`, {
            credentials: 'include'
        });
        const post = await response.json();
        
        document.getElementById('blogId').value = post.id;
        document.getElementById('blogTitle').value = post.title;
        document.getElementById('blogExcerpt').value = post.excerpt;
        document.getElementById('blogContent').value = post.content;
        document.getElementById('blogCategory').value = post.category;
        document.getElementById('blogStatus').value = post.status;
        document.getElementById('blogTags').value = post.tags || '';
    } catch (error) {
        console.error('Error loading blog post:', error);
        showResponseModal('Error', 'Failed to load blog post data', 'error');
    }
}

async function editBlogPost(postId) {
    showBlogModal(postId);
}

async function saveBlogPost() {
    const postId = document.getElementById('blogId').value;
    const postData = {
        title: document.getElementById('blogTitle').value,
        excerpt: document.getElementById('blogExcerpt').value,
        content: document.getElementById('blogContent').value,
        category: document.getElementById('blogCategory').value,
        status: document.getElementById('blogStatus').value,
        tags: document.getElementById('blogTags').value
    };
    
    try {
        const url = postId ? `${API_URL}/blog/${postId}/` : `${API_URL}/blog/`;
        const method = postId ? 'PUT' : 'POST';
        
        const response = await fetch(url, {
            method: method,
            credentials: 'include',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(postData)
        });
        
        if (response.ok) {
            showResponseModal('Success', `Blog post ${postId ? 'updated' : 'created'} successfully!`, 'success');
            bootstrap.Modal.getInstance(document.getElementById('blogModal')).hide();
            loadBlogPosts();
            loadDashboardStats();
        } else {
            const error = await response.json();
            showResponseModal('Error', JSON.stringify(error), 'error');
        }
    } catch (error) {
        console.error('Error saving blog post:', error);
        showResponseModal('Error', 'Failed to save blog post', 'error');
    }
}

async function deleteBlogPost(postId) {
    if (!confirm('Are you sure you want to delete this blog post?')) return;
    
    try {
        const response = await fetch(`${API_URL}/blog/${postId}/`, {
            method: 'DELETE',
            credentials: 'include'
        });
        
        if (response.ok) {
            showResponseModal('Success', 'Blog post deleted successfully!', 'success');
            loadBlogPosts();
            loadDashboardStats();
        } else {
            showResponseModal('Error', 'Failed to delete blog post', 'error');
        }
    } catch (error) {
        console.error('Error deleting blog post:', error);
        showResponseModal('Error', 'Failed to delete blog post', 'error');
    }
}

// ===== SERVICES =====
async function loadServices() {
    try {
        const response = await fetch(`${API_URL}/services/`, {
            credentials: 'include'
        });
        const services = await response.json();
        
        let servicesHTML = '';
        services.forEach(service => {
            const statusClass = service.is_active ? 'success' : 'secondary';
            servicesHTML += `
                <div class="col-md-6">
                    <div class="card">
                        <div class="card-body">
                            <div class="d-flex justify-content-between align-items-start mb-3">
                                <h5>${service.icon} ${service.name}</h5>
                                <div>
                                    <button class="btn btn-sm btn-outline-primary me-1" onclick="editService(${service.id})">
                                        ✏️
                                    </button>
                                    <button class="btn btn-sm btn-outline-danger" onclick="deleteService(${service.id})">
                                        🗑️
                                    </button>
                                </div>
                            </div>
                            <p class="text-muted">${service.short_description}</p>
                            <span class="badge bg-${statusClass}">${service.is_active ? 'Active' : 'Inactive'}</span>
                        </div>
                    </div>
                </div>
            `;
        });
        
        document.getElementById('servicesContainer').innerHTML = servicesHTML;
    } catch (error) {
        console.error('Error loading services:', error);
        showResponseModal('Error', 'Failed to load services', 'error');
    }
}

function showServiceModal(serviceId = null) {
    const modal = new bootstrap.Modal(document.getElementById('serviceModal'));
    const title = document.getElementById('serviceModalTitle');
    
    if (serviceId) {
        title.textContent = 'Edit Service';
        loadServiceData(serviceId);
    } else {
        title.textContent = 'New Service';
        document.getElementById('serviceForm').reset();
        document.getElementById('serviceId').value = '';
    }
    
    modal.show();
}

async function loadServiceData(serviceId) {
    try {
        const response = await fetch(`${API_URL}/services/${serviceId}/`, {
            credentials: 'include'
        });
        const service = await response.json();
        
        document.getElementById('serviceId').value = service.id;
        document.getElementById('serviceName').value = service.name;
        document.getElementById('serviceShortDesc').value = service.short_description;
        document.getElementById('serviceFullDesc').value = service.full_description;
        document.getElementById('serviceFeatures').value = service.features;
        document.getElementById('serviceIcon').value = service.icon;
        document.getElementById('serviceStatus').value = service.is_active.toString();
    } catch (error) {
        console.error('Error loading service:', error);
        showResponseModal('Error', 'Failed to load service data', 'error');
    }
}

async function editService(serviceId) {
    showServiceModal(serviceId);
}

async function saveService() {
    const serviceId = document.getElementById('serviceId').value;
    const serviceData = {
        name: document.getElementById('serviceName').value,
        short_description: document.getElementById('serviceShortDesc').value,
        full_description: document.getElementById('serviceFullDesc').value,
        features: document.getElementById('serviceFeatures').value,
        icon: document.getElementById('serviceIcon').value,
        is_active: document.getElementById('serviceStatus').value === 'true'
    };
    
    try {
        const url = serviceId ? `${API_URL}/services/${serviceId}/` : `${API_URL}/services/`;
        const method = serviceId ? 'PUT' : 'POST';
        
        const response = await fetch(url, {
            method: method,
            credentials: 'include',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(serviceData)
        });
        
        if (response.ok) {
            showResponseModal('Success', `Service ${serviceId ? 'updated' : 'created'} successfully!`, 'success');
            bootstrap.Modal.getInstance(document.getElementById('serviceModal')).hide();
            loadServices();
            loadDashboardStats();
        } else {
            const error = await response.json();
            showResponseModal('Error', JSON.stringify(error), 'error');
        }
    } catch (error) {
        console.error('Error saving service:', error);
        showResponseModal('Error', 'Failed to save service', 'error');
    }
}

async function deleteService(serviceId) {
    if (!confirm('Are you sure you want to delete this service?')) return;
    
    try {
        const response = await fetch(`${API_URL}/services/${serviceId}/`, {
            method: 'DELETE',
            credentials: 'include'
        });
        
        if (response.ok) {
            showResponseModal('Success', 'Service deleted successfully!', 'success');
            loadServices();
            loadDashboardStats();
        } else {
            showResponseModal('Error', 'Failed to delete service', 'error');
        }
    } catch (error) {
        console.error('Error deleting service:', error);
        showResponseModal('Error', 'Failed to delete service', 'error');
    }
}

// ===== CONTACT MESSAGES =====
async function loadContactMessages() {
    try {
        const response = await fetch(`${API_URL}/contacts/`, {
            credentials: 'include'
        });
        const data = await response.json();
        
        let tableHTML = `
            <table class="table table-hover">
                <thead>
                    <tr>
                        <th>Name</th>
                        <th>Email</th>
                        <th>Service</th>
                        <th>Status</th>
                        <th>Date</th>
                        <th>Actions</th>
                    </tr>
                </thead>
                <tbody>
        `;
        
        data.results.forEach(msg => {
            const statusClass = msg.status === 'new' ? 'warning' : msg.status === 'replied' ? 'success' : 'secondary';
            tableHTML += `
                <tr>
                    <td>${msg.name}</td>
                    <td>${msg.email}</td>
                    <td>${msg.service_needed_display}</td>
                    <td><span class="badge bg-${statusClass}">${msg.status}</span></td>
                    <td>${new Date(msg.submitted_at).toLocaleDateString()}</td>
                    <td>
                        <button class="btn btn-sm btn-outline-info" onclick="viewMessage(${msg.id})">
                            👁️ View
                        </button>
                    </td>
                </tr>
            `;
        });
        
        tableHTML += '</tbody></table>';
        document.getElementById('contactsTableContainer').innerHTML = tableHTML;
    } catch (error) {
        console.error('Error loading contacts:', error);
        showResponseModal('Error', 'Failed to load contact messages', 'error');
    }
}

async function viewMessage(msgId) {
    try {
        const response = await fetch(`${API_URL}/contacts/${msgId}/`, {
            credentials: 'include'
        });
        const msg = await response.json();
        
        const messageHTML = `
            <p><strong>From:</strong> ${msg.name}</p>
            <p><strong>Email:</strong> ${msg.email}</p>
            <p><strong>Phone:</strong> ${msg.phone}</p>
            <p><strong>Service:</strong> ${msg.service_needed_display}</p>
            <p><strong>Message:</strong></p>
            <p>${msg.message}</p>
        `;
        
        showResponseModal('Contact Message', messageHTML, 'info');
    } catch (error) {
        console.error('Error viewing message:', error);
        showResponseModal('Error', 'Failed to load message', 'error');
    }
}

// ===== NEWSLETTER =====
async function loadNewsletterSubscribers() {
    try {
        const response = await fetch(`${API_URL}/newsletter/`, {
            credentials: 'include'
        });
        const data = await response.json();
        
        let tableHTML = `
            <table class="table table-hover">
                <thead>
                    <tr>
                        <th>Email</th>
                        <th>Status</th>
                        <th>Subscribed</th>
                    </tr>
                </thead>
                <tbody>
        `;
        
        data.results.forEach(sub => {
            const statusClass = sub.status === 'active' ? 'success' : 'secondary';
            tableHTML += `
                <tr>
                    <td>${sub.email}</td>
                    <td><span class="badge bg-${statusClass}">${sub.status}</span></td>
                    <td>${new Date(sub.subscribed_at).toLocaleDateString()}</td>
                </tr>
            `;
        });
        
        tableHTML += '</tbody></table>';
        document.getElementById('newsletterTableContainer').innerHTML = tableHTML;
    } catch (error) {
        console.error('Error loading newsletter:', error);
        showResponseModal('Error', 'Failed to load newsletter subscribers', 'error');
    }
}

// ===== LOGOUT =====
async function logout() {
    if (!confirm('Are you sure you want to logout?')) return;
    
    try {
        // Logout from Django backend
        await fetch(`${API_URL}/auth/logout/`, {
            method: 'POST',
            credentials: 'include'
        });
        
        // Clear session storage
        sessionStorage.removeItem('adminLoggedIn');
        sessionStorage.removeItem('adminUsername');
        
        // Redirect to login
        window.location.href = 'admin-login.html';
    } catch (error) {
        console.error('Logout error:', error);
        // Still logout locally even if backend fails
        sessionStorage.clear();
        window.location.href = 'admin-login.html';
    }
}

// ===== MODAL HELPER =====
function showResponseModal(title, message, type) {
    const modal = document.getElementById('responseModal');
    const modalHeader = document.getElementById('responseModalHeader');
    const modalTitle = document.getElementById('responseModalTitle');
    const modalBody = document.getElementById('responseModalBody');
    
    modalTitle.textContent = title;
    modalBody.innerHTML = message;
    
    // Set color based on type
    if (type === 'success') {
        modalHeader.className = 'modal-header bg-success text-white';
    } else if (type === 'error') {
        modalHeader.className = 'modal-header bg-danger text-white';
    } else {
        modalHeader.className = 'modal-header bg-info text-white';
    }
    
    const bsModal = new bootstrap.Modal(modal);
    bsModal.show();
}