// ProntoApp Landing Page JavaScript

// Translations object
const translations = {
  es: {
    // Document title
    "title": "ProntoApp - Comunicación Empresarial Moderna",
    
    // Navigation
    "nav_home": "Inicio",
    "nav_features": "Características",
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
  
  // Language toggle event listeners
  const langToggles = document.querySelectorAll('#lang-toggle, #lang-toggle-footer');
  langToggles.forEach(toggle => {
    toggle.addEventListener('click', toggleLanguage);
  });
  
  // Contact form submission
  const contactForm = document.getElementById('contactForm');
  if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
      e.preventDefault();
      
      // Get form values
      const name = document.getElementById('name').value;
      const email = document.getElementById('email').value;
      const message = document.getElementById('message').value;
      
      // In a real application, you would send this data to a server
      // For this demo, we'll just show an alert
      const thankYouMessage = currentLang === 'es' 
        ? `¡Gracias ${name}! Hemos recibido su mensaje y nos pondremos en contacto pronto.` 
        : `Thank you ${name}! We have received your message and will contact you soon.`;
      
      alert(thankYouMessage);
      
      // Reset form
      contactForm.reset();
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
  
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        // Add different animations based on element type
        if (entry.target.classList.contains('feature-card')) {
          entry.target.classList.add('animate__animated', 'animate__fadeInUp');
        } else if (entry.target.classList.contains('testimonial-card')) {
          entry.target.classList.add('animate__animated', 'animate__zoomIn');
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
          observer.unobserve(entry.target);
        }, 1000);
      }
    });
  }, observerOptions);
  
  // Observe different types of elements
  document.querySelectorAll('.feature-card, .testimonial-card, .feature-item, .benefit-item').forEach(element => {
    observer.observe(element);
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