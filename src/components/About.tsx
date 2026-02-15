"use client";

import Image from "next/image";

export default function About() {
    return (
        <section
            id="about"
            style={{
                padding: "120px 24px",
                backgroundColor: "#FFFFFF",
            }}
        >
            <div
                style={{
                    maxWidth: "1100px",
                    margin: "0 auto",
                    display: "grid",
                    gridTemplateColumns: "1fr 1fr",
                    gap: "80px",
                    alignItems: "center",
                }}
                className="about-grid"
            >
                {/* Image Column */}
                <div
                    style={{
                        position: "relative",
                    }}
                >
                    <div
                        style={{
                            position: "relative",
                            borderRadius: "16px",
                            overflow: "hidden",
                            aspectRatio: "3/4",
                            backgroundColor: "#F5F0EB",
                        }}
                    >
                        <Image
                            src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=800&q=80"
                            alt="Dr. Maya Reynolds, Licensed Clinical Psychologist in Santa Monica"
                            fill
                            style={{ objectFit: "cover" }}
                            sizes="(max-width: 768px) 100vw, 50vw"
                            priority
                        />
                    </div>
                    {/* Decorative accent */}
                    <div
                        style={{
                            position: "absolute",
                            bottom: "-20px",
                            right: "-20px",
                            width: "200px",
                            height: "200px",
                            borderRadius: "16px",
                            border: "2px solid #C4956A",
                            opacity: 0.3,
                            zIndex: -1,
                        }}
                    />
                </div>

                {/* Content Column */}
                <div>
                    <p
                        style={{
                            fontFamily: "var(--font-body)",
                            fontSize: "0.8rem",
                            fontWeight: 600,
                            color: "#C4956A",
                            letterSpacing: "0.2em",
                            textTransform: "uppercase",
                            marginBottom: "12px",
                        }}
                    >
                        About Me
                    </p>
                    <h2
                        style={{
                            fontFamily: "var(--font-heading)",
                            fontSize: "clamp(2rem, 3.5vw, 2.75rem)",
                            fontWeight: 600,
                            color: "#2D3B36",
                            lineHeight: 1.2,
                            marginBottom: "24px",
                            letterSpacing: "-0.02em",
                        }}
                    >
                        Hi, I&apos;m Dr. Maya Reynolds
                    </h2>
                    <div
                        style={{
                            width: "50px",
                            height: "2px",
                            backgroundColor: "#C4956A",
                            marginBottom: "24px",
                        }}
                    />
                    <p
                        style={{
                            fontFamily: "var(--font-body)",
                            fontSize: "1.05rem",
                            color: "#2D3B36",
                            lineHeight: 1.8,
                            marginBottom: "20px",
                            fontWeight: 300,
                        }}
                    >
                        I&apos;m a licensed clinical psychologist based in Santa Monica, California,
                        and I believe that real growth happens when you feel truly seen and supported.
                        My practice focuses on helping adults navigate anxiety, heal from trauma,
                        and break free from the cycle of burnout and perfectionism.
                    </p>
                    <p
                        style={{
                            fontFamily: "var(--font-body)",
                            fontSize: "1.05rem",
                            color: "#2D3B36",
                            lineHeight: 1.8,
                            marginBottom: "32px",
                            fontWeight: 300,
                        }}
                    >
                        Using evidence-based approaches — including{" "}
                        <strong style={{ fontWeight: 500 }}>Cognitive Behavioral Therapy (CBT)</strong>,{" "}
                        <strong style={{ fontWeight: 500 }}>EMDR</strong>, and{" "}
                        <strong style={{ fontWeight: 500 }}>mindfulness-based techniques</strong> — I create
                        a warm, non-judgmental space where you can explore your challenges and
                        discover your strengths.
                    </p>

                    {/* Quick stats */}
                    <div
                        style={{
                            display: "grid",
                            gridTemplateColumns: "1fr 1fr",
                            gap: "20px",
                            marginBottom: "32px",
                        }}
                    >
                        {[
                            { number: "10+", label: "Years Experience" },
                            { number: "500+", label: "Clients Helped" },
                            { number: "PsyD", label: "Doctorate Degree" },
                            { number: "EMDR", label: "Certified" },
                        ].map((stat) => (
                            <div
                                key={stat.label}
                                style={{
                                    padding: "16px",
                                    backgroundColor: "#FAF8F5",
                                    borderRadius: "12px",
                                    textAlign: "center",
                                }}
                            >
                                <p
                                    style={{
                                        fontFamily: "var(--font-heading)",
                                        fontSize: "1.5rem",
                                        fontWeight: 600,
                                        color: "#5B7B6F",
                                        marginBottom: "4px",
                                    }}
                                >
                                    {stat.number}
                                </p>
                                <p
                                    style={{
                                        fontFamily: "var(--font-body)",
                                        fontSize: "0.75rem",
                                        color: "#8FA89B",
                                        fontWeight: 500,
                                        letterSpacing: "0.05em",
                                        textTransform: "uppercase",
                                    }}
                                >
                                    {stat.label}
                                </p>
                            </div>
                        ))}
                    </div>

                    <a
                        href="#services"
                        style={{
                            display: "inline-flex",
                            alignItems: "center",
                            gap: "8px",
                            textDecoration: "none",
                            fontFamily: "var(--font-body)",
                            fontSize: "0.95rem",
                            fontWeight: 600,
                            color: "#5B7B6F",
                            borderBottom: "2px solid #C4956A",
                            paddingBottom: "4px",
                            transition: "all 0.3s ease",
                        }}
                    >
                        Learn more about my approach
                        <svg
                            width="16"
                            height="16"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                        >
                            <path d="M5 12h14M12 5l7 7-7 7" />
                        </svg>
                    </a>
                </div>
            </div>

        </section>
    );
}
