"use client";

export default function Testimonials() {
    const testimonials = [
        {
            quote:
                "Working with Dr. Reynolds has been transformative. She helped me understand my anxiety in a way no one else had before. I finally feel like I have the tools to manage it, instead of it managing me.",
            name: "Sarah M.",
            role: "Anxiety Therapy Client",
            initials: "SM",
        },
        {
            quote:
                "After years of carrying the weight of past trauma, Dr. Reynolds helped me process and heal through EMDR. Her approach was gentle yet effective, and I could feel the shift happening session by session.",
            name: "James R.",
            role: "Trauma Counseling Client",
            initials: "JR",
        },
        {
            quote:
                "As a founder, I thought burnout was just part of the deal. Dr. Reynolds helped me see that I could be ambitious without sacrificing my wellbeing. She truly gets the entrepreneurial mindset.",
            name: "Priya K.",
            role: "Burnout Therapy Client",
            initials: "PK",
        },
    ];

    return (
        <section
            style={{
                padding: "100px 24px",
                backgroundColor: "#2D3B36",
                position: "relative",
                overflow: "hidden",
            }}
        >
            {/* Decorative elements */}
            <div
                style={{
                    position: "absolute",
                    top: "10%",
                    right: "-5%",
                    width: "300px",
                    height: "300px",
                    borderRadius: "50%",
                    background: "radial-gradient(circle, rgba(196, 149, 106, 0.1) 0%, transparent 70%)",
                    pointerEvents: "none",
                }}
            />

            <div style={{ maxWidth: "1100px", margin: "0 auto", position: "relative", zIndex: 1 }}>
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
                        Client Stories
                    </p>
                    <h2
                        style={{
                            fontFamily: "var(--font-heading)",
                            fontSize: "clamp(2rem, 3.5vw, 2.75rem)",
                            fontWeight: 600,
                            color: "#FFFFFF",
                            lineHeight: 1.2,
                            marginBottom: "16px",
                            letterSpacing: "-0.02em",
                        }}
                    >
                        What My Clients Say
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

                {/* Testimonials Grid */}
                <div
                    style={{
                        display: "grid",
                        gridTemplateColumns: "repeat(3, 1fr)",
                        gap: "32px",
                    }}
                    className="testimonials-grid"
                >
                    {testimonials.map((testimonial) => (
                        <div
                            key={testimonial.name}
                            style={{
                                backgroundColor: "rgba(255, 255, 255, 0.05)",
                                borderRadius: "20px",
                                padding: "40px 32px",
                                border: "1px solid rgba(255, 255, 255, 0.08)",
                                transition: "all 0.4s ease",
                            }}
                            onMouseEnter={(e) => {
                                const el = e.currentTarget;
                                el.style.backgroundColor = "rgba(255, 255, 255, 0.08)";
                                el.style.transform = "translateY(-4px)";
                            }}
                            onMouseLeave={(e) => {
                                const el = e.currentTarget;
                                el.style.backgroundColor = "rgba(255, 255, 255, 0.05)";
                                el.style.transform = "translateY(0)";
                            }}
                        >
                            {/* Quote mark */}
                            <svg
                                width="36"
                                height="36"
                                viewBox="0 0 24 24"
                                fill="rgba(196, 149, 106, 0.3)"
                                style={{ marginBottom: "20px" }}
                            >
                                <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10H14.017zM0 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151C7.546 6.068 5.983 8.789 5.983 11H10v10H0z" />
                            </svg>

                            <p
                                style={{
                                    fontFamily: "var(--font-body)",
                                    fontSize: "1rem",
                                    color: "rgba(255, 255, 255, 0.8)",
                                    lineHeight: 1.8,
                                    marginBottom: "28px",
                                    fontWeight: 300,
                                    fontStyle: "italic",
                                }}
                            >
                                &ldquo;{testimonial.quote}&rdquo;
                            </p>

                            {/* Author */}
                            <div style={{ display: "flex", alignItems: "center", gap: "14px" }}>
                                <div
                                    style={{
                                        width: "44px",
                                        height: "44px",
                                        borderRadius: "50%",
                                        backgroundColor: "rgba(196, 149, 106, 0.2)",
                                        display: "flex",
                                        alignItems: "center",
                                        justifyContent: "center",
                                    }}
                                >
                                    <span
                                        style={{
                                            fontFamily: "var(--font-heading)",
                                            fontSize: "0.9rem",
                                            fontWeight: 600,
                                            color: "#C4956A",
                                        }}
                                    >
                                        {testimonial.initials}
                                    </span>
                                </div>
                                <div>
                                    <p
                                        style={{
                                            fontFamily: "var(--font-body)",
                                            fontSize: "0.95rem",
                                            fontWeight: 600,
                                            color: "#FFFFFF",
                                        }}
                                    >
                                        {testimonial.name}
                                    </p>
                                    <p
                                        style={{
                                            fontFamily: "var(--font-body)",
                                            fontSize: "0.8rem",
                                            color: "rgba(255, 255, 255, 0.5)",
                                            fontWeight: 400,
                                        }}
                                    >
                                        {testimonial.role}
                                    </p>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

        </section>
    );
}
