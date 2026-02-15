"use client";

export default function Footer() {
    const currentYear = new Date().getFullYear();

    return (
        <footer
            style={{
                backgroundColor: "#2D3B36",
                padding: "64px 24px 32px",
            }}
        >
            <div style={{ maxWidth: "1100px", margin: "0 auto" }}>
                {/* Main Footer Content */}
                <div
                    style={{
                        display: "grid",
                        gridTemplateColumns: "2fr 1fr 1fr 1fr",
                        gap: "48px",
                        marginBottom: "48px",
                    }}
                    className="footer-grid"
                >
                    {/* Brand Column */}
                    <div>
                        <h3
                            style={{
                                fontFamily: "var(--font-heading)",
                                fontSize: "1.5rem",
                                fontWeight: 600,
                                color: "#FFFFFF",
                                marginBottom: "8px",
                            }}
                        >
                            Dr. Maya Reynolds
                        </h3>
                        <p
                            style={{
                                fontFamily: "var(--font-body)",
                                fontSize: "0.8rem",
                                color: "#C4956A",
                                letterSpacing: "0.1em",
                                textTransform: "uppercase",
                                fontWeight: 500,
                                marginBottom: "16px",
                            }}
                        >
                            Licensed Clinical Psychologist
                        </p>
                        <p
                            style={{
                                fontFamily: "var(--font-body)",
                                fontSize: "0.9rem",
                                color: "rgba(255, 255, 255, 0.5)",
                                lineHeight: 1.7,
                                maxWidth: "300px",
                                fontWeight: 300,
                            }}
                        >
                            Providing compassionate, evidence-based therapy for adults in
                            Santa Monica and throughout California.
                        </p>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h4
                            style={{
                                fontFamily: "var(--font-body)",
                                fontSize: "0.8rem",
                                fontWeight: 600,
                                color: "#C4956A",
                                letterSpacing: "0.15em",
                                textTransform: "uppercase",
                                marginBottom: "20px",
                            }}
                        >
                            Quick Links
                        </h4>
                        <nav style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
                            {["About", "Services", "Office", "FAQs"].map((link) => (
                                <a
                                    key={link}
                                    href={`#${link.toLowerCase()}`}
                                    style={{
                                        textDecoration: "none",
                                        fontFamily: "var(--font-body)",
                                        fontSize: "0.9rem",
                                        color: "rgba(255, 255, 255, 0.5)",
                                        transition: "color 0.3s ease",
                                        fontWeight: 300,
                                    }}
                                    onMouseEnter={(e) => {
                                        (e.target as HTMLElement).style.color = "#FFFFFF";
                                    }}
                                    onMouseLeave={(e) => {
                                        (e.target as HTMLElement).style.color = "rgba(255, 255, 255, 0.5)";
                                    }}
                                >
                                    {link}
                                </a>
                            ))}
                        </nav>
                    </div>

                    {/* Services */}
                    <div>
                        <h4
                            style={{
                                fontFamily: "var(--font-body)",
                                fontSize: "0.8rem",
                                fontWeight: 600,
                                color: "#C4956A",
                                letterSpacing: "0.15em",
                                textTransform: "uppercase",
                                marginBottom: "20px",
                            }}
                        >
                            Services
                        </h4>
                        <nav style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
                            {["Anxiety Therapy", "Trauma Counseling", "Burnout Therapy", "EMDR"].map(
                                (link) => (
                                    <a
                                        key={link}
                                        href="#services"
                                        style={{
                                            textDecoration: "none",
                                            fontFamily: "var(--font-body)",
                                            fontSize: "0.9rem",
                                            color: "rgba(255, 255, 255, 0.5)",
                                            transition: "color 0.3s ease",
                                            fontWeight: 300,
                                        }}
                                        onMouseEnter={(e) => {
                                            (e.target as HTMLElement).style.color = "#FFFFFF";
                                        }}
                                        onMouseLeave={(e) => {
                                            (e.target as HTMLElement).style.color = "rgba(255, 255, 255, 0.5)";
                                        }}
                                    >
                                        {link}
                                    </a>
                                )
                            )}
                        </nav>
                    </div>

                    {/* Contact */}
                    <div>
                        <h4
                            style={{
                                fontFamily: "var(--font-body)",
                                fontSize: "0.8rem",
                                fontWeight: 600,
                                color: "#C4956A",
                                letterSpacing: "0.15em",
                                textTransform: "uppercase",
                                marginBottom: "20px",
                            }}
                        >
                            Contact
                        </h4>
                        <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
                            <a
                                href="tel:+13105551234"
                                style={{
                                    textDecoration: "none",
                                    fontFamily: "var(--font-body)",
                                    fontSize: "0.9rem",
                                    color: "rgba(255, 255, 255, 0.5)",
                                    transition: "color 0.3s ease",
                                    fontWeight: 300,
                                    display: "flex",
                                    alignItems: "center",
                                    gap: "8px",
                                }}
                                onMouseEnter={(e) => {
                                    (e.currentTarget as HTMLElement).style.color = "#FFFFFF";
                                }}
                                onMouseLeave={(e) => {
                                    (e.currentTarget as HTMLElement).style.color = "rgba(255, 255, 255, 0.5)";
                                }}
                            >
                                <svg
                                    width="14"
                                    height="14"
                                    viewBox="0 0 24 24"
                                    fill="none"
                                    stroke="currentColor"
                                    strokeWidth="2"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                >
                                    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.362 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.908.339 1.85.574 2.81.7A2 2 0 0 1 22 16.92z" />
                                </svg>
                                (310) 555-1234
                            </a>
                            <a
                                href="mailto:dr.reynolds@example.com"
                                style={{
                                    textDecoration: "none",
                                    fontFamily: "var(--font-body)",
                                    fontSize: "0.9rem",
                                    color: "rgba(255, 255, 255, 0.5)",
                                    transition: "color 0.3s ease",
                                    fontWeight: 300,
                                    display: "flex",
                                    alignItems: "center",
                                    gap: "8px",
                                }}
                                onMouseEnter={(e) => {
                                    (e.currentTarget as HTMLElement).style.color = "#FFFFFF";
                                }}
                                onMouseLeave={(e) => {
                                    (e.currentTarget as HTMLElement).style.color = "rgba(255, 255, 255, 0.5)";
                                }}
                            >
                                <svg
                                    width="14"
                                    height="14"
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
                                dr.reynolds@example.com
                            </a>
                            <p
                                style={{
                                    fontFamily: "var(--font-body)",
                                    fontSize: "0.9rem",
                                    color: "rgba(255, 255, 255, 0.5)",
                                    fontWeight: 300,
                                    display: "flex",
                                    alignItems: "flex-start",
                                    gap: "8px",
                                }}
                            >
                                <svg
                                    width="14"
                                    height="14"
                                    viewBox="0 0 24 24"
                                    fill="none"
                                    stroke="currentColor"
                                    strokeWidth="2"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    style={{ flexShrink: 0, marginTop: "4px" }}
                                >
                                    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                                    <circle cx="12" cy="10" r="3" />
                                </svg>
                                1234 Ocean Ave, Suite 300
                                <br />
                                Santa Monica, CA 90401
                            </p>
                        </div>
                    </div>
                </div>

                {/* Divider */}
                <div
                    style={{
                        height: "1px",
                        backgroundColor: "rgba(255, 255, 255, 0.08)",
                        marginBottom: "24px",
                    }}
                />

                {/* Bottom Bar */}
                <div
                    style={{
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "center",
                        flexWrap: "wrap",
                        gap: "12px",
                    }}
                >
                    <p
                        style={{
                            fontFamily: "var(--font-body)",
                            fontSize: "0.8rem",
                            color: "rgba(255, 255, 255, 0.35)",
                            fontWeight: 300,
                        }}
                    >
                        © {currentYear} Dr. Maya Reynolds, PsyD. All rights reserved.
                    </p>
                    <div style={{ display: "flex", gap: "20px" }}>
                        {["Privacy Policy", "Terms of Service"].map((link) => (
                            <a
                                key={link}
                                href="#"
                                style={{
                                    textDecoration: "none",
                                    fontFamily: "var(--font-body)",
                                    fontSize: "0.8rem",
                                    color: "rgba(255, 255, 255, 0.35)",
                                    transition: "color 0.3s ease",
                                    fontWeight: 300,
                                }}
                                onMouseEnter={(e) => {
                                    (e.target as HTMLElement).style.color = "rgba(255, 255, 255, 0.7)";
                                }}
                                onMouseLeave={(e) => {
                                    (e.target as HTMLElement).style.color = "rgba(255, 255, 255, 0.35)";
                                }}
                            >
                                {link}
                            </a>
                        ))}
                    </div>
                </div>
            </div>

        </footer>
    );
}
