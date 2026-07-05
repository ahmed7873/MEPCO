# Premium Paint Shop Website -- Frontend Only

## Project Goal

Create a world-class, award-winning Paint Shop website using **Vue 3**,
**Vite**, and **Tailwind CSS**.

This project is **Frontend Only**.

### Do NOT include

-   Backend
-   APIs
-   Authentication
-   Database
-   Server-side rendering

Use **static mock JSON data**. Structure the code so a backend can be
connected later.

------------------------------------------------------------------------

# Tech Stack

-   Vue 3 (Composition API)
-   Vite
-   Tailwind CSS
-   Vue Router
-   Pinia
-   Vue I18n
-   Lucide Icons
-   GSAP
-   Lenis Smooth Scroll

------------------------------------------------------------------------

# Design System (Required)

Do **not** hardcode colors.

Create a centralized design system using CSS variables and Tailwind
theme tokens.

``` css
:root{
--color-primary:#2563EB;
--color-primary-light:#3B82F6;
--color-primary-dark:#1D4ED8;
--color-secondary:#F97316;
--color-secondary-light:#FB923C;
--color-secondary-dark:#EA580C;
--color-accent:#14B8A6;
--color-success:#22C55E;
--color-warning:#F59E0B;
--color-danger:#EF4444;
--color-bg:#FFFFFF;
--color-surface:#F8FAFC;
--color-card:#FFFFFF;
--color-text:#0F172A;
--color-text-muted:#64748B;
--color-border:#E2E8F0;
}
.dark{
--color-bg:#0F172A;
--color-surface:#1E293B;
--color-card:#334155;
--color-text:#F8FAFC;
--color-text-muted:#CBD5E1;
--color-border:#475569;
}
```

Create Tailwind semantic utilities: `bg-primary`, `text-primary`,
`bg-secondary`, `bg-surface`, `bg-card`, `text-main`, `text-muted`, etc.

Changing variables should recolor the entire website.

Also centralize: - Typography - Spacing - Border radius - Shadows -
Gradients - Animation durations - Breakpoints

------------------------------------------------------------------------

# Global Features

-   Fully responsive
-   Light/Dark mode (localStorage)
-   English (LTR)
-   Arabic (RTL)
-   Accessible
-   SEO-friendly HTML
-   Reusable components

------------------------------------------------------------------------

# Layout

Reusable layout containing: - Sticky glassmorphism navbar - Main
content - Footer - Scroll to top - Floating WhatsApp - Global loader -
Smooth page transitions

------------------------------------------------------------------------

# Navigation

Navigation must feel premium.

-   Vue Router
-   Animated route transitions
-   Fade + slide
-   No white flash
-   Scroll-to-top on route change
-   Active link animation
-   Animated underline
-   Fullscreen mobile menu
-   Loading bar
-   Skeleton loading
-   Keyboard accessible

------------------------------------------------------------------------

# Pages

## Home (Highest Priority)

Create an unforgettable homepage.

Hero: - 100vh - Animated paint waves - Liquid paint effect - Animated
gradients - Floating paint drops - Glassmorphism - Mouse glow - Scroll
indicator - Strong headline - Subtitle - Explore Products button -
Contact Us button

Sections: 1. Why Choose Us 2. Featured Products 3. Color Inspiration
Gallery 4. Our Services 5. Interactive Color Palette 6. Animated
Counters 7. Before & After Slider 8. Testimonials 9. Brand Partners 10.
CTA 11. Premium Footer

## Products

-   Hero
-   Search
-   Filters
-   Product grid
-   Pagination

## Product Details

-   Gallery
-   Sticky info
-   Specifications
-   Features
-   Related products
-   Download PDF Catalog button
-   Request Quote
-   Contact

## Services

-   Hero
-   Service cards
-   Process timeline
-   FAQ

## About

-   Story
-   Mission
-   Vision
-   Values
-   Team
-   Timeline
-   Certificates

## Contact

-   Contact form
-   Company info
-   Hours
-   Map placeholder
-   FAQ

------------------------------------------------------------------------

# Components

Layout, Navbar, Footer, Hero, ProductCard, ServiceCard, Gallery,
Counter, Testimonials, FAQ, ContactForm, ThemeSwitcher,
LanguageSwitcher, Breadcrumb, Pagination, Loader, ScrollToTop,
FloatingWhatsApp.

------------------------------------------------------------------------

# Animations

Use GSAP and modern animations: - Fade - Slide - Scale - Blur reveal -
Stagger - Floating - Parallax - Card tilt - Hover glow - Ripple
buttons - Animated counters - Skeleton loading - Smooth page transitions

Target 60 FPS.

------------------------------------------------------------------------

# Final Goal

Deliver a premium, luxurious frontend experience with beautiful
navigation, stunning homepage, reusable architecture, centralized design
tokens, and production-ready code that is easy to connect to a backend
in the future.
