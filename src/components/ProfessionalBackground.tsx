"use client";

export default function ProfessionalBackground() {
    const credentials = [
        {
            icon: (
                <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#5B7B6F" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M22 10v6M2 10l10-5 10 5-10 5z" />
                    <path d="M6 12v5c3 3 9 3 12 0v-5" />
                </svg>
            ),
            title: "Education",
            items: [
                "Doctor of Psychology (PsyD)",
                "Pepperdine University",
                "Master of Arts in Clinical Psychology",
                "APA-Accredited Internship",
            ],
        },
        {
            icon: (
                <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#5B7B6F" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                    <polyline points="14 2 14 8 20 8" />
                    <line x1="16" y1="13" x2="8" y2="13" />
                    <line x1="16" y1="17" x2="8" y2="17" />
                    <polyline points="10 9 9 9 8 9" />
                </svg>
            ),
            title: "Licensure",
            items: [
                "Licensed Clinical Psychologist",
                "State of California",
                "License #PSY12345",
                "HIPAA Compliant Practice",
            ],
        },
        {
            icon: (
                <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#5B7B6F" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                    <circle cx="12" cy="8" r="7" />
                    <polyline points="8.21 13.89 7 23 12 20 17 23 15.79 13.88" />
                </svg>
            ),
            title: "Certifications",
            items: [
                "EMDR Certified Therapist",
                "Certified in Cognitive Behavioral Therapy",
                "Mindfulness-Based Stress Reduction",
                "Trauma-Focused CBT",
            ],
        },
    ];

    return (
        <section
            style={{
                padding: "100px 24px",
                backgroundColor: "#FAF8F5",
            }}
        >
            <div
                style={{
                    maxWidth: "1100px",
                    margin: "0 auto",
                }}
            >
                {/* Section Header */}
                <div style={{ textAlign: "center", marginBottom: "64px" }}>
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
                        Qualifications
                    </p>
                    <h2
                        style={{
                            fontFamily: "var(--font-heading)",
                            fontSize: "clamp(2rem, 3.5vw, 2.75rem)",
                            fontWeight: 600,
                            color: "#2D3B36",
                            lineHeight: 1.2,
                            marginBottom: "16px",
                            letterSpacing: "-0.02em",
                        }}
                    >
                        Professional Background
                    </h2>
                    <div
                        style={{
                            width: "50px",
                            height: "2px",
                            backgroundColor: "#C4956A",
                            margin: "0 auto",
                        }}
                    />
                </div>

                {/* Credentials Grid */}
                <div
                    style={{
                        display: "grid",
                        gridTemplateColumns: "repeat(3, 1fr)",
                        gap: "32px",
                    }}
                    className="credentials-grid"
                >
                    {credentials.map((cred) => (
                        <div
                            key={cred.title}
                            style={{
                                backgroundColor: "#FFFFFF",
                                borderRadius: "16px",
                                padding: "40px 32px",
                                textAlign: "center",
                                transition: "all 0.4s ease",
                                border: "1px solid rgba(143, 168, 155, 0.12)",
                            }}
                            onMouseEnter={(e) => {
                                const el = e.currentTarget;
                                el.style.transform = "translateY(-4px)";
                                el.style.boxShadow = "0 20px 60px rgba(45, 59, 54, 0.08)";
                            }}
                            onMouseLeave={(e) => {
                                const el = e.currentTarget;
                                el.style.transform = "translateY(0)";
                                el.style.boxShadow = "none";
                            }}
                        >
                            {/* Icon */}
                            <div
                                style={{
                                    width: "64px",
                                    height: "64px",
                                    borderRadius: "50%",
                                    backgroundColor: "rgba(91, 123, 111, 0.08)",
                                    display: "flex",
                                    alignItems: "center",
                                    justifyContent: "center",
                                    margin: "0 auto 24px",
                                }}
                            >
                                {cred.icon}
                            </div>

                            <h3
                                style={{
                                    fontFamily: "var(--font-heading)",
                                    fontSize: "1.5rem",
                                    fontWeight: 600,
                                    color: "#2D3B36",
                                    marginBottom: "20px",
                                }}
                            >
                                {cred.title}
                            </h3>

                            <ul
                                style={{
                                    listStyle: "none",
                                    display: "flex",
                                    flexDirection: "column",
                                    gap: "10px",
                                }}
                            >
                                {cred.items.map((item) => (
                                    <li
                                        key={item}
                                        style={{
                                            fontFamily: "var(--font-body)",
                                            fontSize: "0.95rem",
                                            color: "#5B7B6F",
                                            fontWeight: 400,
                                            lineHeight: 1.5,
                                        }}
                                    >
                                        {item}
                                    </li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </div>
            </div>

        </section>
    );
}
