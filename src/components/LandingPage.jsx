import React, { useEffect, useRef, useState, lazy, Suspense } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import gsap from 'gsap';

const Lanyard = lazy(() => import('./Lanyard'));

const LandingPage = ({ onEnter }) => {
    const containerRef = useRef(null);
    const titleRef = useRef(null);
    const subtitleRef = useRef(null);
    const statsRef = useRef(null);
    const ctaRef = useRef(null);
    const orbsRef = useRef(null);
    const [isExiting, setIsExiting] = useState(false);
    const [showContent, setShowContent] = useState(false);

    useEffect(() => {
        // Master GSAP timeline for page entrance
        const tl = gsap.timeline({
            onComplete: () => setShowContent(true)
        });

        // Animate orbs
        if (orbsRef.current) {
            const orbs = orbsRef.current.querySelectorAll('.landing-orb');
            tl.fromTo(orbs,
                { scale: 0, opacity: 0 },
                { scale: 1, opacity: 1, duration: 1.5, stagger: 0.3, ease: 'power3.out' },
                0
            );

            // Continuous floating animation for orbs
            orbs.forEach((orb, i) => {
                gsap.to(orb, {
                    x: `random(-60, 60)`,
                    y: `random(-60, 60)`,
                    duration: 6 + i * 2,
                    repeat: -1,
                    yoyo: true,
                    ease: 'sine.inOut',
                });
            });
        }

        // Animate title letters
        if (titleRef.current) {
            const letters = titleRef.current.querySelectorAll('.title-letter');
            tl.fromTo(letters,
                { y: 100, opacity: 0, rotationX: -90 },
                {
                    y: 0, opacity: 1, rotationX: 0,
                    duration: 1, stagger: 0.05,
                    ease: 'back.out(1.7)'
                },
                0.5
            );
        }

        // Animate subtitle
        if (subtitleRef.current) {
            tl.fromTo(subtitleRef.current,
                { y: 30, opacity: 0 },
                { y: 0, opacity: 1, duration: 0.8, ease: 'power2.out' },
                1.2
            );
        }

        // Animate stats
        if (statsRef.current) {
            const statItems = statsRef.current.querySelectorAll('.stat-item');
            tl.fromTo(statItems,
                { y: 40, opacity: 0 },
                { y: 0, opacity: 1, duration: 0.6, stagger: 0.15, ease: 'power2.out' },
                1.5
            );
        }

        // Animate CTA
        if (ctaRef.current) {
            tl.fromTo(ctaRef.current,
                { scale: 0.8, opacity: 0 },
                { scale: 1, opacity: 1, duration: 0.6, ease: 'back.out(2)' },
                2
            );
        }

        return () => tl.kill();
    }, []);

    const handleEnter = () => {
        setIsExiting(true);

        const tl = gsap.timeline({
            onComplete: () => {
                if (onEnter) onEnter();
            }
        });

        tl.to(containerRef.current, {
            scale: 1.05,
            opacity: 0,
            duration: 0.8,
            ease: 'power3.inOut'
        });
    };

    const titleText = 'Crypto_TimeSeries_Analysis';
    const letters = titleText.split('');

    const stats = [
        { value: '500+', label: 'Cryptocurrencies' },
        { value: '50+', label: 'Exchanges' },
        { value: '$2.1T', label: 'Market Cap' },
    ];

    const features = [
        {
            icon: '📊',
            title: 'Live Markets',
            desc: 'Real-time prices, charts, and market data for 500+ cryptocurrencies'
        },
        {
            icon: '🔍',
            title: 'Deep Analysis',
            desc: 'Detailed coin analysis with historical charts and supply metrics'
        },
        {
            icon: '📰',
            title: 'Crypto News',
            desc: 'Latest breaking news and trends from the cryptocurrency world'
        }
    ];

    return (
        <div ref={containerRef} className="landing-page">
            {/* Animated Background Orbs */}
            <div ref={orbsRef} className="landing-orbs-container">
                <div className="landing-orb orb-1" />
                <div className="landing-orb orb-2" />
                <div className="landing-orb orb-3" />
                <div className="landing-orb orb-4" />
            </div>

            {/* Particle Grid Background */}
            <div className="landing-grid" />

            {/* Hero Section */}
            <section className="landing-hero">
                {/* Title */}
                <h1 ref={titleRef} className="landing-title">
                    {letters.map((letter, i) => (
                        <span key={i} className="title-letter" style={{ display: 'inline-block' }}>
                            {letter}
                        </span>
                    ))}
                </h1>

                {/* Subtitle */}
                <p ref={subtitleRef} className="landing-subtitle">
                    Your gateway to the decentralized future. Track, analyze, and explore the crypto universe in real-time.
                </p>

                {/* Stats */}
                <div ref={statsRef} className="landing-stats">
                    {stats.map((stat, i) => (
                        <div key={i} className="stat-item">
                            <span className="stat-value">{stat.value}</span>
                            <span className="stat-label">{stat.label}</span>
                        </div>
                    ))}
                </div>

                {/* CTA Button */}
                <div ref={ctaRef}>
                    <button className="landing-cta" onClick={handleEnter}>
                        <span className="cta-text">Enter Dashboard</span>
                        <span className="cta-arrow">→</span>
                        <div className="cta-glow" />
                    </button>
                </div>
            </section>

            {/* 3D Lanyard Card Section */}
            <section className="landing-lanyard-section">
                <Suspense fallback={
                    <div className="lanyard-loading">
                        <div className="lanyard-loading-spinner" />
                    </div>
                }>
                    {showContent && (
                        <motion.div
                            className="landing-lanyard-wrapper"
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ duration: 1, ease: 'easeOut' }}
                        >
                            <Lanyard position={[0, 0, 25]} gravity={[0, -40, 0]} />
                        </motion.div>
                    )}
                </Suspense>
            </section>

            {/* Features Section */}
            <section className="landing-features">
                <motion.h2
                    className="features-title"
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: '-100px' }}
                    transition={{ duration: 0.6 }}
                >
                    Everything you need in one place
                </motion.h2>
                <div className="features-grid">
                    {features.map((feature, i) => (
                        <motion.div
                            key={i}
                            className="feature-card"
                            initial={{ opacity: 0, y: 50 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, margin: '-50px' }}
                            transition={{ duration: 0.6, delay: i * 0.15 }}
                            whileHover={{
                                y: -8,
                                boxShadow: '0 20px 60px rgba(99, 102, 241, 0.15)',
                                borderColor: 'rgba(99, 102, 241, 0.4)'
                            }}
                        >
                            <span className="feature-icon">{feature.icon}</span>
                            <h3 className="feature-title">{feature.title}</h3>
                            <p className="feature-desc">{feature.desc}</p>
                        </motion.div>
                    ))}
                </div>
            </section>

            {/* Bottom CTA */}
            <section className="landing-bottom-cta">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="bottom-cta-content"
                >
                    <h2 className="bottom-cta-title">Ready to explore?</h2>
                    <p className="bottom-cta-desc">
                        Dive into the world of cryptocurrency with real-time data, powerful analytics, and the latest news.
                    </p>
                    <button className="landing-cta" onClick={handleEnter}>
                        <span className="cta-text">Launch Dashboard</span>
                        <span className="cta-arrow">🚀</span>
                        <div className="cta-glow" />
                    </button>
                </motion.div>
            </section>

            {/* Footer */}
            <div className="landing-footer">
                <p>© 2026 Crypto_TimeSeries_Analysis. Built for the future of finance.</p>
            </div>
        </div>
    );
};

export default LandingPage;
