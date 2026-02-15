"use client";

import Image from "next/image";

export default function OurOffice() {
    return (
        <section
            id="office"
            style={{
                padding: "100px 24px",
                backgroundColor: "#FAF8F5",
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
                        Visit Us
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
                        A Calm Space for Healing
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
                        My office in Santa Monica is designed to feel like a sanctuary — warm,
                        inviting, and completely private. From the moment you step in, you&apos;ll
                        know this is your space.
                    </p>
                </div>

                {/* Image Grid */}
                <div
                    style={{
                        display: "grid",
                        gridTemplateColumns: "2fr 1fr",
                        gridTemplateRows: "280px 280px",
                        gap: "20px",
                        marginBottom: "64px",
                    }}
                    className="office-grid"
                >
                    {/* Large image */}
                    <div
                        style={{
                            position: "relative",
                            borderRadius: "16px",
                            overflow: "hidden",
                            gridRow: "1 / 3",
                            backgroundColor: "#E8E2DB",
                        }}
                    >
                        <Image
                            src="https://images.unsplash.com/photo-1497366216548-37526070297c?w=1200&q=80"
                            alt="Therapy office - warm and inviting space in Santa Monica"
                            fill
                            style={{ objectFit: "cover" }}
                            sizes="(max-width: 768px) 100vw, 66vw"
                        />
                    </div>

                    {/* Smaller images */}
                    <div
                        style={{
                            position: "relative",
                            borderRadius: "16px",
                            overflow: "hidden",
                            backgroundColor: "#E8E2DB",
                        }}
                    >
                        <Image
                            src="https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=600&q=80"
                            alt="Comfortable seating area in therapy office"
                            fill
                            style={{ objectFit: "cover" }}
                            sizes="(max-width: 768px) 100vw, 33vw"
                        />
                    </div>
                    <div
                        style={{
                            position: "relative",
                            borderRadius: "16px",
                            overflow: "hidden",
                            backgroundColor: "#E8E2DB",
                        }}
                    >
                        <Image
                            src="https://images.unsplash.com/photo-1416339306562-f3d12fefd36f?w=600&q=80"
                            alt="Calming details in therapy office"
                            fill
                            style={{ objectFit: "cover" }}
                            sizes="(max-width: 768px) 100vw, 33vw"
                        />
                    </div>
                </div>

                {/* Office Info Cards */}
                <div
                    style={{
                        display: "grid",
                        gridTemplateColumns: "repeat(3, 1fr)",
                        gap: "24px",
                    }}
                    className="office-info-grid"
                >
                    {/* Location */}
                    <div
                        style={{
                            backgroundColor: "#FFFFFF",
                            borderRadius: "16px",
                            padding: "32px",
                            textAlign: "center",
                            border: "1px solid rgba(143, 168, 155, 0.12)",
                        }}
                    >
                        <div
                            style={{
                                width: "56px",
                                height: "56px",
                                borderRadius: "50%",
                                backgroundColor: "rgba(91, 123, 111, 0.08)",
                                display: "flex",
                                alignItems: "center",
                                justifyContent: "center",
                                margin: "0 auto 16px",
                            }}
                        >
                            <svg
                                width="24"
                                height="24"
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="#5B7B6F"
                                strokeWidth="1.5"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                            >
                                <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                                <circle cx="12" cy="10" r="3" />
                            </svg>
                        </div>
                        <h3
                            style={{
                                fontFamily: "var(--font-heading)",
                                fontSize: "1.2rem",
                                fontWeight: 600,
                                color: "#2D3B36",
                                marginBottom: "8px",
                            }}
                        >
                            Location
                        </h3>
                        <p
                            style={{
                                fontFamily: "var(--font-body)",
                                fontSize: "0.9rem",
                                color: "#5B7B6F",
                                lineHeight: 1.6,
                            }}
                        >
                            1234 Ocean Avenue, Suite 300
                            <br />
                            Santa Monica, CA 90401
                        </p>
                    </div>

                    {/* Hours */}
                    <div
                        style={{
                            backgroundColor: "#FFFFFF",
                            borderRadius: "16px",
                            padding: "32px",
                            textAlign: "center",
                            border: "1px solid rgba(143, 168, 155, 0.12)",
                        }}
                    >
                        <div
                            style={{
                                width: "56px",
                                height: "56px",
                                borderRadius: "50%",
                                backgroundColor: "rgba(91, 123, 111, 0.08)",
                                display: "flex",
                                alignItems: "center",
                                justifyContent: "center",
                                margin: "0 auto 16px",
                            }}
                        >
                            <svg
                                width="24"
                                height="24"
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="#5B7B6F"
                                strokeWidth="1.5"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                            >
                                <circle cx="12" cy="12" r="10" />
                                <polyline points="12 6 12 12 16 14" />
                            </svg>
                        </div>
                        <h3
                            style={{
                                fontFamily: "var(--font-heading)",
                                fontSize: "1.2rem",
                                fontWeight: 600,
                                color: "#2D3B36",
                                marginBottom: "8px",
                            }}
                        >
                            Office Hours
                        </h3>
                        <p
                            style={{
                                fontFamily: "var(--font-body)",
                                fontSize: "0.9rem",
                                color: "#5B7B6F",
                                lineHeight: 1.6,
                            }}
                        >
                            Monday – Friday: 9am – 6pm
                            <br />
                            Telehealth available evenings
                        </p>
                    </div>

                    {/* Session Types */}
                    <div
                        style={{
                            backgroundColor: "#FFFFFF",
                            borderRadius: "16px",
                            padding: "32px",
                            textAlign: "center",
                            border: "1px solid rgba(143, 168, 155, 0.12)",
                        }}
                    >
                        <div
                            style={{
                                width: "56px",
                                height: "56px",
                                borderRadius: "50%",
                                backgroundColor: "rgba(91, 123, 111, 0.08)",
                                display: "flex",
                                alignItems: "center",
                                justifyContent: "center",
                                margin: "0 auto 16px",
                            }}
                        >
                            <svg
                                width="24"
                                height="24"
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="#5B7B6F"
                                strokeWidth="1.5"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                            >
                                <rect x="2" y="3" width="20" height="14" rx="2" ry="2" />
                                <line x1="8" y1="21" x2="16" y2="21" />
                                <line x1="12" y1="17" x2="12" y2="21" />
                            </svg>
                        </div>
                        <h3
                            style={{
                                fontFamily: "var(--font-heading)",
                                fontSize: "1.2rem",
                                fontWeight: 600,
                                color: "#2D3B36",
                                marginBottom: "8px",
                            }}
                        >
                            Session Options
                        </h3>
                        <p
                            style={{
                                fontFamily: "var(--font-body)",
                                fontSize: "0.9rem",
                                color: "#5B7B6F",
                                lineHeight: 1.6,
                            }}
                        >
                            In-Person & Telehealth
                            <br />
                            Available throughout California
                        </p>
                    </div>
                </div>
            </div>

        </section>
    );
}
