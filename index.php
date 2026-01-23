<?php
$config = require __DIR__ . '/config.php';
$plansApiBaseUrl = '';

if (is_array($config) && !empty($config['plans_api_base_url'])) {
    $plansApiBaseUrl = $config['plans_api_base_url'];
}
?>
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title data-i18n="title">ProntoApp - Modern Business Communication</title>
    <!-- Bootstrap 5 CSS -->
    <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.0-alpha1/dist/css/bootstrap.min.css" rel="stylesheet">
    <!-- FontAwesome -->
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0/css/all.min.css">
    <!-- Google Fonts -->
    <link href="https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;500;600;700&display=swap" rel="stylesheet">
    <!-- Custom CSS -->
    <link rel="stylesheet" href="css/style.css">
    <script>
        window.PRONTOAPP_CONFIG = window.PRONTOAPP_CONFIG || {};
        window.PRONTOAPP_CONFIG.plansApiBaseUrl = <?php echo json_encode($plansApiBaseUrl); ?>;
    </script>
</head>
<body>
    <!-- Navigation -->
    <nav class="navbar navbar-expand-lg navbar-dark bg-primary fixed-top">
        <div class="container">
            <a class="navbar-brand" href="#">
                <img src="prontoapp.png" alt="ProntoApp Logo" class="me-2" style="height: 40px; width: auto;">
                <span class="brand-text">ProntoApp</span>
            </a>
            <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav">
                <span class="navbar-toggler-icon"></span>
            </button>
            <div class="collapse navbar-collapse" id="navbarNav">
                <ul class="navbar-nav ms-auto">
                    <li class="nav-item">
                        <a class="nav-link active" href="#hero" data-i18n="nav_home">Home</a>
                    </li>
                    <li class="nav-item">
                        <a class="nav-link" href="#features" data-i18n="nav_features">Features</a>
                    </li>
                    <li class="nav-item">
                        <a class="nav-link" href="#acquisition" data-i18n="nav_plans">Plans</a>
                    </li>
                    <li class="nav-item">
                        <a class="nav-link" href="#testimonials" data-i18n="nav_testimonials">Testimonials</a>
                    </li>
                    <li class="nav-item">
                        <a class="nav-link" href="#contact" data-i18n="nav_contact">Contact</a>
                    </li>
                    <li class="nav-item">
                        <a class="nav-link" href="https://panel.prontoapp.info/auth/login" target="_blank" data-i18n="nav_client">Already a client? Click here</a>
                    </li>
                    <li class="nav-item">
                        <div class="language-switcher">
                            <button id="lang-toggle" class="btn btn-outline-light btn-sm">
                                <span id="current-lang">ES</span> | EN
                            </button>
                        </div>
                    </li>
                </ul>
            </div>
        </div>
    </nav>

    <!-- Hero Section -->
    <section id="hero" class="hero-section">
        <div class="container">
            <div class="row align-items-center">
                <div class="col-lg-6 text-center text-lg-start">
                    <h1 class="display-4 fw-bold mb-3 hero-title" data-i18n="hero_title">MODERN BUSINESS COMMUNICATION</h1>
                    <p class="lead mb-4 hero-subtitle" data-i18n="hero_subtitle">The ultimate solution to stay connected with your customers at all times</p>
                    <p class="mb-4 hero-description" data-i18n="hero_description">ProntoApp allows you to send notifications about products, discounts and promotions to subscribed customers quickly and efficiently.</p>
                    <a href="#contact" class="btn btn-warning btn-lg px-4 py-2 hero-cta" data-i18n="hero_cta">Get Started Now</a>
                </div>
                <div class="col-lg-6 mt-5 mt-lg-0">
                    <img src="prontoapp.png" alt="ProntoApp Logo" class="img-fluid rounded shadow mx-auto d-block" style="max-height: 400px; width: auto;">
                </div>
            </div>
        </div>
    </section>

    <!-- Introduction Section -->
    <section id="introduction" class="py-5 bg-light">
        <div class="container">
            <div class="row">
                <div class="col-12 text-center mb-5">
                    <h2 class="display-5 fw-bold mb-3" data-i18n="intro_title">Industry Leader in Business Innovation</h2>
                    <p class="lead" data-i18n="intro_subtitle">ProntoApp is recognized for its innovation, security, ease of use and scalability</p>
                </div>
            </div>
            <div class="row g-4">
                <div class="col-md-6 col-lg-3">
                    <div class="card text-center feature-card h-100">
                        <div class="card-body">
                            <div class="icon-wrapper bg-primary text-white rounded-circle mx-auto mb-3">
                                <i class="fas fa-lightbulb fa-2x"></i>
                            </div>
                            <h5 class="card-title" data-i18n="innovation">Innovation</h5>
                            <p class="card-text" data-i18n="innovation_desc">Advanced technological solutions that drive your business toward the future</p>
                        </div>
                    </div>
                </div>
                <div class="col-md-6 col-lg-3">
                    <div class="card text-center feature-card h-100">
                        <div class="card-body">
                            <div class="icon-wrapper bg-success text-white rounded-circle mx-auto mb-3">
                                <i class="fas fa-shield-alt fa-2x"></i>
                            </div>
                            <h5 class="card-title" data-i18n="security">Security</h5>
                            <p class="card-text" data-i18n="security_desc">We protect your data and your customers' data with the highest standards</p>
                        </div>
                    </div>
                </div>
                <div class="col-md-6 col-lg-3">
                    <div class="card text-center feature-card h-100">
                        <div class="card-body">
                            <div class="icon-wrapper bg-warning text-white rounded-circle mx-auto mb-3">
                                <i class="fas fa-user-friends fa-2x"></i>
                            </div>
                            <h5 class="card-title" data-i18n="usability">Ease of Use</h5>
                            <p class="card-text" data-i18n="usability_desc">Intuitive interface that anyone can master in minutes</p>
                        </div>
                    </div>
                </div>
                <div class="col-md-6 col-lg-3">
                    <div class="card text-center feature-card h-100">
                        <div class="card-body">
                            <div class="icon-wrapper bg-info text-white rounded-circle mx-auto mb-3">
                                <i class="fas fa-chart-line fa-2x"></i>
                            </div>
                            <h5 class="card-title" data-i18n="scalability">Scalability</h5>
                            <p class="card-text" data-i18n="scalability_desc">We grow with your business without interruptions or artificial limits</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </section>

    <!-- Features Section -->
    <section id="features" class="py-5">
        <div class="container">
            <div class="row">
                <div class="col-12 text-center mb-5">
                    <h2 class="display-5 fw-bold mb-3" data-i18n="features_title">Main Features</h2>
                    <p class="lead" data-i18n="features_subtitle">Powerful tools to communicate effectively with your customers</p>
                </div>
            </div>
            <div class="row g-4 align-items-center">
                <div class="col-lg-6">
                    <div class="feature-item mb-4">
                        <div class="d-flex">
                            <div class="icon-wrapper bg-primary text-white rounded-circle flex-shrink-0 me-3">
                                <i class="fas fa-mobile-alt"></i>
                            </div>
                            <div>
                                <h5 data-i18n="feature_1">Intuitive Design</h5>
                                <p class="mb-0" data-i18n="feature_1_desc">Easy-to-use interface for both you and your end customers</p>
                            </div>
                        </div>
                    </div>
                    <div class="feature-item mb-4">
                        <div class="d-flex">
                            <div class="icon-wrapper bg-success text-white rounded-circle flex-shrink-0 me-3">
                                <i class="fas fa-bell"></i>
                            </div>
                            <div>
                                <h5 data-i18n="feature_2">Smart Notifications</h5>
                                <p class="mb-0" data-i18n="feature_2_desc">Keep your customers informed about products, discounts and promotions</p>
                            </div>
                        </div>
                    </div>
                    <div class="feature-item mb-4">
                        <div class="d-flex">
                            <div class="icon-wrapper bg-warning text-white rounded-circle flex-shrink-0 me-3">
                                <i class="fas fa-map-marker-alt"></i>
                            </div>
                            <div>
                                <h5 data-i18n="feature_3">Complete Communication</h5>
                                <p class="mb-0" data-i18n="feature_3_desc">Send notifications, schedules, locations and business information</p>
                            </div>
                        </div>
                    </div>
                </div>
                <div class="col-lg-6">
                    <div class="feature-item mb-4">
                        <div class="d-flex">
                            <div class="icon-wrapper bg-info text-white rounded-circle flex-shrink-0 me-3">
                                <i class="fas fa-bullhorn"></i>
                            </div>
                            <div>
                                <h5 data-i18n="feature_4">Bulk Sending</h5>
                                <p class="mb-0" data-i18n="feature_4_desc">Send mass or individual notifications according to your needs</p>
                            </div>
                        </div>
                    </div>
                    <div class="feature-item mb-4">
                        <div class="d-flex">
                            <div class="icon-wrapper bg-danger text-white rounded-circle flex-shrink-0 me-3">
                                <i class="fas fa-clock"></i>
                            </div>
                            <div>
                                <h5 data-i18n="feature_5">Real-Time Alerts</h5>
                                <p class="mb-0" data-i18n="feature_5_desc">Manual, activation-based or scheduled notifications</p>
                            </div>
                        </div>
                    </div>
                    <div class="feature-item mb-4">
                        <div class="d-flex">
                            <div class="icon-wrapper bg-secondary text-white rounded-circle flex-shrink-0 me-3">
                                <i class="fas fa-gift"></i>
                            </div>
                            <div>
                                <h5 data-i18n="feature_6">Promotions and Events</h5>
                                <p class="mb-0" data-i18n="feature_6_desc">Create promotions, surveys and reminders for important events</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </section>

    <!-- Business Acquisition Section -->
    <section id="acquisition" class="py-5 bg-light">
        <div class="container">
            <div class="row">
                <div class="col-12 text-center mb-5">
                    <h2 class="display-5 fw-bold mb-3" data-i18n="plans_title">Plans designed for growing teams</h2>
                    <p class="lead" data-i18n="plans_subtitle">Choose a plan, complete the registration, and start using ProntoApp in minutes.</p>
                </div>
            </div>
            <div class="row g-4 align-items-stretch" id="plans-container">
                <div class="col-12">
                    <div class="plans-status text-center" id="plans-status" data-i18n="plans_loading">Loading plans...</div>
                </div>
            </div>
        </div>
    </section>

    <!-- Benefits Section -->
    <section id="benefits" class="py-5">
        <div class="container">
            <div class="row">
                <div class="col-12 text-center mb-5">
                    <h2 class="display-5 fw-bold mb-3" data-i18n="benefits_title">Exclusive Benefits</h2>
                    <p class="lead" data-i18n="benefits_subtitle">Maximize your impact with our solutions</p>
                </div>
            </div>
            <div class="row g-4 align-items-center">
                <div class="col-lg-6">
                    <img src="prontoapp.png" alt="ProntoApp Logo" class="img-fluid rounded shadow mx-auto d-block" style="max-height: 400px; width: auto;">
                </div>
                <div class="col-lg-6">
                    <div class="benefit-item mb-4">
                        <h4><i class="fas fa-mobile-alt text-primary me-2"></i> <span data-i18n="benefit_1">Web and Mobile Application</span></h4>
                        <p data-i18n="benefit_1_desc">Work where your customers work daily with our applications designed for your convenience</p>
                    </div>
                    <div class="benefit-item mb-4">
                        <h4><i class="fas fa-chart-line text-success me-2"></i> <span data-i18n="benefit_2">Campaign Conversion</span></h4>
                        <p data-i18n="benefit_2_desc">Transform your sales and discount campaigns into commercial appeal with our platform</p>
                    </div>
                    <div class="benefit-item mb-4">
                        <h4><i class="fas fa-rocket text-warning me-2"></i> <span data-i18n="benefit_3">Fast and Effective Marketing</span></h4>
                        <p data-i18n="benefit_3_desc">Maximize your impact with apps designed for fast and effective marketing</p>
                    </div>
                </div>
            </div>
        </div>
    </section>

    <!-- Testimonials Section -->
    <section id="testimonials" class="py-5 bg-light">
        <div class="container">
            <div class="row">
                <div class="col-12 text-center mb-5">
                    <h2 class="display-5 fw-bold mb-3" data-i18n="testimonials_title">Testimonials</h2>
                    <p class="lead" data-i18n="testimonials_subtitle">Business owners love us</p>
                </div>
            </div>
            <div class="row g-4">
                <div class="col-md-6 col-lg-4">
                    <div class="testimonial-card card border-0 shadow-sm h-100">
                        <div class="card-body">
                            <div class="text-warning mb-3">
                                <i class="fas fa-star"></i>
                                <i class="fas fa-star"></i>
                                <i class="fas fa-star"></i>
                                <i class="fas fa-star"></i>
                                <i class="fas fa-star"></i>
                            </div>
                            <p class="card-text" data-i18n="testimonial_1">"ProntoApp has completely transformed the way we communicate with our customers. Real-time notifications have increased our sales by 40%."</p>
                            <div class="d-flex align-items-center">
                                <img src="https://placehold.co/50x50/007bff/ffffff?text=MC" alt="María Castro" class="rounded-circle me-3">
                                <div>
                                    <h6 class="mb-0" data-i18n="testimonial_1_author">María Castro</h6>
                                    <small class="text-muted" data-i18n="testimonial_1_position">Restaurant Owner</small>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                <div class="col-md-6 col-lg-4">
                    <div class="testimonial-card card border-0 shadow-sm h-100">
                        <div class="card-body">
                            <div class="text-warning mb-3">
                                <i class="fas fa-star"></i>
                                <i class="fas fa-star"></i>
                                <i class="fas fa-star"></i>
                                <i class="fas fa-star"></i>
                                <i class="fas fa-star"></i>
                            </div>
                            <p class="card-text" data-i18n="testimonial_2">"The ease of creating promotions and surveys has improved our relationship with customers. The support is excellent and the platform is intuitive."</p>
                            <div class="d-flex align-items-center">
                                <img src="https://placehold.co/50x50/007bff/ffffff?text=JP" alt="Juan Pérez" class="rounded-circle me-3">
                                <div>
                                    <h6 class="mb-0" data-i18n="testimonial_2_author">Juan Pérez</h6>
                                    <small class="text-muted" data-i18n="testimonial_2_position">Retail Manager</small>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                <div class="col-md-6 col-lg-4">
                    <div class="testimonial-card card border-0 shadow-sm h-100">
                        <div class="card-body">
                            <div class="text-warning mb-3">
                                <i class="fas fa-star"></i>
                                <i class="fas fa-star"></i>
                                <i class="fas fa-star"></i>
                                <i class="fas fa-star"></i>
                                <i class="fas fa-star-half-alt"></i>
                            </div>
                            <p class="card-text" data-i18n="testimonial_3">"Since we implemented ProntoApp, we have seen a significant increase in customer loyalty. Scheduled notifications are a key feature for our business."</p>
                            <div class="d-flex align-items-center">
                                <img src="https://placehold.co/50x50/007bff/ffffff?text=SR" alt="Sofía Rodríguez" class="rounded-circle me-3">
                                <div>
                                    <h6 class="mb-0" data-i18n="testimonial_3_author">Sofía Rodríguez</h6>
                                    <small class="text-muted" data-i18n="testimonial_3_position">Marketing Director</small>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </section>

    <!-- Contact Section -->
    <section id="contact" class="py-5">
        <div class="container">
            <div class="row">
                <div class="col-12 text-center mb-5">
                    <h2 class="display-5 fw-bold mb-3" data-i18n="contact_title">Contact Us</h2>
                    <p class="lead" data-i18n="contact_subtitle">Ready to get started? Send us a message</p>
                </div>
            </div>
            <div class="row justify-content-center">
                <div class="col-lg-8">
                    <div class="card border-0 shadow-sm">
                        <div class="card-body p-5">
                            <form id="contactForm" action="send_mail.php" method="post">
                                <div id="formAlert" class="alert d-none" role="alert"></div>
                                <div class="mb-3">
                                    <label for="name" class="form-label" data-i18n="contact_name">Name</label>
                                    <input type="text" class="form-control" id="name" name="name" required data-i18n="contact_name">
                                </div>
                                <div class="mb-3">
                                    <label for="email" class="form-label" data-i18n="contact_email">Email</label>
                                    <input type="email" class="form-control" id="email" name="email" required data-i18n="contact_email">
                                </div>
                                <div class="mb-3">
                                    <label for="message" class="form-label" data-i18n="contact_message">Message</label>
                                    <textarea class="form-control" id="message" name="message" rows="5" required data-i18n="contact_message"></textarea>
                                </div>
                                <div class="d-grid">
                                    <button type="submit" class="btn btn-primary btn-lg" data-i18n="contact_send">Send Message</button>
                                </div>
                            </form>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </section>

    <!-- Footer -->
    <footer class="bg-dark text-white pt-5 pb-4">
        <div class="container">
            <div class="row">
                <div class="col-md-4 mb-4 mb-md-0">
                    <h5 class="mb-3">ProntoApp</h5>
                    <p data-i18n="footer_description">The ultimate solution to stay connected with your customers at all times.</p>
                    <div class="social-links mt-3">
                        <a href="#" class="text-white me-3 text-decoration-none"><i class="fab fa-facebook-f"></i></a>
                        <a href="#" class="text-white me-3 text-decoration-none"><i class="fab fa-twitter"></i></a>
                        <a href="#" class="text-white me-3 text-decoration-none"><i class="fab fa-instagram"></i></a>
                        <a href="#" class="text-white text-decoration-none"><i class="fab fa-linkedin-in"></i></a>
                    </div>
                </div>
                <div class="col-md-4 mb-4 mb-md-0">
                    <h5 class="mb-3">Contact</h5>
                    <ul class="list-unstyled">
                        <li class="mb-2"><i class="fas fa-map-marker-alt me-2"></i> <span data-i18n="footer_address">Business City, 123</span></li>
                        <li class="mb-2"><i class="fas fa-phone me-2"></i> <span data-i18n="footer_phone">(714) 450-6292</span></li>
                        <li class="mb-2"><i class="fas fa-envelope me-2"></i> <span data-i18n="footer_email">prontoapp714@gmail.com</span></li>
                    </ul>
                </div>
                <div class="col-md-4">
                    <h5 class="mb-3" data-i18n="footer_language">Language</h5>
                    <div class="language-switcher-footer">
                        <button id="lang-toggle-footer" class="btn btn-outline-light btn-sm">
                            <span id="current-lang-footer">ES</span> | EN
                        </button>
                    </div>
                    <div class="mt-4">
                        <h5 class="mb-3" data-i18n="footer_links">Enlaces Rápidos</h5>
                        <ul class="list-unstyled">
                            <li class="mb-2"><a href="#hero" class="text-white text-decoration-none" data-i18n="nav_home">Inicio</a></li>
                            <li class="mb-2"><a href="#features" class="text-white text-decoration-none" data-i18n="nav_features">Características</a></li>
                            <li class="mb-2"><a href="#acquisition" class="text-white text-decoration-none" data-i18n="nav_plans">Planes</a></li>
                            <li class="mb-2"><a href="#contact" class="text-white text-decoration-none" data-i18n="nav_contact">Contacto</a></li>
                            <li class="mb-2"><a href="https://panel.prontoapp.info/auth/login" class="text-white text-decoration-none" data-i18n="nav_client" target="_blank">¿Ya eres cliente? Haz clic aquí</a></li>
                        </ul>
                    </div>
                </div>
            </div>
            <hr class="my-4 bg-secondary">
            <div class="row">
                <div class="col-12 text-center">
                    <p class="mb-0" data-i18n="footer_copyright">&copy; 2025 ProntoApp. All rights reserved. </p>
                </div>
            </div>
        </div>
    </footer>

    <!-- WhatsApp Floating Button -->
    <a href="#" id="whatsappButton" class="whatsapp-float text-decoration-none" target="_blank">
        <i class="fab fa-whatsapp"></i>
    </a>

    <!-- Bootstrap JS Bundle with Popper -->
    <script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.0-alpha1/dist/js/bootstrap.bundle.min.js"></script>
    <!-- Custom JS -->
    <script src="js/script.js"></script>
</body>
</html>
