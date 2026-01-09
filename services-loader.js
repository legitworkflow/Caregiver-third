// services-loader.js
const API_URL = 'http://127.0.0.1:8000/api';

async function loadServices() {
  try {
    const response = await fetch(`${API_URL}/services/active/`);
    const services = await response.json();
    
    const servicesContainer = document.getElementById('services-grid');
    servicesContainer.innerHTML = '';
    
    services.forEach(service => {
      const serviceCard = `
        <div class="col-lg-4 col-md-6">
          <div class="card service-card h-100 p-4 shadow">
            <div class="service-icon bg-primary-light text-primary mx-auto">
              ${service.icon}
            </div>
            <h4 class="fw-bold mb-3">${service.name}</h4>
            <p class="text-muted mb-4">${service.short_description}</p>
            <ul class="feature-list text-muted">
              ${service.features_list.map(f => `<li>✓ ${f}</li>`).join('')}
            </ul>
            ${service.starting_price ? 
              `<p class="mt-3 fw-bold">Starting at $${service.starting_price}</p>` 
              : ''}
            <a href="contact.html" class="btn btn-outline-primary mt-4 w-100">
              Learn More
            </a>
          </div>
        </div>
      `;
      servicesContainer.innerHTML += serviceCard;
    });
  } catch (error) {
    console.error('Error loading services:', error);
  }
}

document.addEventListener('DOMContentLoaded', () => {
  loadServices();
});