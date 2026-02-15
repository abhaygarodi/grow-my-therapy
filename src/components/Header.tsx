"use client";

import { useState, useEffect } from "react";

export default function Header() {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 50);
        };
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    // Close mobile menu on resize to desktop
    useEffect(() => {
        const handleResize = () => {
            if (window.innerWidth >= 768) {
                setIsMobileMenuOpen(false);
            }
        };
        window.addEventListener("resize", handleResize);
        return () => window.removeEventListener("resize", handleResize);
    }, []);

    const navLinks = [
        { label: "Home", href: "#home" },
        { label: "About", href: "#about" },
        { label: "Services", href: "#services" },
        { label: "Office", href: "#office" },
        { label: "FAQs", href: "#faq" },
        { label: "Contact", href: "#contact" },
    ];

    return (
        <header
            style={{
                position: "fixed",
                top: 0,
                left: 0,
                right: 0,
                zIndex: 1000,
                backgroundColor: isScrolled ? "rgba(255, 255, 255, 0.97)" : "transparent",
                backdropFilter: isScrolled ? "blur(12px)" : "none",
                boxShadow: isScrolled ? "0 1px 20px rgba(45, 59, 54, 0.08)" : "none",
                transition: "all 0.4s cubic-bezier(0.4, 0, 0.2, 1)",
                padding: isScrolled ? "12px 0" : "20px 0",
            }}
        >
            <div
                style={{
                    maxWidth: "1200px",
                    margin: "0 auto",
                    padding: "0 24px",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                }}
            >
                {/* Logo */}
                <a
                    href="#home"
                    style={{
                        textDecoration: "none",
                        display: "flex",
                        flexDirection: "column",
                    }}
                >
                    <span
                        className="header-logo-name"
                        style={{
                            fontFamily: "var(--font-heading)",
                            fontSize: "1.5rem",
                            fontWeight: 600,
                            color: isScrolled ? "#2D3B36" : "#FFFFFF",
                            transition: "color 0.4s ease",
                            letterSpacing: "-0.02em",
                        }}
                    >
                        Dr. Maya Reynolds
                    </span>
                    <span
                        className="header-logo-subtitle"
                        style={{
                            fontFamily: "var(--font-body)",
                            fontSize: "0.75rem",
                            color: isScrolled ? "#8FA89B" : "rgba(255, 255, 255, 0.7)",
                            transition: "color 0.4s ease",
                            letterSpacing: "0.15em",
                            textTransform: "uppercase",
                            fontWeight: 500,
                        }}
                    >
                        Licensed Clinical Psychologist
                    </span>
                </a>

                {/* Desktop Nav - visible on md and up, hidden on mobile via CSS */}
                <nav className="desktop-nav">
                    {navLinks.map((link) => (
                        <a
                            key={link.label}
                            href={link.href}
                            style={{
                                textDecoration: "none",
                                fontFamily: "var(--font-body)",
                                fontSize: "0.875rem",
                                fontWeight: 500,
                                color: isScrolled ? "#2D3B36" : "#FFFFFF",
                                transition: "color 0.3s ease, opacity 0.3s ease",
                                letterSpacing: "0.02em",
                                opacity: 0.85,
                            }}
                            onMouseEnter={(e) => {
                                (e.target as HTMLElement).style.opacity = "1";
                                (e.target as HTMLElement).style.color = isScrolled ? "#5B7B6F" : "#C4956A";
                            }}
                            onMouseLeave={(e) => {
                                (e.target as HTMLElement).style.opacity = "0.85";
                                (e.target as HTMLElement).style.color = isScrolled ? "#2D3B36" : "#FFFFFF";
                            }}
                        >
                            {link.label}
                        </a>
                    ))}
                    <a
                        href="#contact"
                        style={{
                            textDecoration: "none",
                            fontFamily: "var(--font-body)",
                            fontSize: "0.875rem",
                            fontWeight: 600,
                            color: "#FFFFFF",
                            backgroundColor: "#C4956A",
                            padding: "10px 24px",
                            borderRadius: "50px",
                            transition: "all 0.3s ease",
                            letterSpacing: "0.02em",
                        }}
                        onMouseEnter={(e) => {
                            (e.target as HTMLElement).style.backgroundColor = "#B17F55";
                            (e.target as HTMLElement).style.transform = "translateY(-1px)";
                            (e.target as HTMLElement).style.boxShadow = "0 4px 15px rgba(196, 149, 106, 0.4)";
                        }}
                        onMouseLeave={(e) => {
                            (e.target as HTMLElement).style.backgroundColor = "#C4956A";
                            (e.target as HTMLElement).style.transform = "translateY(0)";
                            (e.target as HTMLElement).style.boxShadow = "none";
                        }}
                    >
                        Book a Consultation
                    </a>
                </nav>

                {/* Mobile Menu Button - visible only on mobile via CSS */}
                <button
                    onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                    className="mobile-menu-btn"
                    aria-label="Toggle menu"
                >
                    <span
                        style={{
                            width: "24px",
                            height: "2px",
                            backgroundColor: isScrolled ? "#2D3B36" : "#FFFFFF",
                            transition: "all 0.3s ease",
                            transform: isMobileMenuOpen ? "rotate(45deg) translate(5px, 5px)" : "none",
                        }}
                    />
                    <span
                        style={{
                            width: "24px",
                            height: "2px",
                            backgroundColor: isScrolled ? "#2D3B36" : "#FFFFFF",
                            transition: "all 0.3s ease",
                            opacity: isMobileMenuOpen ? 0 : 1,
                        }}
                    />
                    <span
                        style={{
                            width: "24px",
                            height: "2px",
                            backgroundColor: isScrolled ? "#2D3B36" : "#FFFFFF",
                            transition: "all 0.3s ease",
                            transform: isMobileMenuOpen ? "rotate(-45deg) translate(5px, -5px)" : "none",
                        }}
                    />
                </button>
            </div>

            {/* Mobile Menu - visible only on mobile via CSS */}
            <div
                className="mobile-menu"
                style={{
                    maxHeight: isMobileMenuOpen ? "500px" : "0",
                    overflow: "hidden",
                    transition: "max-height 0.4s ease, opacity 0.3s ease",
                    opacity: isMobileMenuOpen ? 1 : 0,
                    backgroundColor: "rgba(255, 255, 255, 0.98)",
                    backdropFilter: "blur(12px)",
                }}
            >
                <nav
                    style={{
                        display: "flex",
                        flexDirection: "column",
                        padding: "16px 24px",
                        gap: "4px",
                    }}
                >
                    {navLinks.map((link) => (
                        <a
                            key={link.label}
                            href={link.href}
                            onClick={() => setIsMobileMenuOpen(false)}
                            style={{
                                textDecoration: "none",
                                fontFamily: "var(--font-body)",
                                fontSize: "1rem",
                                fontWeight: 500,
                                color: "#2D3B36",
                                padding: "12px 0",
                                borderBottom: "1px solid rgba(143, 168, 155, 0.15)",
                                transition: "color 0.3s ease",
                            }}
                        >
                            {link.label}
                        </a>
                    ))}
                    <a
                        href="#contact"
                        onClick={() => setIsMobileMenuOpen(false)}
                        style={{
                            textDecoration: "none",
                            fontFamily: "var(--font-body)",
                            fontSize: "0.875rem",
                            fontWeight: 600,
                            color: "#FFFFFF",
                            backgroundColor: "#C4956A",
                            padding: "12px 24px",
                            borderRadius: "50px",
                            textAlign: "center",
                            marginTop: "12px",
                            transition: "all 0.3s ease",
                        }}
                    >
                        Book a Consultation
                    </a>
                </nav>
            </div>
        </header>
    );
}
