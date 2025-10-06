import React, { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import "./HomePage.css";

// --- Sub-Components ---

const Icon = ({ className }) => <span className={className}></span>;

const TopBanner = () => (
  <div className="top-banner">
    <div className="container">
      <div className="alert-inner">
        <span className="badge bg-white">New</span>
        <span>Get a Guaranteed Developer within 24 working hours</span>
        <a href="https://talrn.com/hire" target="_blank" rel="noopener noreferrer" className="alert-link">Hire candidates</a>
      </div>
      <button type="button" className="btn-close" aria-label="Close"></button>
    </div>
  </div>
);

const Navbar = React.forwardRef((props, ref) => (
  <nav className="navbar" ref={ref}>
    <div className="container nav-container">
      <div className="navbar-brand">
        <Link to="/">
          <img src="https://talrn.com/assets/img/newlogo.png" alt="Talrn Logo" />
        </Link>
      </div>
      <div className="navbar-collapse">
        <ul className="navbar-nav">
          <li className="nav-item"><a className="nav-link" href="/#">Why</a></li>
          <li className="nav-item"><a className="nav-link" href="/#">Industries</a></li>
          <li className="nav-item"><a className="nav-link" href="/#">Find iOS Dev</a></li>
          <li className="nav-item"><a className="nav-link" href="/join">Apply as Vendor</a></li>
          <li className="nav-item hire-btn">
            <a href="https://talrn.com/hire" className="btn btn-sm btn-primary rounded-pill">Hire iOS Dev</a>
          </li>
          <li className="nav-item"><Link className="nav-link" to="/login">Login</Link></li>
        </ul>
      </div>
      <div className="navbar-other">
        <button className="hamburger">
          <span></span>
        </button>
      </div>
    </div>
  </nav>
));

const HeroSection = () => {
    const developers = [
        { name: 'Kumar J', title: 'Senior iOS Developer', company: 'McDonald’s', img: 'https://talrn.com/uploads/New_photo.png' },
        { name: 'Thummar B', title: 'iOS Development', company: 'Capgemini', img: 'https://talrn.com/uploads/Photograph-removebg-preview-2.png' },
        { name: 'Garg R', title: 'Senior iOS Developer', company: 'PayTM', img: 'https://talrn.com/uploads/Garg_TALF3302_Talrn.webp' },
        { name: 'Pradhan R', title: 'Lead iOS Developer', company: 'Standard Chartered', img: 'https://talrn.com/uploads/Pradhan_TALF2186_Talrn.webp' },
        { name: 'Diouf O', title: 'Senior iOS Developer', company: 'Apple', img: 'https://talrn.com/uploads/Diouf_TALF3527_Talrn.webp' },
        { name: 'Fawaz A', title: 'Senior Software Engineer', company: 'Share', img: 'https://talrn.com/uploads/Fawaz_TALF3835_Talrn.webp' },
    ];
    
    // Duplicate for seamless loop
    const animatedDevelopers = [...developers, ...developers];

    return(
      <section className="hero-section-wrapper">
        <div className="container">
          <div className="row hero-main-row">
            <div className="col-lg-6 text-container">
              <h1 className="hero-title">Find & Hire iOS Developers with Ease</h1>
              <p className="hero-subtitle">Bring the right talent to your team effortlessly with Talrn</p>
              <p>Hire pre-vetted remote iOS developers with strong technical & communication skills within 48 hours.</p>
              <div className="mail-block">
                <input className="form-control" placeholder="Your work email" />
                <button className="btn btn-primary book-btn">Hire iOS Dev</button>
              </div>
              <div className="vendor-container">
                <span>Looking for remote iOS dev jobs </span>
                <a href="/#" className="hover-underline"><b>Apply here</b></a>
              </div>
            </div>
            <div className="col-lg-6 card-container-col">
              <div className="card-block">
                {animatedDevelopers.map((dev, index) => (
                  <div className="item" key={index}>
                    <div className="developer-card">
                      <img src={dev.img} alt={dev.name} className="developer-image" />
                      <div className="developer-info">
                        <div className="dev-name">{dev.name}</div>
                        <div className="dev-title">{dev.title}</div>
                        <div className="dev-company">Worked on <b>{dev.company}</b></div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
          <div className="row">
              <div className="col-lg-12 text-center hero-explore-text">
                <p>
                    <span>Explore </span><span style={{fontWeight: 600}}>411+</span><span> iOS developers from </span><span style={{fontWeight: 600}}>71+</span><span> countries, delivering </span><span style={{fontWeight: 600}}>2518+</span><span> projects.</span>
                </p>
                <p>
                    <span>Discover </span><b>102+</b><span> industry expert in </span><b>Ecommerce, Health and Fitness</b><span> & more with, </span><b>326+</b><span> technology specialists in </span><b>Swift, ObjectiveC</b><span> & more</span>
                </p>
              </div>
          </div>
        </div>
      </section>
    );
};

const AugmentTeamSection = () => (
    <section>
        <div className="container">
            <div className="augment-container">
                <div className="row augment-wrapper">
                    <div className="col-lg-8">
                        <h2 className="augment-title">Augment your team with<br />highly-skilled iOS Developers</h2>
                    </div>
                    <div className="col-lg-4 augment-btn-container">
                        <a href="/#" className="btn btn-white">View Profiles</a>
                    </div>
                </div>
            </div>
        </div>
    </section>
);

const ScaleTeamSection = () => {
  const [selectedIndustry, setSelectedIndustry] = React.useState(null);
  const industries = ['Healthcare', 'Automotive', 'Banking', 'Capital Markets', 'Travel', 'Ecommerce'];
  
  // Mock data - in a real app, this would come from an API
  const developersByIndustry = {
    Healthcare: [
      { id: 'TALFR08', name: 'Mohd Belal Naim', title: 'Software Engineer, 7 years', skills: ['React', 'Java', 'HTML'], img: 'https://talrn.com/assets/img/noimage.jpg', industries: 'Healthcare, Fintech' },
      { id: 'TALF123', name: 'Jane Doe', title: 'iOS Developer, 5 years', skills: ['Swift', 'Objective-C', 'CoreData'], img: 'https://talrn.com/assets/img/noimage.jpg', industries: 'Healthcare' },
      { id: 'TALF456', name: 'John Smith', title: 'Senior Swift Developer, 8 years', skills: ['SwiftUI', 'Combine', 'UIKit'], img: 'https://talrn.com/assets/img/noimage.jpg', industries: 'Healthcare, Wellness' },
    ]
  };

  const handleIndustryClick = (industry) => {
    setSelectedIndustry(industry);
  };

  const handleReset = () => {
    setSelectedIndustry(null);
  };
    
  return(
    <section className="scale-team-container">
        <div className="container">
            {!selectedIndustry ? (
                 <div id="industry_options">
                    <div className="row">
                        <div className="col-lg-6 scale-text-col">
                            <h2 className="scale-title">Scale your team with Talrn's immediately available resources</h2>
                            <p className="scale-subtitle">Find pre-vetted iOS developers that have previously worked in the same industry instantly.</p>
                            <p className="scale-prompt">What is your industry?</p>
                            <div className="pills-container">
                                {industries.map(industry => (
                                    <div key={industry} className="industry-pills" onClick={() => handleIndustryClick(industry)}>{industry}</div>
                                ))}
                            </div>
                        </div>
                        <div className="col-lg-6 text-center">
                            <img src="https://talrn.com/assets/img/team.webp" className="person-image" alt="Team illustration"/>
                        </div>
                    </div>
                </div>
            ) : (
                <div id="industry_profile">
                    <div className="row">
                        <div className="col-lg-9 industry-header">
                            You selected <b>{selectedIndustry}</b>, here are recently updated developers that have built products in {selectedIndustry} industry.
                        </div>
                        <div className="col-lg-3">
                            <div id="reset-button" onClick={handleReset}>Reset</div>
                        </div>
                    </div>
                    <div className="profile-card-container">
                        {(developersByIndustry[selectedIndustry] || []).map(dev => (
                             <div className="col-lg-4 col-md-6 profile-card-wrapper" key={dev.id}>
                                <div className="profile-card-inner">
                                    <a href="/#" className="profile-card-link">
                                        <div className="row">
                                            <div className="col-4">
                                                <img src={dev.img} alt={dev.name} className="profile-img" />
                                            </div>
                                            <div className="col-8">
                                                <div className="profile-details">
                                                    <span className="profile-name">{dev.name}</span>
                                                    <img className="verification-img" src="https://talrn.com/assets/img/verified-icon.png" alt="Verified" />
                                                    <span className="profile-unique-id">{dev.id}</span>
                                                    <span className="profile-title">{dev.title}</span>
                                                    <div className="profile-skills">
                                                        {dev.skills.map(skill => <div className="card-pills" key={skill}>{skill}</div>)}
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                        <div className="card-description">Lorem, ipsum dolor sit amet consectetur adipisicing elit. Eligendi amet velit provident neque? Laudan</div>
                                        <div className="card-industries"><b>Industries:</b> <u>{dev.industries}</u></div>
                                        <div className="row profile-actions">
                                            <div className="col-6 actions text-center"><a href="/#"><span className="uil uil-chat-info"></span> Hire {dev.name.split(' ')[0]}</a></div>
                                            <div className="col-6 actions text-center"><a href="/#"><span className="uil uil-download-alt"></span> Download PDF</a></div>
                                        </div>
                                    </a>
                                </div>
                            </div>
                        ))}
                        <div className="col-lg-4 col-md-6 profile-card-wrapper">
                            <div className="see-all-profiles-card">
                                <p>There are more developers in {selectedIndustry} sector on Talrn</p>
                                <a href="/#" className="btn btn-white">See all profiles</a>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    </section>
  );
};

const MarqueeSection = () => (
    <section className="marquee-section">
        <div className="container">
            <div className="text-center">
                <h2 className="marquee-main-title">We’ve helped <span className="text-primary">250+</span> clients outsource their software development</h2>
                <p>And just to name a few...</p>
            </div>
        </div>
        <div className="marquee-wrapper">
             {/* Marquee has two identical lists for a seamless loop */}
            <div className="marquee"><ul className="marquee-content">
                <li><div className="marquee-block"><div className="marquee-title">Buyhive</div><div className="marquee-content-inner"><span>12 month <br/> engagement</span><span><img src="https://talrn.com/assets/img/logos/15.png" alt="" className="logo-img"/></span></div></div></li>
                <li><div className="marquee-block"><div className="marquee-title">Mogul</div><div className="active-badge"><div className="active-dot"></div><div className="active-badge-text">Active</div></div><div className="marquee-content-inner"><span>12 month <br/> engagement</span><span><img src="https://talrn.com/assets/img/logos/6.png" alt="" className="logo-img"/></span></div></div></li>
                <li><div className="marquee-block"><div className="marquee-title">Bracketology</div><div className="marquee-content-inner"><span>12 month <br/> engagement</span><span><img src="https://talrn.com/assets/img/logos/1.png" alt="" className="logo-img"/></span></div></div></li>
                <li><div className="marquee-block"><div className="marquee-title">RXR</div><div className="marquee-content-inner"><span>12 month <br/> engagement</span><span><img src="https://talrn.com/assets/img/logos/22.png" alt="" className="logo-img"/></span></div></div></li>
                <li><div className="marquee-block"><div className="marquee-title">Remoteshare</div><div className="marquee-content-inner"><span>12 month <br/> engagement</span><span><img src="https://talrn.com/assets/img/logos/18.png" alt="" className="logo-img"/></span></div></div></li>
                <li><div className="marquee-block"><div className="marquee-title">1871</div><div className="active-badge"><div className="active-dot"></div><div className="active-badge-text">Active</div></div><div className="marquee-content-inner"><span>12 month <br/> engagement</span><span><img src="https://talrn.com/assets/img/logos/28.png" alt="" className="logo-img"/></span></div></div></li>
                <li><div className="marquee-block"><div className="marquee-title">UCFS</div><div className="marquee-content-inner"><span>12 month <br/> engagement</span><span><img src="https://talrn.com/assets/img/logos/27.png" alt="" className="logo-img"/></span></div></div></li>
            </ul><ul className="marquee-content">
                <li><div className="marquee-block"><div className="marquee-title">Buyhive</div><div className="marquee-content-inner"><span>12 month <br/> engagement</span><span><img src="https://talrn.com/assets/img/logos/15.png" alt="" className="logo-img"/></span></div></div></li>
                <li><div className="marquee-block"><div className="marquee-title">Mogul</div><div className="active-badge"><div className="active-dot"></div><div className="active-badge-text">Active</div></div><div className="marquee-content-inner"><span>12 month <br/> engagement</span><span><img src="https://talrn.com/assets/img/logos/6.png" alt="" className="logo-img"/></span></div></div></li>
                <li><div className="marquee-block"><div className="marquee-title">Bracketology</div><div className="marquee-content-inner"><span>12 month <br/> engagement</span><span><img src="https://talrn.com/assets/img/logos/1.png" alt="" className="logo-img"/></span></div></div></li>
                <li><div className="marquee-block"><div className="marquee-title">RXR</div><div className="marquee-content-inner"><span>12 month <br/> engagement</span><span><img src="https://talrn.com/assets/img/logos/22.png" alt="" className="logo-img"/></span></div></div></li>
                <li><div className="marquee-block"><div className="marquee-title">Remoteshare</div><div className="marquee-content-inner"><span>12 month <br/> engagement</span><span><img src="https://talrn.com/assets/img/logos/18.png" alt="" className="logo-img"/></span></div></div></li>
                <li><div className="marquee-block"><div className="marquee-title">1871</div><div className="active-badge"><div className="active-dot"></div><div className="active-badge-text">Active</div></div><div className="marquee-content-inner"><span>12 month <br/> engagement</span><span><img src="https://talrn.com/assets/img/logos/28.png" alt="" className="logo-img"/></span></div></div></li>
                <li><div className="marquee-block"><div className="marquee-title">UCFS</div><div className="marquee-content-inner"><span>12 month <br/> engagement</span><span><img src="https://talrn.com/assets/img/logos/27.png" alt="" className="logo-img"/></span></div></div></li>
            </ul></div>
            <div className="marquee marquee-reverse"><ul className="marquee-content">
                <li><div className="marquee-block"><div className="marquee-title">Farechild</div><div className="marquee-content-inner"><span>12 month <br/> engagement</span><span><img src="https://talrn.com/assets/img/logos/13.png" alt="" className="logo-img"/></span></div></div></li>
                <li><div className="marquee-block"><div className="marquee-title">Aurum</div><div className="marquee-content-inner"><span>12 month <br/> engagement</span><span><img src="https://talrn.com/assets/img/logos/21.png" alt="" className="logo-img"/></span></div></div></li>
                <li><div className="marquee-block"><div className="marquee-title">Big Shoulders Fund</div><div className="marquee-content-inner"><span>12 month <br/> engagement</span><span><img src="https://talrn.com/assets/img/logos/12.png" alt="" className="logo-img"/></span></div></div></li>
                <li><div className="marquee-block"><div className="marquee-title">Biograph</div><div className="marquee-content-inner"><span>12 month <br/> engagement</span><span><img src="https://talrn.com/assets/img/logos/23.png" alt="" className="logo-img"/></span></div></div></li>
                <li><div className="marquee-block"><div className="marquee-title">YOVI</div><div className="marquee-content-inner"><span>12 month <br/> engagement</span><span><img src="https://talrn.com/assets/img/logos/26.png" alt="" className="logo-img"/></span></div></div></li>
            </ul><ul className="marquee-content">
                <li><div className="marquee-block"><div className="marquee-title">Farechild</div><div className="marquee-content-inner"><span>12 month <br/> engagement</span><span><img src="https://talrn.com/assets/img/logos/13.png" alt="" className="logo-img"/></span></div></div></li>
                <li><div className="marquee-block"><div className="marquee-title">Aurum</div><div className="marquee-content-inner"><span>12 month <br/> engagement</span><span><img src="https://talrn.com/assets/img/logos/21.png" alt="" className="logo-img"/></span></div></div></li>
                <li><div className="marquee-block"><div className="marquee-title">Big Shoulders Fund</div><div className="marquee-content-inner"><span>12 month <br/> engagement</span><span><img src="https://talrn.com/assets/img/logos/12.png" alt="" className="logo-img"/></span></div></div></li>
                <li><div className="marquee-block"><div className="marquee-title">Biograph</div><div className="marquee-content-inner"><span>12 month <br/> engagement</span><span><img src="https://talrn.com/assets/img/logos/23.png" alt="" className="logo-img"/></span></div></div></li>
                <li><div className="marquee-block"><div className="marquee-title">YOVI</div><div className="marquee-content-inner"><span>12 month <br/> engagement</span><span><img src="https://talrn.com/assets/img/logos/26.png" alt="" className="logo-img"/></span></div></div></li>
            </ul></div>
        </div>
    </section>
);


const ManagedServicesSection = () => (
    <section className="managed-services-container">
        <div className="container">
            <div className="managed-services-card">
                <h2 className="managed-services-title">Experience Talrn's managed services.</h2>
                <p className="managed-services-subtitle">Full-scale resource augmentation with a dedicated success manager to manage your team's performance. Book a free call with our team.</p>
                <div className="row">
                    <div className="col-lg-4 plan-block">
                        <div className="plan-card bg-primary">
                            <div className="plan-title">Premium Plan</div>
                            <div className="plan-price">$160 /mo</div>
                            <a href="/#" className="plan-button">Know More</a>
                        </div>
                    </div>
                    <div className="col-lg-4 plan-block">
                        <div className="plan-card plan-card-light">
                            <div className="plan-title">Standard Plan</div>
                            <div className="plan-price">$0 /mo</div>
                            <a href="/#" className="plan-button plan-button-dark">Know More</a>
                        </div>
                    </div>
                    <div className="col-lg-4 plan-block">
                         <div className="plan-card bg-primary">
                            <div className="plan-title">Customized Plan</div>
                            <div className="plan-contact">Get in touch with our team</div>
                            <a href="/#" className="plan-button">Contact Us</a>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </section>
);

const InTheNewsSection = () => (
    <section className="in-the-news-section text-center">
        <div className="container">
            <h2 className="h2 news-title"><span className="text-primary">Talrn</span> in the news</h2>
            <p className="news-subtitle">We are recognized as one of the leading platforms for on-demand talent.</p>
            <div className="row news-logos">
                <div className="col-lg-3 col-6"><img src="https://talrn.com/assets/img/brands/z1.webp" alt="YourStory"/></div>
                <div className="col-lg-3 col-6"><img src="https://talrn.com/assets/img/brands/z2.webp" alt="The Times of India"/></div>
                <div className="col-lg-3 col-6"><img src="https://talrn.com/assets/img/brands/z3.webp" alt="The Economic Times"/></div>
                <div className="col-lg-3 col-6"><img src="https://talrn.com/assets/img/brands/z4.webp" alt="The Free Press Journal"/></div>
            </div>
        </div>
    </section>
);

const StartJourneySection = () => (
    <section className="journey-container">
        <div className="container">
            <div className="row journey-wrapper">
                <div className="col-lg-6 journey-text">
                    <h2 className="journey-title">Start your outsourcing<br />journey today</h2>
                    <div className="journey-points">
                        <span><Icon className="uil uil-check-circle" /> Independent</span>
                        <span><Icon className="uil uil-check-circle" /> Secure</span>
                        <span><Icon className="uil uil-check-circle" /> Transparent</span>
                    </div>
                </div>
                <div className="col-lg-6 text-center">
                    <a href="/#" className="btn btn-white">View Profiles</a>
                </div>
            </div>
        </div>
    </section>
);

const Footer = () => (
    <footer className="footer">
        <div className="container">
            <div className="row footer-main">
                <div className="col-lg-3 footer-col">
                    <h5 className="widget-title">Information</h5>
                    <ul>
                        <li><a href="/#">About Us</a></li>
                        <li><a href="/#">Our Story</a></li>
                        <li><a href="/#">Press</a></li>
                        <li><a href="/#">Careers</a></li>
                        <li><a href="/#">Blog</a></li>
                        <li><a href="/#">Contact Us</a></li>
                    </ul>
                </div>
                <div className="col-lg-3 footer-col">
                    <h5 className="widget-title">Talrn</h5>
                    <ul>
                        <li><a href="/#">View iOS Profiles</a></li>
                        <li><a href="/#">Discover</a></li>
                    </ul>
                </div>
                <div className="col-lg-3 footer-col">
                     <h5 className="widget-title">Vendor</h5>
                     <ul>
                        <li><a href="/join">Apply As Vendor</a></li>
                        <li><a href="/login">Vendor Login</a></li>
                        <li><a href="/#">Get Verified</a></li>
                        <li><a href="/#">Remote Jobs</a></li>
                        <li><a href="/#">Resources</a></li>
                    </ul>
                </div>
                <div className="col-lg-3 footer-col">
                    <h5 className="widget-title">Social</h5>
                    <div className="social-icons">
                       <a href="/#"><Icon className="uil uil-linkedin"/></a>
                       <a href="/#"><Icon className="uil uil-twitter"/></a>
                       <a href="/#"><Icon className="uil uil-facebook-f"/></a>
                       <a href="/#"><Icon className="uil uil-instagram"/></a>
                    </div>
                </div>
            </div>
            <hr className="footer-divider" />
            <div className="footer-bottom">
                <div className="copyright">
                    © {new Date().getFullYear()} Talrn - Labor Omnia Vincit ⚡ by <a href="/#">CG Advantage</a>
                </div>
                <div className="footer-legal-links">
                    <a href="/#">Terms of Use</a>
                    <a href="/#">Privacy Policy</a>
                </div>
            </div>
        </div>
    </footer>
);

const ScrollToTop = () => {
    const progressWrap = useRef(null);

    useEffect(() => {
        const progressWrapEl = progressWrap.current;

        const handleScroll = () => {
            const scrollValue = window.scrollY;
            const scrollHeight = document.body.scrollHeight - window.innerHeight;
            if (progressWrapEl) {
                if (scrollValue > 50) {
                    progressWrapEl.classList.add('active-progress');
                } else {
                    progressWrapEl.classList.remove('active-progress');
                }
            }

            if (scrollHeight > 0) {
                const progressPath = progressWrapEl.querySelector('svg.progress-circle path');
                const pathLength = progressPath.getTotalLength();
                progressPath.style.transition = progressPath.style.WebkitTransition = 'none';
                progressPath.style.strokeDasharray = pathLength + ' ' + pathLength;
                progressPath.style.strokeDashoffset = pathLength;
                progressPath.getBoundingClientRect();
                progressPath.style.transition = progressPath.style.WebkitTransition = 'stroke-dashoffset 10ms linear';
                const updateProgress = pathLength - (scrollValue * pathLength) / scrollHeight;
                progressPath.style.strokeDashoffset = updateProgress;
            }
        };

        const handleClick = () => {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        };
        
        window.addEventListener('scroll', handleScroll);
        if(progressWrapEl) {
           progressWrapEl.addEventListener('click', handleClick);
        }

        return () => {
            window.removeEventListener('scroll', handleScroll);
             if(progressWrapEl) {
                progressWrapEl.removeEventListener('click', handleClick);
            }
        };
    }, []);

    return (
        <div className="progress-wrap" ref={progressWrap}>
            <svg className="progress-circle svg-content" width="100%" height="100%" viewBox="-1 -1 102 102">
                <path d="M50,1 a49,49 0 0,1 0,98 a49,49 0 0,1 0,-98" />
            </svg>
        </div>
    );
};


// --- Main Home Page Component ---
const HomePage = () => {
  const navbarRef = useRef(null);
  const navbarCloneRef = useRef(null);

  useEffect(() => {
    const handleScroll = () => {
      const clonedNav = navbarCloneRef.current;
      const topBanner = document.querySelector('.top-banner');
      const offset = topBanner ? topBanner.offsetHeight : 0;
      
      if (window.scrollY > offset) {
          if (clonedNav) clonedNav.classList.add('is-sticky');
      } else {
          if (clonedNav) clonedNav.classList.remove('is-sticky');
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="content-wrapper">
      <header className="wrapper bg-soft-primary">
          <TopBanner />
          <div ref={navbarCloneRef} className="navbar-clone">
              <Navbar />
          </div>
          <Navbar ref={navbarRef}/>
      </header>
      <main>
        <HeroSection />
        <AugmentTeamSection />
        <ScaleTeamSection />
        <MarqueeSection />
        <ManagedServicesSection />
        <InTheNewsSection />
        <StartJourneySection />
      </main>
      <Footer />
      <ScrollToTop />
    </div>
  );
};

export default HomePage;

