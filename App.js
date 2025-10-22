import React, { useState, useEffect, useRef } from "react";
import "./App.css";

const App = () => {
  // State for menu overlay
  const [menuOpen, setMenuOpen] = useState(false);

  // State for testimonial slider
  const [currentSlide, setCurrentSlide] = useState(0);

  // State for lightbox
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [lightboxImage, setLightboxImage] = useState("");

  // State for stats animation
  const [statsAnimated, setStatsAnimated] = useState(false);

  // State for subscribe email
  const [subscribeEmail, setSubscribeEmail] = useState("");

  // Refs for DOM elements
  const statsRef = useRef(null);
  const heroContentRef = useRef(null);

  // Toggle menu
  const toggleMenu = () => {
    setMenuOpen(!menuOpen);
  };

  // Handle menu link click
  const handleMenuLinkClick = (e, targetId) => {
    e.preventDefault();
    setMenuOpen(false);
    const targetSection = document.getElementById(targetId);
    if (targetSection) {
      targetSection.scrollIntoView({ behavior: "smooth" });
    }
  };

  // Handle side nav click
  const handleSideNavClick = (section) => {
    const targetSection = document.querySelector(`.${section.toLowerCase()}`);
    if (targetSection) {
      targetSection.scrollIntoView({ behavior: "smooth" });
    }
  };

  // Handle scroll down
  const handleScrollDown = () => {
    document.querySelector(".about").scrollIntoView({ behavior: "smooth" });
  };

  // Handle social link click
  const handleSocialLinkClick = (platform) => {
    console.log(`Opening ${platform}`);
    // In a real implementation, you would open the actual social media page
  };

  // Handle gallery image click
  const handleGalleryImageClick = (imageSrc) => {
    setLightboxImage(imageSrc);
    setLightboxOpen(true);
  };

  // Close lightbox
  const closeLightbox = () => {
    setLightboxOpen(false);
  };

  // Testimonial slider functions
  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % 3);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + 3) % 3);
  };

  const goToSlide = (index) => {
    setCurrentSlide(index);
  };

  // Handle subscribe
  const handleSubscribe = () => {
    if (subscribeEmail && subscribeEmail.includes("@")) {
      console.log({ subscribeEmail });

      // Show success message
      const successMessage = document.createElement("div");
      successMessage.style.position = "fixed";
      successMessage.style.top = "50%";
      successMessage.style.left = "50%";
      successMessage.style.transform = "translate(-50%, -50%)";
      successMessage.style.backgroundColor = "rgba(255, 0, 127, 0.9)";
      successMessage.style.color = "#fff";
      successMessage.style.padding = "20px 40px";
      successMessage.style.borderRadius = "5px";
      successMessage.style.fontWeight = "bold";
      successMessage.style.zIndex = "10000";
      successMessage.textContent = "Successfully subscribed to our newsletter!";

      document.body.appendChild(successMessage);

      // Reset form
      setSubscribeEmail("");

      // Remove success message after 3 seconds
      setTimeout(() => {
        successMessage.remove();
      }, 3000);
    }
  };

  // Stats counter animation
  const animateCounter = (element, target) => {
    let current = 0;
    const increment = target / 100;
    const timer = setInterval(() => {
      current += increment;
      if (current >= target) {
        element.textContent = target;
        clearInterval(timer);
      } else {
        element.textContent = Math.floor(current);
      }
    }, 20);
  };

  // Page load animation
  useEffect(() => {
    if (heroContentRef.current) {
      heroContentRef.current.style.opacity = "0";
      heroContentRef.current.style.transform = "translateY(20px)";

      setTimeout(() => {
        heroContentRef.current.style.transition = "all 1s ease";
        heroContentRef.current.style.opacity = "1";
        heroContentRef.current.style.transform = "translateY(0)";
      }, 300);
    }
  }, []);

  // Intersection Observer for stats animation
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !statsAnimated) {
            setStatsAnimated(true);
            const statBoxes = document.querySelectorAll(".stat-box h2");
            statBoxes.forEach((box) => {
              const target = parseInt(box.getAttribute("data-target"));
              animateCounter(box, target);
            });
          }
        });
      },
      { threshold: 0.5 }
    );

    if (statsRef.current) {
      observer.observe(statsRef.current);
    }

    return () => {
      if (statsRef.current) {
        observer.unobserve(statsRef.current);
      }
    };
  }, [statsAnimated]);

  // Auto slide for testimonials
  useEffect(() => {
    const interval = setInterval(() => {
      nextSlide();
    }, 6000);

    return () => clearInterval(interval);
  }, [currentSlide]);

  return (
    <div className="App">
      {/* HERO SECTION */}
      <section className="hero" id="home">
        {/* HEADER */}
        <header>
          <div className="logo">
            <span>transcend</span>
          </div>
          <div className="menu" onClick={toggleMenu}>
            <span>MENU</span>
            <div className="menu-icon">
              <div></div>
              <div></div>
              <div></div>
            </div>
          </div>
        </header>

        <div className="rings">
          <span></span>
          <span></span>
        </div>

        {/* Light Trails */}
        <div className="light-trail"></div>
        <div className="light-trail"></div>
        <div className="light-trail"></div>
        <div className="light-trail"></div>

        <div className="hero-content" ref={heroContentRef}>
          <h1>
            Hello folks, we are <br />
            <span>Transcend Studio.</span>
          </h1>
          <p>
            We create stunning digital experiences
            <br />
            that will help your business stand out.
          </p>
        </div>

        {/* SIDE NAVIGATION */}
        <div className="side-nav">
          <ul>
            <li onClick={() => handleSideNavClick("about")}>
              <span>•</span> ABOUT
              <br />
              <small>who we are</small>
            </li>
            <li onClick={() => handleSideNavClick("services")}>
              <span>•</span> SERVICES
              <br />
              <small>what we do</small>
            </li>
            <li onClick={() => handleSideNavClick("contact-section")}>
              <span>•</span> CONTACT
              <br />
              <small>get in touch</small>
            </li>
          </ul>
        </div>

        {/* FOOTER */}
        <div className="footer">
          <div className="socials">
            <strong>Follow Us</strong>
            <a
              href="#"
              onClick={(e) => {
                e.preventDefault();
                handleSocialLinkClick("Facebook");
              }}
            >
              Facebook
            </a>
            <a
              href="#"
              onClick={(e) => {
                e.preventDefault();
                handleSocialLinkClick("Twitter");
              }}
            >
              Twitter
            </a>
            <a
              href="#"
              onClick={(e) => {
                e.preventDefault();
                handleSocialLinkClick("LinkedIn");
              }}
            >
              LinkedIn
            </a>
          </div>
          <div className="scroll-down" onClick={handleScrollDown}>
            <p>Scroll Down</p>
            <div className="arrow">↓</div>
          </div>
        </div>
      </section>

      {/* MENU BUTTON */}
      <div className="menu-btn" onClick={toggleMenu}>
        <div></div>
        <div></div>
        <div></div>
      </div>

      {/* Full Screen Menu Overlay */}
      <div className={`menu-overlay ${menuOpen ? "active" : ""}`}>
        <div className="menu-close" onClick={toggleMenu}>
          <span></span>
        </div>
        <nav className="menu-nav">
          <ul>
            <li>
              <a href="#home" onClick={(e) => handleMenuLinkClick(e, "home")}>
                Home
              </a>
            </li>
            <li>
              <a href="#about" onClick={(e) => handleMenuLinkClick(e, "about")}>
                About
              </a>
            </li>
            <li>
              <a
                href="#services"
                onClick={(e) => handleMenuLinkClick(e, "services")}
              >
                Services
              </a>
            </li>
            <li>
              <a
                href="#portfolio"
                onClick={(e) => handleMenuLinkClick(e, "portfolio")}
              >
                Portfolio
              </a>
            </li>
            <li>
              <a
                href="#testimonials"
                onClick={(e) => handleMenuLinkClick(e, "testimonials")}
              >
                Testimonials
              </a>
            </li>
            <li>
              <a
                href="#contact"
                onClick={(e) => handleMenuLinkClick(e, "contact")}
              >
                Contact
              </a>
            </li>
          </ul>
        </nav>
        <div className="menu-social">
          <a
            href="#"
            onClick={(e) => {
              e.preventDefault();
              handleSocialLinkClick("Facebook");
            }}
          >
            <i className="fab fa-facebook-f"></i>
          </a>
          <a
            href="#"
            onClick={(e) => {
              e.preventDefault();
              handleSocialLinkClick("Twitter");
            }}
          >
            <i className="fab fa-twitter"></i>
          </a>
          <a
            href="#"
            onClick={(e) => {
              e.preventDefault();
              handleSocialLinkClick("Instagram");
            }}
          >
            <i className="fab fa-instagram"></i>
          </a>
          <a
            href="#"
            onClick={(e) => {
              e.preventDefault();
              handleSocialLinkClick("LinkedIn");
            }}
          >
            <i className="fab fa-linkedin-in"></i>
          </a>
          <a
            href="#"
            onClick={(e) => {
              e.preventDefault();
              handleSocialLinkClick("Dribbble");
            }}
          >
            <i className="fab fa-dribbble"></i>
          </a>
        </div>
      </div>

      {/* WHO WE ARE SECTION */}
      <section className="about" id="about">
        <div className="container">
          <p className="section-subtitle">/ WHO WE ARE</p>
          <h2 className="ss-head">
            We are a group of design driven <br />
            individuals passionate about creating <br />
            beautiful UI designs.
          </h2>
          <p className="description">
            Curabitur arcu erat, accumsan id imperdiet et, porttitor at sem.
            Donec rutrum congue leo eget malesuada. Lorem ipsum dolor sit amet,
            consectetur adipiscing elit, sed do eiusmod tempor incididunt ut
            labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud
            exercitation ullamco laboris nisi ut aliquip ex ea commodo
            consequat. Duis aute irure dolor in reprehenderit in voluptate velit
            esse.
          </p>

          <div className="steps">
            <div className="step">
              <div className="circle">1</div>
              <div className="text">
                <h3>Define</h3>
                <p>
                  Quos dolores saepe mollitia deserunt accusamus autem
                  reprehenderit. Voluptas facere animi explicabo non quis magni
                  recusandae. Numquam debitis pariatur omnis facere unde.
                </p>
              </div>
            </div>

            <div className="step">
              <div className="circle">2</div>
              <div className="text">
                <h3>Design</h3>
                <p>
                  Quos dolores saepe mollitia deserunt accusamus autem
                  reprehenderit. Voluptas facere animi explicabo non quis magni
                  recusandae. Numquam debitis pariatur omnis facere unde.
                </p>
              </div>
            </div>

            <div className="step">
              <div className="circle">3</div>
              <div className="text">
                <h3>Build</h3>
                <p>
                  Quos dolores saepe mollitia deserunt accusamus autem
                  reprehenderit. Voluptas facere animi explicabo non quis magni
                  recusandae. Numquam debitis pariatur omnis facere unde.
                </p>
              </div>
            </div>

            <div className="step">
              <div className="circle">4</div>
              <div className="text">
                <h3>Launch</h3>
                <p>
                  Quos dolores saepe mollitia deserunt accusamus autem
                  reprehenderit. Voluptas facere animi explicabo non quis magni
                  recusandae. Numquam debitis pariatur omnis facere unde.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* WHAT WE DO SECTION */}
      <section className="services" id="services">
        <div className="container">
          <p className="section-subtitle">/ WHAT WE DO</p>
          <h2>
            We have everything you need to launch <br />
            and grow a successful digital business.
          </h2>
          <p className="description">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
            eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim
            ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut
            aliquip ex ea commodo consequat. Duis aute irure dolor in
            reprehenderit in voluptate velit esse.
          </p>

          <div className="service-grid">
            <div className="service">
              <div className="icon">💡</div>
              <h3>Brand Identity</h3>
              <p>
                Nemo cupiditate ab quibusdam quaerat impedit magni. Earum
                suscipit ipsum laudantium.
              </p>
            </div>
            <div className="service">
              <div className="icon">🎨</div>
              <h3>Illustration</h3>
              <p>
                Nemo cupiditate ab quibusdam quaerat impedit magni. Earum
                suscipit ipsum laudantium.
              </p>
            </div>
            <div className="service">
              <div className="icon">🌐</div>
              <h3>Web Design</h3>
              <p>
                Nemo cupiditate ab quibusdam quaerat impedit magni. Earum
                suscipit ipsum laudantium.
              </p>
            </div>
            <div className="service">
              <div className="icon">📦</div>
              <h3>Product Strategy</h3>
              <p>
                Nemo cupiditate ab quibusdam quaerat impedit magni. Earum
                suscipit ipsum laudantium.
              </p>
            </div>
            <div className="service">
              <div className="icon">🧩</div>
              <h3>UI/UX Design</h3>
              <p>
                Nemo cupiditate ab quibusdam quaerat impedit magni. Earum
                suscipit ipsum laudantium.
              </p>
            </div>
            <div className="service">
              <div className="icon">📱</div>
              <h3>Mobile Development</h3>
              <p>
                Nemo cupiditate ab quibusdam quaerat impedit magni. Earum
                suscipit ipsum laudantium.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* FEATURED WORKS SECTION */}
      <section className="featured-section" id="portfolio">
        <div className="container">
          <p className="featured-subtitle">/ FEATURED WORKS</p>
          <h1 className="featured-title">
            These are some of our recent design <br />
            projects and we are so excited to show <br />
            them to you.
          </h1>

          <div className="gallery-grid">
            <div className="gallery-item">
              <img
                src="https://preview.colorlib.com/theme/transcend/images/portfolio/gallery/g-lamp.jpg"
                alt="Lamp"
                onClick={() =>
                  handleGalleryImageClick(
                    "https://preview.colorlib.com/theme/transcend/images/portfolio/gallery/g-lamp.jpg"
                  )
                }
              />
              <div className="gallery-info">
                <h3>Lamp</h3>
                <p>Product Design</p>
              </div>
            </div>

            <div className="gallery-item">
              <img
                src="https://preview.colorlib.com/theme/transcend/images/portfolio/gallery/g-salad.jpg"
                alt="Salad"
                onClick={() =>
                  handleGalleryImageClick(
                    "https://preview.colorlib.com/theme/transcend/images/portfolio/gallery/g-salad.jpg"
                  )
                }
              />
              <div className="gallery-info">
                <h3>Salad</h3>
                <p>Branding</p>
              </div>
            </div>

            <div className="gallery-item">
              <img
                src="https://preview.colorlib.com/theme/transcend/images/portfolio/woodcraft@2x.jpg"
                alt="Chair"
                onClick={() =>
                  handleGalleryImageClick(
                    "https://preview.colorlib.com/theme/transcend/images/portfolio/woodcraft@2x.jpg"
                  )
                }
              />
              <div className="gallery-info">
                <h3>Chair</h3>
                <p>Interior Design</p>
              </div>
            </div>

            <div className="gallery-item">
              <img
                src="https://preview.colorlib.com/theme/transcend/images/portfolio/liberty@2x.jpg"
                alt="Statue"
                onClick={() =>
                  handleGalleryImageClick(
                    "https://preview.colorlib.com/theme/transcend/images/portfolio/liberty@2x.jpg"
                  )
                }
              />
              <div className="gallery-info">
                <h3>Statue</h3>
                <p>Art Direction</p>
              </div>
            </div>

            <div className="gallery-item">
              <img
                src="https://preview.colorlib.com/theme/transcend/images/portfolio/fuji@2x.jpg"
                alt="Camera"
                onClick={() =>
                  handleGalleryImageClick(
                    "https://preview.colorlib.com/theme/transcend/images/portfolio/fuji@2x.jpg"
                  )
                }
              />
              <div className="gallery-info">
                <h3>Camera</h3>
                <p>Photography</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* TESTIMONIALS SECTION */}
      <section className="testimonial-section" id="testimonials">
        <div className="container">
          <p className="testimonial-subtitle">/ TESTIMONIALS</p>
          <h1 className="testimonial-title">What Our Clients Say About Us</h1>

          <div className="testimonial-container">
            <div className="testimonial-slider">
              <div
                className={`testimonial-slide ${
                  currentSlide === 0 ? "active" : ""
                }`}
              >
                <div className="testimonial-card">
                  <p className="testimonial-quote">
                    Working with Transcend Studio was an absolute game-changer
                    for our brand. Their attention to detail and creative vision
                    transformed our digital presence completely.
                  </p>
                  <div className="testimonial-author">
                    <img
                      src="https://randomuser.me/api/portraits/men/32.jpg"
                      alt="Sundar Pichai"
                      className="testimonial-avatar"
                    />
                    <div className="testimonial-info">
                      <h4>Sundar Pichai</h4>
                      <span>CEO, Google</span>
                      <div className="testimonial-rating">
                        <i className="fas fa-star"></i>
                        <i className="fas fa-star"></i>
                        <i className="fas fa-star"></i>
                        <i className="fas fa-star"></i>
                        <i className="fas fa-star"></i>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="testimonial-card">
                  <p className="testimonial-quote">
                    The team at Transcend Studio delivered beyond our
                    expectations. Their innovative approach and technical
                    expertise helped us achieve our goals ahead of schedule.
                  </p>
                  <div className="testimonial-author">
                    <img
                      src="https://randomuser.me/api/portraits/men/75.jpg"
                      alt="Satya Nadella"
                      className="testimonial-avatar"
                    />
                    <div className="testimonial-info">
                      <h4>Satya Nadella</h4>
                      <span>CEO, Microsoft</span>
                      <div className="testimonial-rating">
                        <i className="fas fa-star"></i>
                        <i className="fas fa-star"></i>
                        <i className="fas fa-star"></i>
                        <i className="fas fa-star"></i>
                        <i className="fas fa-star"></i>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div
                className={`testimonial-slide ${
                  currentSlide === 1 ? "active" : ""
                }`}
              >
                <div className="testimonial-card">
                  <p className="testimonial-quote">
                    Transcend Studio's design philosophy perfectly aligned with
                    our vision. They created a stunning user experience that our
                    customers love.
                  </p>
                  <div className="testimonial-author">
                    <img
                      src="https://randomuser.me/api/portraits/women/60.jpg"
                      alt="Susan Kare"
                      className="testimonial-avatar"
                    />
                    <div className="testimonial-info">
                      <h4>Susan Kare</h4>
                      <span>Designer, Apple</span>
                      <div className="testimonial-rating">
                        <i className="fas fa-star"></i>
                        <i className="fas fa-star"></i>
                        <i className="fas fa-star"></i>
                        <i className="fas fa-star"></i>
                        <i className="fas fa-star"></i>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="testimonial-card">
                  <p className="testimonial-quote">
                    Exceptional creativity meets technical excellence. Transcend
                    Studio helped us launch our product with a design that
                    stands out in the market.
                  </p>
                  <div className="testimonial-author">
                    <img
                      src="https://randomuser.me/api/portraits/men/47.jpg"
                      alt="Elon Musk"
                      className="testimonial-avatar"
                    />
                    <div className="testimonial-info">
                      <h4>Elon Musk</h4>
                      <span>CEO, Tesla</span>
                      <div className="testimonial-rating">
                        <i className="fas fa-star"></i>
                        <i className="fas fa-star"></i>
                        <i className="fas fa-star"></i>
                        <i className="fas fa-star"></i>
                        <i className="fas fa-star"></i>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div
                className={`testimonial-slide ${
                  currentSlide === 2 ? "active" : ""
                }`}
              >
                <div className="testimonial-card">
                  <p className="testimonial-quote">
                    The professionalism and creativity of Transcend Studio is
                    unmatched. They turned our complex requirements into elegant
                    solutions.
                  </p>
                  <div className="testimonial-author">
                    <img
                      src="https://randomuser.me/api/portraits/women/45.jpg"
                      alt="Jane Smith"
                      className="testimonial-avatar"
                    />
                    <div className="testimonial-info">
                      <h4>Jane Smith</h4>
                      <span>CTO, TechCorp</span>
                      <div className="testimonial-rating">
                        <i className="fas fa-star"></i>
                        <i className="fas fa-star"></i>
                        <i className="fas fa-star"></i>
                        <i className="fas fa-star"></i>
                        <i className="fas fa-star-half-alt"></i>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="testimonial-card">
                  <p className="testimonial-quote">
                    Transcend Studio delivered a website that not only looks
                    beautiful but also performs exceptionally well. Highly
                    recommended!
                  </p>
                  <div className="testimonial-author">
                    <img
                      src="https://randomuser.me/api/portraits/men/55.jpg"
                      alt="John Doe"
                      className="testimonial-avatar"
                    />
                    <div className="testimonial-info">
                      <h4>John Doe</h4>
                      <span>Founder, StartupX</span>
                      <div className="testimonial-rating">
                        <i className="fas fa-star"></i>
                        <i className="fas fa-star"></i>
                        <i className="fas fa-star"></i>
                        <i className="fas fa-star"></i>
                        <i className="fas fa-star"></i>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="testimonial-nav">
              <button onClick={prevSlide}>
                <i className="fas fa-chevron-left"></i>
              </button>
              <button onClick={nextSlide}>
                <i className="fas fa-chevron-right"></i>
              </button>
            </div>

            <div className="dots">
              <span
                className={`dot ${currentSlide === 0 ? "active" : ""}`}
                onClick={() => goToSlide(0)}
              ></span>
              <span
                className={`dot ${currentSlide === 1 ? "active" : ""}`}
                onClick={() => goToSlide(1)}
              ></span>
              <span
                className={`dot ${currentSlide === 2 ? "active" : ""}`}
                onClick={() => goToSlide(2)}
              ></span>
            </div>
          </div>
        </div>
      </section>

      {/* STATS SECTION */}
      <section className="stats-section" id="stats" ref={statsRef}>
        <div className="stat-box">
          <h2 data-target="129">0</h2>
          <p>Awards Received</p>
        </div>
        <div className="stat-box">
          <h2 data-target="1507">0</h2>
          <p>Cups of Coffee</p>
        </div>
        <div className="stat-box">
          <h2 data-target="108">0</h2>
          <p>Projects Completed</p>
        </div>
        <div className="stat-box">
          <h2 data-target="103">0</h2>
          <p>Happy Clients</p>
        </div>
      </section>

      {/* CONTACT SECTION */}
      <section className="contact-section" id="contact">
        <div className="container">
          <h4>/ Contact Us</h4>
          <h1>
            Get in touch and let's make something great together. <br />
            Let's turn your idea into an even greater product.
          </h1>
        </div>
      </section>

      {/* FOOTER */}
      <footer>
        <div className="footer-top">
          <h2>hello@transcend-studio.com</h2>
          <p>+1 (917) 123 456 / +1 (917) 333 987</p>
        </div>

        <div className="footer-content">
          {/* Address */}
          <div className="footer-box">
            <h4>/ Where to Find Us</h4>
            <p>
              1600 Amphitheatre Parkway <br />
              Mountain View, CA <br />
              94043 US
            </p>
          </div>

          {/* Social + Subscribe */}
          <div className="footer-box">
            <h4>/ Follow Us</h4>
            <div className="social-icons">
              <a
                href="#"
                onClick={(e) => {
                  e.preventDefault();
                  handleSocialLinkClick("Facebook");
                }}
              >
                <i className="fab fa-facebook-f"></i>
              </a>
              <a
                href="#"
                onClick={(e) => {
                  e.preventDefault();
                  handleSocialLinkClick("Twitter");
                }}
              >
                <i className="fab fa-twitter"></i>
              </a>
              <a
                href="#"
                onClick={(e) => {
                  e.preventDefault();
                  handleSocialLinkClick("Instagram");
                }}
              >
                <i className="fab fa-instagram"></i>
              </a>
              <a
                href="#"
                onClick={(e) => {
                  e.preventDefault();
                  handleSocialLinkClick("Behance");
                }}
              >
                <i className="fab fa-behance"></i>
              </a>
              <a
                href="#"
                onClick={(e) => {
                  e.preventDefault();
                  handleSocialLinkClick("Dribbble");
                }}
              >
                <i className="fab fa-dribbble"></i>
              </a>
            </div>
            <div className="subscribe">
              <input
                type="email"
                placeholder="Email Address"
                value={subscribeEmail}
                onChange={(e) => setSubscribeEmail(e.target.value)}
              />
              <button onClick={handleSubscribe}>Subscribe</button>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <p>
            Copyright ©2025 All rights reserved | This template is made with ❤️
            by
            <a href="#">Colorlib</a>
          </p>
        </div>
      </footer>

      {/* Lightbox */}
      <div
        id="lightbox"
        className={lightboxOpen ? "active" : ""}
        onClick={closeLightbox}
      >
        <span className="close" onClick={closeLightbox}>
          &times;
        </span>
        <img className="lightbox-content" src={lightboxImage} alt="Gallery" />
      </div>
    </div>
  );
};

export default App;
