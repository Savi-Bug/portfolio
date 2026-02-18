import React, { useEffect, useRef } from 'react';
import Typed from 'typed.js';
import { portfolioData } from '../data/portfolio';

const Hero = () => {
    const el = useRef(null);

    useEffect(() => {
        const typed = new Typed(el.current, {
            strings: portfolioData.hero.titles,
            typeSpeed: 70,
            backSpeed: 70,
            backDelay: 1000,
            loop: true,
        });

        return () => {
            typed.destroy();
        };
    }, []);

    return (
        <>
            {/* Home/Hero Section */}
            <section id="home" className="hero-container">
                <div className="hero-content hero-content-animation">
                    <h3 style={{ '--i': 1 }}>Hello, I'm </h3>
                    <h1 style={{ '--i': 2 }}>{portfolioData.personal.name}</h1>
                    <h2 style={{ '--i': 3 }}>And I'm a <span ref={el}></span></h2>
                    <p style={{ '--i': 4 }}>
                        {portfolioData.personal.heroDescription}
                    </p>

                    <div className="social-icons" style={{ '--i': 5 }}>
                        <a href={portfolioData.social.linkedin} target="_blank" rel="noopener noreferrer"><i className="fa-brands fa-linkedin"></i></a>
                        <a href={portfolioData.social.instagram} target="_blank" rel="noopener noreferrer"><i className="fa-brands fa-square-instagram"></i></a>
                        <a href={portfolioData.social.tryhackme} target="_blank" rel="noopener noreferrer"><i className="fa-brands fa-hackerrank"></i></a>
                    </div>
                    <div className="hero-btn" style={{ '--i': 6 }}>
                        <a href={portfolioData.social.linkedin} target="_blank" rel="noopener noreferrer" className="btn btn-primary">Hire Me</a>
                        <a href="#contact" className="btn btn-secondary">Contact Me</a>
                    </div>
                </div>
                <div className="hero-image hero-image-animation">
                    <img src={portfolioData.personal.image} alt="Hero" />
                </div>
            </section>


        </>
    );
};

export default Hero;
