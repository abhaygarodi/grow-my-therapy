"use client";

export default function CTABanner() {
    return (
        <section
            id="contact"
            style={{
                padding: "100px 24px",
                background: "linear-gradient(135deg, #5B7B6F 0%, #4A6A5E 50%, #2D3B36 100%)",
                position: "relative",
                overflow: "hidden",
            }}
        >
            {/* Decorative elements */}
            <div
                style={{
                    position: "absolute",
                    top: "-50px",
                    left: "-50px",
                    width: "200px",
                    height: "200px",
                    borderRadius: "50%",
                    border: "1px solid rgba(196, 149, 106, 0.15)",
                    pointerEvents: "none",
                }}
            />
            <div
                style={{
                    position: "absolute",
                    bottom: "-30px",
                    right: "-30px",
                    width: "300px",
                    height: "300px",
                    borderRadius: "50%",
                    border: "1px solid rgba(196, 149, 106, 0.1)",
                    pointerEvents: "none",
                }}
            />

            <div
                style={{
                    maxWidth: "750px",
                    margin: "0 auto",
                    textAlign: "center",
                    position: "relative",
                    zIndex: 1,
                }}
            >
                <p
                    style={{
                        fontFamily: "var(--font-body)",
                        fontSize: "0.8rem",
                        fontWeight: 600,
                        color: "#C4956A",
                        letterSpacing: "0.2em",
                        textTransform: "uppercase",
                        marginBottom: "16px",
                    }}
                >
                    Take the First Step
                </p>

                <h2
                    style={{
                        fontFamily: "var(--font-heading)",
                        fontSize: "clamp(2rem, 4vw, 3rem)",
                        fontWeight: 600,
                        color: "#FFFFFF",
                        lineHeight: 1.2,
                        marginBottom: "20px",
                        letterSpacing: "-0.02em",
                    }}
                >
                    Ready to Start{" "}
                    <span style={{ color: "#C4956A", fontStyle: "italic" }}>Your Journey?</span>
                </h2>

                <p
                    style={{
                        fontFamily: "var(--font-body)",
                        fontSize: "1.1rem",
                        color: "rgba(255, 255, 255, 0.75)",
                        lineHeight: 1.7,
                        marginBottom: "40px",
                        fontWeight: 300,
                    }}
                >
                    I offer a free 15-minute consultation so we can discuss your needs and
                    see if we&apos;re a good fit. No pressure, no obligation — just a
                    conversation about how therapy could help.
                </p>

                <div
                    className="cta-buttons"
                    style={{
                        display: "flex",
                        gap: "16px",
                        justifyContent: "center",
                        flexWrap: "wrap",
                        marginBottom: "48px",
                    }}
                >
                    <a
                        href="tel:+13105551234"
                        style={{
                            display: "inline-flex",
                            alignItems: "center",
                            gap: "10px",
                            textDecoration: "none",
                            fontFamily: "var(--font-body)",
                            fontSize: "1rem",
                            fontWeight: 600,
                            color: "#2D3B36",
                            backgroundColor: "#C4956A",
                            padding: "16px 36px",
                            borderRadius: "50px",
                            transition: "all 0.3s ease",
                            letterSpacing: "0.02em",
                        }}
                        onMouseEnter={(e) => {
                            const el = e.currentTarget;
                            el.style.backgroundColor = "#D4AB85";
                            el.style.transform = "translateY(-2px)";
                            el.style.boxShadow = "0 8px 30px rgba(196, 149, 106, 0.4)";
                        }}
                        onMouseLeave={(e) => {
                            const el = e.currentTarget;
                            el.style.backgroundColor = "#C4956A";
                            el.style.transform = "translateY(0)";
                            el.style.boxShadow = "none";
                        }}
                    >
                        <svg
                            width="18"
                            height="18"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                        >
                            <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                        </svg>
                        Call (310) 555-1234
                    </a>
                    <a
                        href="mailto:dr.reynolds@example.com"
                        style={{
                            display: "inline-flex",
                            alignItems: "center",
                            gap: "10px",
                            textDecoration: "none",
                            fontFamily: "var(--font-body)",
                            fontSize: "1rem",
                            fontWeight: 500,
                            color: "#FFFFFF",
                            padding: "16px 36px",
                            borderRadius: "50px",
                            border: "1px solid rgba(255, 255, 255, 0.3)",
                            transition: "all 0.3s ease",
                            letterSpacing: "0.02em",
                        }}
                        onMouseEnter={(e) => {
                            const el = e.currentTarget;
                            el.style.borderColor = "rgba(255, 255, 255, 0.6)";
                            el.style.backgroundColor = "rgba(255, 255, 255, 0.08)";
                        }}
                        onMouseLeave={(e) => {
                            const el = e.currentTarget;
                            el.style.borderColor = "rgba(255, 255, 255, 0.3)";
                            el.style.backgroundColor = "transparent";
                        }}
                    >
                        <svg
                            width="18"
                            height="18"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                        >
                            <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                            <polyline points="22,6 12,13 2,6" />
                        </svg>
                        Email Me
                    </a>
                </div>

                {/* Trust indicators */}
                <div
                    className="trust-indicators"
                    style={{
                        display: "flex",
                        justifyContent: "center",
                        gap: "32px",
                        flexWrap: "wrap",
                    }}
                >
                    {["Free 15-Min Consultation", "Confidential & Secure", "Same-Week Availability"].map(
                        (item) => (
                            <div
                                key={item}
                                style={{
                                    display: "flex",
                                    alignItems: "center",
                                    gap: "8px",
                                }}
                            >
                                <svg
                                    width="16"
                                    height="16"
                                    viewBox="0 0 24 24"
                                    fill="none"
                                    stroke="#C4956A"
                                    strokeWidth="2"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                >
                                    <polyline points="20 6 9 17 4 12" />
                                </svg>
                                <span
                                    style={{
                                        fontFamily: "var(--font-body)",
                                        fontSize: "0.85rem",
                                        color: "rgba(255, 255, 255, 0.6)",
                                        fontWeight: 400,
                                    }}
                                >
                                    {item}
                                </span>
                            </div>
                        )
                    )}
                </div>
            </div>
        </section>
    );
}
