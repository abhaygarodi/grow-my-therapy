"use client";

export default function Services() {
    const services = [
        {
            title: "Anxiety Therapy",
            subtitle: "Santa Monica, CA",
            description:
                "Constant worry, racing thoughts, and that knot in your stomach don't have to define your days. Through CBT and mindfulness-based techniques, we'll build practical tools to quiet the noise and help you feel grounded again.",
            areas: ["Generalized Anxiety", "Panic Attacks", "Social Anxiety", "Overthinking & Worry", "Phobias"],
            icon: (
                <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="#C4956A" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M12 2a10 10 0 1 0 10 10" />
                    <path d="M12 2v10l6.16-4.42" />
                    <circle cx="12" cy="12" r="2" />
                </svg>
            ),
        },
        {
            title: "Trauma Counseling",
            subtitle: "Santa Monica, CA",
            description:
                "Whether it's a single overwhelming event or years of complex trauma, healing is possible. Using EMDR and trauma-focused CBT, I'll help you process painful memories so they no longer control your present.",
            areas: ["PTSD", "Complex Trauma", "Childhood Trauma", "EMDR Therapy", "Single-Incident Trauma"],
            icon: (
                <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="#C4956A" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
                </svg>
            ),
        },
        {
            title: "Burnout & Perfectionism",
            subtitle: "Therapy",
            description:
                "High-achieving professionals, creatives, and entrepreneurs often push through exhaustion until there's nothing left. Together, we'll unpack the patterns driving your burnout and find your way back to balance.",
            areas: ["Workplace Burnout", "Perfectionism", "Imposter Syndrome", "Work-Life Balance", "Creative Blocks"],
            icon: (
                <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="#C4956A" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" />
                    <path d="M13.73 21a2 2 0 0 1-3.46 0" />
                    <line x1="12" y1="2" x2="12" y2="4" />
                </svg>
            ),
        },
    ];

    return (
        <section
            id="services"
            style={{
                padding: "100px 24px",
                backgroundColor: "#FFFFFF",
            }}
        >
            <div style={{ maxWidth: "1100px", margin: "0 auto" }}>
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
                        How I Can Help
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
                        Areas of Specialization
                    </h2>
                    <div
                        style={{
                            width: "50px",
                            height: "2px",
                            backgroundColor: "#C4956A",
                            margin: "0 auto 20px",
                        }}
                    />
                    <p
                        style={{
                            fontFamily: "var(--font-body)",
                            fontSize: "1.05rem",
                            color: "#5B7B6F",
                            maxWidth: "600px",
                            margin: "0 auto",
                            fontWeight: 300,
                            lineHeight: 1.7,
                        }}
                    >
                        Every person&apos;s journey is unique. I offer specialized, evidence-based
                        therapy tailored to your individual needs.
                    </p>
                </div>

                {/* Services Grid */}
                <div
                    style={{
                        display: "grid",
                        gridTemplateColumns: "repeat(3, 1fr)",
                        gap: "32px",
                    }}
                    className="services-grid"
                >
                    {services.map((service) => (
                        <div
                            key={service.title}
                            style={{
                                backgroundColor: "#FAF8F5",
                                borderRadius: "20px",
                                padding: "40px 32px",
                                transition: "all 0.4s ease",
                                border: "1px solid transparent",
                                cursor: "default",
                            }}
                            onMouseEnter={(e) => {
                                const el = e.currentTarget;
                                el.style.transform = "translateY(-6px)";
                                el.style.boxShadow = "0 25px 60px rgba(45, 59, 54, 0.1)";
                                el.style.borderColor = "rgba(196, 149, 106, 0.2)";
                            }}
                            onMouseLeave={(e) => {
                                const el = e.currentTarget;
                                el.style.transform = "translateY(0)";
                                el.style.boxShadow = "none";
                                el.style.borderColor = "transparent";
                            }}
                        >
                            {/* Icon */}
                            <div
                                style={{
                                    width: "72px",
                                    height: "72px",
                                    borderRadius: "16px",
                                    backgroundColor: "rgba(196, 149, 106, 0.08)",
                                    display: "flex",
                                    alignItems: "center",
                                    justifyContent: "center",
                                    marginBottom: "24px",
                                }}
                            >
                                {service.icon}
                            </div>

                            <h3
                                style={{
                                    fontFamily: "var(--font-heading)",
                                    fontSize: "1.4rem",
                                    fontWeight: 600,
                                    color: "#2D3B36",
                                    marginBottom: "4px",
                                }}
                            >
                                {service.title}
                            </h3>
                            <p
                                style={{
                                    fontFamily: "var(--font-body)",
                                    fontSize: "0.8rem",
                                    fontWeight: 500,
                                    color: "#8FA89B",
                                    letterSpacing: "0.05em",
                                    marginBottom: "16px",
                                }}
                            >
                                {service.subtitle}
                            </p>
                            <p
                                style={{
                                    fontFamily: "var(--font-body)",
                                    fontSize: "0.95rem",
                                    color: "#5B7B6F",
                                    lineHeight: 1.7,
                                    marginBottom: "24px",
                                    fontWeight: 300,
                                }}
                            >
                                {service.description}
                            </p>

                            {/* Areas list */}
                            <div style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
                                {service.areas.map((area) => (
                                    <span
                                        key={area}
                                        style={{
                                            fontFamily: "var(--font-body)",
                                            fontSize: "0.75rem",
                                            fontWeight: 500,
                                            color: "#5B7B6F",
                                            backgroundColor: "rgba(91, 123, 111, 0.08)",
                                            padding: "6px 14px",
                                            borderRadius: "50px",
                                            letterSpacing: "0.02em",
                                        }}
                                    >
                                        {area}
                                    </span>
                                ))}
                            </div>
                        </div>
                    ))}
                </div>
            </div>

        </section>
    );
}
