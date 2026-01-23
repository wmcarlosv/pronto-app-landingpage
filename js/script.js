// ProntoApp Landing Page JavaScript

// Translations object
const translations = {
  es: {
    // Document title
    "title": "ProntoApp - Comunicación Empresarial Moderna",
    
    // Navigation
    "nav_home": "Inicio",
    "nav_features": "Características",
    "nav_plans": "Planes",
    "nav_testimonials": "Testimonios",
    "nav_contact": "Contacto",
    "nav_client": "¿Ya eres cliente? Haz clic aquí",
    
    // Hero Section
    "hero_title": "COMUNICACIÓN EMPRESARIAL MODERNA",
    "hero_subtitle": "La solución definitiva para mantenerse conectado con sus clientes en todo momento",
    "hero_description": "ProntoApp le permite enviar notificaciones sobre productos, descuentos y promociones a clientes suscritos de manera rápida y eficiente.",
    "hero_cta": "Comenzar ahora",
    
    // Introduction Section
    "intro_title": "Líder en Innovación Empresarial",
    "intro_subtitle": "ProntoApp es reconocida por su innovación, seguridad, facilidad de uso y escalabilidad",
    "innovation": "Innovación",
    "innovation_desc": "Soluciones tecnológicas avanzadas que impulsan su negocio hacia el futuro",
    "security": "Seguridad",
    "security_desc": "Protegemos sus datos y los de sus clientes con los más altos estándares",
    "usability": "Facilidad de Uso",
    "usability_desc": "Interfaz intuitiva que cualquiera puede dominar en minutos",
    "scalability": "Escalabilidad",
    "scalability_desc": "Crecemos con su negocio sin interrupciones ni límites artificiales",
    
    // Features Section
    "features_title": "Características Principales",
    "features_subtitle": "Herramientas poderosas para comunicarse con sus clientes de manera efectiva",
    "feature_1": "Diseño Intuitivo",
    "feature_1_desc": "Interfaz fácil de usar tanto para usted como para sus clientes finales",
    "feature_2": "Notificaciones Inteligentes",
    "feature_2_desc": "Mantenga informados a sus clientes sobre productos, descuentos y promociones",
    "feature_3": "Comunicación Completa",
    "feature_3_desc": "Envíe notificaciones, horarios, ubicaciones e información del negocio",
    "feature_4": "Envíos Masivos",
    "feature_4_desc": "Envíe notificaciones masivas o individuales según sus necesidades",
    "feature_5": "Alertas en Tiempo Real",
    "feature_5_desc": "Notificaciones manuales, por activación o programadas",
    "feature_6": "Promociones y Eventos",
    "feature_6_desc": "Cree promociones, encuestas y recordatorios de eventos importantes",
    
    // Acquisition Section
    "acquisition_title": "¿Listo para Transformar su Negocio?",
    "acquisition_subtitle": "Contáctenos hoy para aprender cómo ProntoApp puede ayudarlo a conectarse con sus clientes",
    "acquisition_plan": "Planes de Servicio Personalizados",
    "acquisition_plan_desc": "Adaptamos nuestras soluciones a las necesidades de su negocio",
    "acquisition_benefit_1": "Planes personalizados diseñados para su negocio",
    "acquisition_benefit_2": "Equipo de soporte dedicado",
    "acquisition_benefit_3": "Sin tarifas de configuración ni integración",
    "acquisition_benefit_4": "Opciones de contrato flexibles",
    "acquisition_cta": "Comenzar Hoy",

    // Plans Section
    "plans_title": "Planes de suscripción para tu negocio",
    "plans_subtitle": "Elige un plan, completa el registro y comienza a usar ProntoApp en minutos.",
    "plans_loading": "Cargando planes disponibles...",
    "plans_error": "No pudimos cargar los planes. Inténtalo de nuevo más tarde.",
    "plans_empty": "No hay planes disponibles en este momento.",
    "plans_cta": "Elegir plan",
    "plans_per_month": "/ mes",
    "plans_every_x_months": "/ cada {months} meses",
    
    // Benefits Section
    "benefits_title": "Beneficios Exclusivos",
    "benefits_subtitle": "Maximice su impacto con nuestras soluciones",
    "benefit_1": "Aplicación Web y Móvil",
    "benefit_1_desc": "Trabaje donde sus clientes trabajan diariamente con nuestras aplicaciones diseñadas para su comodidad",
    "benefit_2": "Conversión de Campañas",
    "benefit_2_desc": "Transforme sus campañas de ventas y descuentos en atractivo comercial con nuestra plataforma",
    "benefit_3": "Marketing Rápido y Eficaz",
    "benefit_3_desc": "Maximice su impacto con apps diseñadas para marketing rápido y eficaz",
    
    // Testimonials Section
    "testimonials_title": "Testimonios",
    "testimonials_subtitle": "Los dueños de negocios nos aman",
    "testimonial_1": "ProntoApp ha transformado completamente nuestra forma de comunicarnos con nuestros clientes. Las notificaciones en tiempo real han incrementado nuestras ventas en un 40%.",
    "testimonial_1_author": "María Castro",
    "testimonial_1_position": "Dueña de Restaurante",
    "testimonial_2": "La facilidad de crear promociones y encuestas ha mejorado nuestra relación con los clientes. El soporte es excelente y la plataforma es intuitiva.",
    "testimonial_2_author": "Juan Pérez",
    "testimonial_2_position": "Gerente de Retail",
    "testimonial_3": "Desde que implementamos ProntoApp, hemos visto un aumento significativo en la fidelidad de nuestros clientes. Las notificaciones programadas son una funcionalidad clave para nuestro negocio.",
    "testimonial_3_author": "Sofía Rodríguez",
    "testimonial_3_position": "Directora de Marketing",
    
    // Contact Section
    "contact_title": "Contáctenos",
    "contact_subtitle": "¿Listo para comenzar? Envíenos un mensaje",
    "contact_name": "Nombre",
    "contact_email": "Email",
    "contact_message": "Mensaje",
    "contact_send": "Enviar Mensaje",
    "contact_sending": "Enviando mensaje...",
    "contact_success": "¡Gracias {name}! Hemos recibido su mensaje y nos pondremos en contacto pronto.",
    "contact_error": "No se pudo enviar el mensaje. Inténtelo de nuevo más tarde.",
    
    // Footer
    "footer_description": "La solución definitiva para mantenerse conectado con sus clientes en todo momento.",
    "footer_address": "Ciudad Empresarial, 123",
    "footer_phone": "(714) 450-6292",
    "footer_email": "prontoapp714@gmail.com",
    "footer_language": "Idioma",
    "footer_links": "Enlaces Rápidos",
    "footer_copyright": "© 2025 ProntoApp. Todos los derechos reservados."
  },
  en: {
    // Document title
    "title": "ProntoApp - Modern Business Communication",
    
    // Navigation
    "nav_home": "Home",
    "nav_features": "Features",
    "nav_plans": "Plans",
    "nav_testimonials": "Testimonials",
    "nav_contact": "Contact",
    "nav_client": "Already a client? Click here",
    
    // Hero Section
    "hero_title": "MODERN BUSINESS COMMUNICATION",
    "hero_subtitle": "The ultimate solution to stay connected with your customers at all times",
    "hero_description": "ProntoApp allows you to send notifications about products, discounts and promotions to subscribed customers quickly and efficiently.",
    "hero_cta": "Get Started Now",
    
    // Introduction Section
    "intro_title": "Industry Leader in Business Innovation",
    "intro_subtitle": "ProntoApp is recognized for its innovation, security, ease of use and scalability",
    "innovation": "Innovation",
    "innovation_desc": "Advanced technological solutions that drive your business toward the future",
    "security": "Security",
    "security_desc": "We protect your data and your customers' data with the highest standards",
    "usability": "Ease of Use",
    "usability_desc": "Intuitive interface that anyone can master in minutes",
    "scalability": "Scalability",
    "scalability_desc": "We grow with your business without interruptions or artificial limits",
    
    // Features Section
    "features_title": "Main Features",
    "features_subtitle": "Powerful tools to communicate effectively with your customers",
    "feature_1": "Intuitive Design",
    "feature_1_desc": "Easy-to-use interface for both you and your end customers",
    "feature_2": "Smart Notifications",
    "feature_2_desc": "Keep your customers informed about products, discounts and promotions",
    "feature_3": "Complete Communication",
    "feature_3_desc": "Send notifications, schedules, locations and business information",
    "feature_4": "Bulk Sending",
    "feature_4_desc": "Send mass or individual notifications according to your needs",
    "feature_5": "Real-Time Alerts",
    "feature_5_desc": "Manual, activation-based or scheduled notifications",
    "feature_6": "Promotions and Events",
    "feature_6_desc": "Create promotions, surveys and reminders for important events",
    
    // Acquisition Section
    "acquisition_title": "Ready to Transform Your Business?",
    "acquisition_subtitle": "Contact us today to learn how ProntoApp can help you connect with your customers",
    "acquisition_plan": "Personalized Service Plans",
    "acquisition_plan_desc": "We tailor our solutions to fit your business needs",
    "acquisition_benefit_1": "Custom plans designed for your business",
    "acquisition_benefit_2": "Dedicated support team",
    "acquisition_benefit_3": "No setup or integration fees",
    "acquisition_benefit_4": "Flexible contract options",
    "acquisition_cta": "Get Started Today",

    // Plans Section
    "plans_title": "Plans designed for growing teams",
    "plans_subtitle": "Choose a plan, complete the registration, and start using ProntoApp in minutes.",
    "plans_loading": "Loading plans...",
    "plans_error": "We couldn't load plans right now. Please try again later.",
    "plans_empty": "No plans are available right now.",
    "plans_cta": "Select plan",
    "plans_per_month": "/ month",
    "plans_every_x_months": "/ every {months} months",
    
    // Benefits Section
    "benefits_title": "Exclusive Benefits",
    "benefits_subtitle": "Maximize your impact with our solutions",
    "benefit_1": "Web and Mobile Application",
    "benefit_1_desc": "Work where your customers work daily with our applications designed for your convenience",
    "benefit_2": "Campaign Conversion",
    "benefit_2_desc": "Transform your sales and discount campaigns into commercial appeal with our platform",
    "benefit_3": "Fast and Effective Marketing",
    "benefit_3_desc": "Maximize your impact with apps designed for fast and effective marketing",
    
    // Testimonials Section
    "testimonials_title": "Testimonials",
    "testimonials_subtitle": "Business owners love us",
    "testimonial_1": "ProntoApp has completely transformed the way we communicate with our customers. Real-time notifications have increased our sales by 40%.",
    "testimonial_1_author": "María Castro",
    "testimonial_1_position": "Restaurant Owner",
    "testimonial_2": "The ease of creating promotions and surveys has improved our relationship with customers. The support is excellent and the platform is intuitive.",
    "testimonial_2_author": "Juan Pérez",
    "testimonial_2_position": "Retail Manager",
    "testimonial_3": "Since we implemented ProntoApp, we have seen a significant increase in customer loyalty. Scheduled notifications are a key feature for our business.",
    "testimonial_3_author": "Sofía Rodríguez",
    "testimonial_3_position": "Marketing Director",
    
    // Contact Section
    "contact_title": "Contact Us",
    "contact_subtitle": "Ready to get started? Send us a message",
    "contact_name": "Name",
    "contact_email": "Email",
    "contact_message": "Message",
    "contact_send": "Send Message",
    "contact_sending": "Sending message...",
    "contact_success": "Thank you {name}! We have received your message and will contact you soon.",
    "contact_error": "Unable to send the message. Please try again later.",
    
    // Footer
    "footer_description": "The ultimate solution to stay connected with your customers at all times.",
    "footer_address": "Business City, 123",
    "footer_phone": "(714) 450-6292",
    "footer_email": "prontoapp714@gmail.com",
    "footer_language": "Language",
    "footer_links": "Quick Links",
    "footer_copyright": "© 2025 ProntoApp. All rights reserved."
  }
};

// Current language (default to English)
let currentLang = 'en';
const prontoConfig = window.PRONTOAPP_CONFIG || {};
const plansApiBaseUrl = String(prontoConfig.plansApiBaseUrl || '').trim().replace(/\/+$/, '');
const plansApiEndpoint = plansApiBaseUrl ? `${plansApiBaseUrl}/register/api/plans` : '';
let plansCache = null;
let plansStatusKey = 'plans_loading';
let scrollObserver = null;

function getTranslation(key) {
  if (translations[currentLang] && translations[currentLang][key]) {
    return translations[currentLang][key];
  }
  if (translations.en && translations.en[key]) {
    return translations.en[key];
  }
  return '';
}

function formatPlanPrice(plan) {
  if (!plan) {
    return '';
  }

  if (plan.formatted_price) {
    return String(plan.formatted_price);
  }

  if (plan.price != null) {
    const priceValue = Number(plan.price);
    if (!Number.isNaN(priceValue)) {
      const currency = plan.currency ? String(plan.currency).toUpperCase() : '';
      const amount = priceValue.toFixed(2);
      return currency ? `${currency} ${amount}` : `$${amount}`;
    }
  }

  return '';
}

function formatPlanPeriod(monthsValue) {
  const months = Number.parseInt(monthsValue, 10);
  if (!months || months < 1) {
    return '';
  }

  if (months === 1) {
    return getTranslation('plans_per_month') || '/ month';
  }

  const template = getTranslation('plans_every_x_months') || '/ every {months} months';
  return template.replace('{months}', String(months));
}

function showPlansStatus(key) {
  const container = document.getElementById('plans-container');
  if (!container) {
    return;
  }

  plansStatusKey = key;
  container.innerHTML = '';

  const statusCol = document.createElement('div');
  statusCol.className = 'col-12';

  const status = document.createElement('div');
  status.id = 'plans-status';
  status.className = 'plans-status text-center';
  status.textContent = getTranslation(key) || '';

  statusCol.appendChild(status);
  container.appendChild(statusCol);
}

function buildPlanCard(plan) {
  const column = document.createElement('div');
  column.className = 'col-md-6 col-lg-4';

  const card = document.createElement('div');
  card.className = 'plan-card pricing-card h-100';

  const body = document.createElement('div');
  body.className = 'card-body p-4 d-flex flex-column';

  const header = document.createElement('div');
  header.className = 'plan-header';

  const name = document.createElement('h3');
  name.className = 'plan-name mb-2';
  name.textContent = plan.name ? String(plan.name) : '';

  const description = document.createElement('p');
  description.className = 'plan-description text-muted mb-0';
  description.textContent = plan.about ? String(plan.about) : '';

  header.appendChild(name);
  header.appendChild(description);

  const priceWrap = document.createElement('div');
  priceWrap.className = 'plan-price mt-4';

  const amount = document.createElement('span');
  amount.className = 'price-amount';
  amount.textContent = formatPlanPrice(plan);

  const period = document.createElement('span');
  period.className = 'price-period';
  period.textContent = formatPlanPeriod(plan.months);

  if (amount.textContent) {
    priceWrap.appendChild(amount);
  }
  if (period.textContent) {
    priceWrap.appendChild(period);
  }

  const features = document.createElement('ul');
  features.className = 'plan-features list-unstyled mt-4 mb-4';

  if (Array.isArray(plan.features) && plan.features.length) {
    const orderedFeatures = [...plan.features].sort((a, b) => {
      const orderA = Number(a.order);
      const orderB = Number(b.order);
      const safeOrderA = Number.isFinite(orderA) ? orderA : 0;
      const safeOrderB = Number.isFinite(orderB) ? orderB : 0;
      return safeOrderA - safeOrderB;
    });

    orderedFeatures.forEach(feature => {
      const item = document.createElement('li');
      item.className = 'plan-feature';

      const icon = document.createElement('i');
      icon.className = 'fas fa-check-circle';

      const text = document.createElement('span');
      text.textContent = feature.name ? String(feature.name) : '';

      item.appendChild(icon);
      item.appendChild(text);
      features.appendChild(item);
    });
  } else {
    features.classList.add('d-none');
  }

  const cta = document.createElement('a');
  cta.className = 'btn btn-primary plan-cta mt-auto';
  cta.textContent = getTranslation('plans_cta') || 'Select plan';

  let registrationUrl = plan.registration_url ? String(plan.registration_url) : '';
  if (registrationUrl && registrationUrl.startsWith('/') && plansApiBaseUrl) {
    registrationUrl = `${plansApiBaseUrl}${registrationUrl}`;
  }
  if (registrationUrl) {
    cta.href = registrationUrl;
  } else {
    cta.href = '#';
    cta.classList.add('disabled');
    cta.setAttribute('aria-disabled', 'true');
    cta.setAttribute('tabindex', '-1');
  }

  body.appendChild(header);
  body.appendChild(priceWrap);
  body.appendChild(features);
  body.appendChild(cta);
  card.appendChild(body);
  column.appendChild(card);

  return column;
}

function observeAnimatedElements(elements) {
  if (!elements || !elements.length) {
    return;
  }

  if (!scrollObserver) {
    elements.forEach(element => {
      element.classList.add('animate__animated', 'animate__fadeInUp');
    });
    return;
  }

  elements.forEach(element => {
    scrollObserver.observe(element);
  });
}

function renderPlans(plans) {
  const container = document.getElementById('plans-container');
  if (!container) {
    return;
  }

  if (!Array.isArray(plans) || plans.length === 0) {
    showPlansStatus('plans_empty');
    return;
  }

  plansStatusKey = null;
  container.innerHTML = '';

  plans.forEach(plan => {
    container.appendChild(buildPlanCard(plan));
  });

  observeAnimatedElements(container.querySelectorAll('.plan-card'));
}

function loadPlans() {
  if (!plansApiEndpoint) {
    showPlansStatus('plans_error');
    return;
  }

  showPlansStatus('plans_loading');

  fetch(plansApiEndpoint)
    .then(response => response.json())
    .then(data => {
      if (data && data.success && Array.isArray(data.plans)) {
        plansCache = data.plans;
        renderPlans(plansCache);
        return;
      }

      plansCache = [];
      showPlansStatus('plans_empty');
    })
    .catch(() => {
      plansCache = null;
      showPlansStatus('plans_error');
    });
}

// Function to update content based on language
function updateContent(lang) {
  currentLang = lang;
  
  // Update all elements with data-i18n attributes
  document.querySelectorAll('[data-i18n]').forEach(element => {
    const key = element.getAttribute('data-i18n');
    if (translations[lang] && translations[lang][key]) {
      if (element.tagName === 'INPUT' || element.tagName === 'TEXTAREA') {
        element.placeholder = translations[lang][key];
      } else {
        element.textContent = translations[lang][key];
      }
    }
  });
  
  // Update language toggle buttons
  document.getElementById('current-lang').textContent = lang.toUpperCase();
  document.getElementById('current-lang-footer').textContent = lang.toUpperCase();
  
  // Update HTML lang attribute
  document.documentElement.lang = lang;
  
  // Update page title
  if (translations[lang] && translations[lang]['title']) {
    document.title = translations[lang]['title'];
  }

  if (plansCache) {
    renderPlans(plansCache);
  } else if (plansStatusKey) {
    showPlansStatus(plansStatusKey);
  }
}

// Function to toggle language
function toggleLanguage() {
  const newLang = currentLang === 'es' ? 'en' : 'es';
  updateContent(newLang);
  
  // Save preference to localStorage
  localStorage.setItem('preferredLanguage', newLang);
}

// Initialize language
function initLanguage() {
  // Check for saved preference
  const savedLang = localStorage.getItem('preferredLanguage');
  if (savedLang && (savedLang === 'es' || savedLang === 'en')) {
    updateContent(savedLang);
  } else {
    // Default to English
    updateContent('en');
  }
}

// Contact Form Handling
document.addEventListener('DOMContentLoaded', function() {
  // Initialize language
  initLanguage();

  // Load plans from API
  loadPlans();
  
  // Language toggle event listeners
  const langToggles = document.querySelectorAll('#lang-toggle, #lang-toggle-footer');
  langToggles.forEach(toggle => {
    toggle.addEventListener('click', toggleLanguage);
  });
  
  // Contact form submission
  const contactForm = document.getElementById('contactForm');
  if (contactForm) {
    const formAlert = document.getElementById('formAlert');
    const submitButton = contactForm.querySelector('button[type="submit"]');

    const showFormAlert = (type, message) => {
      if (!formAlert) {
        return;
      }
      formAlert.classList.remove('d-none', 'alert-success', 'alert-danger', 'alert-warning');
      formAlert.classList.add(`alert-${type}`);
      formAlert.textContent = message;
    };

    contactForm.addEventListener('submit', function(e) {
      e.preventDefault();

      const formData = new FormData(contactForm);
      const name = String(formData.get('name') || '').trim();

      const sendingMessage = getTranslation('contact_sending') || 'Sending message...';
      showFormAlert('warning', sendingMessage);

      if (submitButton) {
        submitButton.disabled = true;
      }

      const fallbackError = getTranslation('contact_error')
        || 'Unable to send the message. Please try again later.';

      fetch(contactForm.action, {
        method: 'POST',
        body: formData,
        headers: {
          'X-Requested-With': 'XMLHttpRequest'
        }
      })
        .then(async response => {
          let data = null;
          try {
            data = await response.json();
          } catch (error) {
            data = null;
          }

          if (response.ok && data && data.success) {
            const template = getTranslation('contact_success')
              || 'Thank you {name}! We have received your message and will contact you soon.';
            const successMessage = template.replace('{name}', name || '');
            showFormAlert('success', successMessage.trim());
            contactForm.reset();
            return;
          }

          const errorMessage = data && data.message ? data.message : fallbackError;
          showFormAlert('danger', errorMessage);
        })
        .catch(() => {
          showFormAlert('danger', fallbackError);
        })
        .finally(() => {
          if (submitButton) {
            submitButton.disabled = false;
          }
        });
    });
  }
  
  // Smooth scrolling for anchor links
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      e.preventDefault();
      
      const targetId = this.getAttribute('href');
      if (targetId === '#') return;
      
      const targetElement = document.querySelector(targetId);
      if (targetElement) {
        targetElement.scrollIntoView({
          behavior: 'smooth',
          block: 'start'
        });
        
        // Update active nav link
        setTimeout(() => {
          updateActiveNav(targetId);
        }, 500);
      }
    });
  });
  
  // Add animation classes on scroll for various elements
  const observerOptions = {
    root: null,
    rootMargin: '0px',
    threshold: 0.1
  };
  
  scrollObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        // Add different animations based on element type
        if (entry.target.classList.contains('feature-card')) {
          entry.target.classList.add('animate__animated', 'animate__fadeInUp');
        } else if (entry.target.classList.contains('testimonial-card')) {
          entry.target.classList.add('animate__animated', 'animate__zoomIn');
        } else if (entry.target.classList.contains('plan-card')) {
          entry.target.classList.add('animate__animated', 'animate__fadeInUp');
        } else if (entry.target.classList.contains('feature-item')) {
          if (entry.target.closest('.col-lg-6:first-child')) {
            entry.target.classList.add('animate__animated', 'animate__fadeInLeft');
          } else {
            entry.target.classList.add('animate__animated', 'animate__fadeInRight');
          }
        } else if (entry.target.classList.contains('benefit-item')) {
          entry.target.classList.add('animate__animated', 'animate__fadeInUp');
        } else {
          entry.target.classList.add('animate__animated', 'animate__fadeInUp');
        }
        
        // Unobserve the element after animation to prevent re-triggering
        // Add a small delay before unobserving to ensure animation completes
        setTimeout(() => {
          scrollObserver.unobserve(entry.target);
        }, 1000);
      }
    });
  }, observerOptions);
  
  // Observe different types of elements
  document.querySelectorAll('.feature-card, .testimonial-card, .feature-item, .benefit-item, .plan-card').forEach(element => {
    scrollObserver.observe(element);
  });
  
  // Update active navigation based on scroll position
  function updateActiveNav(currentSection = null) {
    const navLinks = document.querySelectorAll('.navbar-nav .nav-link');
    const sections = document.querySelectorAll('section[id]');
    
    if (currentSection) {
      // Update based on clicked link
      navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === currentSection) {
          link.classList.add('active');
        }
      });
    } else {
      // Update based on scroll position
      let current = '';
      sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (window.scrollY >= (sectionTop - 200)) {
          current = '#' + section.getAttribute('id');
        }
      });
      
      navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === current) {
          link.classList.add('active');
        }
      });
    }
  }
  
  // Listen for scroll events to update active nav
  window.addEventListener('scroll', function() {
    updateActiveNav();
  });
  
  // Initialize active nav on page load
  setTimeout(() => {
    updateActiveNav();
  }, 100);
  
  // WhatsApp button functionality
  const whatsappButton = document.getElementById('whatsappButton');
  if (whatsappButton) {
    whatsappButton.addEventListener('click', function(e) {
      e.preventDefault();
      
      // WhatsApp number (international format without + or spaces)
      const phoneNumber = '17144765664';
      
      // Messages in both languages
      const messages = {
        es: 'Estoy interesado en el servicio',
        en: 'I am interested in the service'
      };
      
      // Get current language message
      const message = messages[currentLang] || messages.en;
      
      // Create WhatsApp URL
      const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;
      
      // Open WhatsApp in new tab
      window.open(whatsappUrl, '_blank');
    });
  }
});
