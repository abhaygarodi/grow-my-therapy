"use client";

export default function Hero() {
    return (
        <section
            id="home"
            style={{
                position: "relative",
                minHeight: "100vh",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                background: "linear-gradient(135deg, #2D3B36 0%, #5B7B6F 50%, #4A6A5E 100%)",
                overflow: "hidden",
            }}
        >
            {/* Decorative background elements */}
            <div
                style={{
                    position: "absolute",
                    top: "-20%",
                    right: "-10%",
                    width: "600px",
                    height: "600px",
                    borderRadius: "50%",
                    background: "radial-gradient(circle, rgba(196, 149, 106, 0.15) 0%, transparent 70%)",
                    pointerEvents: "none",
                }}
            />
            <div
                style={{
                    position: "absolute",
                    bottom: "-15%",
                    left: "-5%",
                    width: "400px",
                    height: "400px",
                    borderRadius: "50%",
                    background: "radial-gradient(circle, rgba(143, 168, 155, 0.2) 0%, transparent 70%)",
                    pointerEvents: "none",
                }}
            />

            {/* Subtle pattern overlay */}
            <div
                style={{
                    position: "absolute",
                    inset: 0,
                    backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.03'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
                    pointerEvents: "none",
                }}
            />

            <div
                style={{
                    position: "relative",
                    zIndex: 1,
                    maxWidth: "900px",
                    margin: "0 auto",
                    padding: "120px 24px 80px",
                    textAlign: "center",
                }}
            >
                {/* Decorative line */}
                <div
                    className="animate-fade-in"
                    style={{
                        width: "60px",
                        height: "1px",
                        backgroundColor: "rgba(196, 149, 106, 0.6)",
                        margin: "0 auto 24px",
                    }}
                />

                {/* Tagline */}
                <p
                    className="animate-fade-in"
                    style={{
                        fontFamily: "var(--font-body)",
                        fontSize: "0.875rem",
                        fontWeight: 500,
                        color: "rgba(196, 149, 106, 0.9)",
                        letterSpacing: "0.2em",
                        textTransform: "uppercase",
                        marginBottom: "24px",
                    }}
                >
                    Licensed Clinical Psychologist · Santa Monica, CA
                </p>

                {/* H1 */}
                <h1
                    className="animate-fade-in-up"
                    style={{
                        fontFamily: "var(--font-heading)",
                        fontSize: "clamp(2.5rem, 5vw, 4rem)",
                        fontWeight: 600,
                        color: "#FFFFFF",
                        lineHeight: 1.15,
                        marginBottom: "24px",
                        letterSpacing: "-0.02em",
                    }}
                >
                    Find Clarity, Heal from Trauma,{" "}
                    <span style={{ color: "#C4956A", fontStyle: "italic" }}>
                        and Live with Purpose
                    </span>
                </h1>

                {/* Subtitle */}
                <p
                    className="animate-fade-in-up animation-delay-200"
                    style={{
                        fontFamily: "var(--font-body)",
                        fontSize: "clamp(1rem, 2vw, 1.25rem)",
                        color: "rgba(255, 255, 255, 0.75)",
                        lineHeight: 1.7,
                        maxWidth: "650px",
                        margin: "0 auto 40px",
                        fontWeight: 300,
                    }}
                >
                    Evidence-based therapy for anxiety, trauma, and burnout — because you
                    deserve more than just getting through the day.
                </p>

                {/* CTAs */}
                <div
                    className="animate-fade-in-up animation-delay-400 hero-ctas"
                    style={{
                        display: "flex",
                        gap: "16px",
                        justifyContent: "center",
                        flexWrap: "wrap",
                    }}
                >
                    <a
                        href="#contact"
                        style={{
                            display: "inline-flex",
                            alignItems: "center",
                            gap: "8px",
                            textDecoration: "none",
                            fontFamily: "var(--font-body)",
                            fontSize: "1rem",
                            fontWeight: 600,
                            color: "#FFFFFF",
                            backgroundColor: "#C4956A",
                            padding: "16px 36px",
                            borderRadius: "50px",
                            transition: "all 0.3s ease",
                            letterSpacing: "0.02em",
                        }}
                        onMouseEnter={(e) => {
                            const el = e.currentTarget;
                            el.style.backgroundColor = "#B17F55";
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
                        Schedule a Free Consultation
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
                            <path d="M5 12h14M12 5l7 7-7 7" />
                        </svg>
                    </a>
                    <a
                        href="#services"
                        style={{
                            display: "inline-flex",
                            alignItems: "center",
                            textDecoration: "none",
                            fontFamily: "var(--font-body)",
                            fontSize: "1rem",
                            fontWeight: 500,
                            color: "#FFFFFF",
                            padding: "16px 36px",
                            borderRadius: "50px",
                            border: "1px solid rgba(255, 255, 255, 0.25)",
                            transition: "all 0.3s ease",
                            letterSpacing: "0.02em",
                        }}
                        onMouseEnter={(e) => {
                            const el = e.currentTarget;
                            el.style.borderColor = "rgba(255, 255, 255, 0.5)";
                            el.style.backgroundColor = "rgba(255, 255, 255, 0.08)";
                        }}
                        onMouseLeave={(e) => {
                            const el = e.currentTarget;
                            el.style.borderColor = "rgba(255, 255, 255, 0.25)";
                            el.style.backgroundColor = "transparent";
                        }}
                    >
                        Explore Services
                    </a>
                </div>

                {/* Scroll indicator */}
                <div
                    className="animate-fade-in animation-delay-600"
                    style={{
                        position: "absolute",
                        bottom: "40px",
                        left: "50%",
                        transform: "translateX(-50%)",
                        display: "flex",
                        flexDirection: "column",
                        alignItems: "center",
                        gap: "8px",
                    }}
                >
                    <span
                        style={{
                            fontFamily: "var(--font-body)",
                            fontSize: "0.7rem",
                            color: "rgba(255, 255, 255, 0.4)",
                            letterSpacing: "0.15em",
                            textTransform: "uppercase",
                        }}
                    >
                        Scroll
                    </span>
                    <div
                        style={{
                            width: "1px",
                            height: "40px",
                            background: "linear-gradient(to bottom, rgba(255,255,255,0.4), transparent)",
                        }}
                    />
                </div>
            </div>
        </section>
    );
}
