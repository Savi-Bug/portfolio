import React from 'react';
import { portfolioData } from '../data/portfolio';

const About = () => {
    return (
        <section id="about" className="hero-container" style={{ display: 'block', padding: '6rem 10%' }}>
            <div className="about-container-column">
                <div data-aos="fade-up">
                    <div className="section-label">Who am I</div>
                    <h1>Who is <span className="highlight-text">{portfolioData.personal.name}?</span></h1>
                    <p className="about-bio">
                        {portfolioData.personal.bio}
                    </p>
                </div>



                {/* Education Section (Full Width Card) */}
                <div className="education-card" data-aos="fade-up" data-aos-delay="200">
                    <div className="edu-icon">
                        <i className="fa-solid fa-graduation-cap"></i>
                    </div>
                    <div className="edu-content">
                        <span className="edu-label">EDUCATION</span>
                        <h4>{portfolioData.personal.title}</h4>
                    </div>
                </div>

                {/* Contact & Button Row */}
                <div className="about-contact-row" data-aos="fade-up" data-aos-delay="300">
                    <div className="contact-info-group">
                        <div className="about-contact-item">
                            <label>LOCATION</label>
                            <span>{portfolioData.personal.location}</span>
                        </div>
                        <div className="about-contact-item">
                            <label>EMAIL</label>
                            <span>{portfolioData.personal.email}</span>
                        </div>
                    </div>

                    <div className="cv-btn-wrapper">
                        <a href={portfolioData.personal.resume} download="CV.pdf" className="btn btn-primary">
                            Download CV <i className="fa-solid fa-download" style={{ marginLeft: '8px' }}></i>
                        </a>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default About;
