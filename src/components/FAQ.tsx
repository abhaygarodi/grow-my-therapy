"use client";

import { useState } from "react";

export default function FAQ() {
    const [openIndex, setOpenIndex] = useState<number | null>(null);

    const faqs = [
        {
            question: "What can I expect during my first session?",
            answer:
                "Your first session is a chance for us to get to know each other. We'll discuss what brought you to therapy, your goals, and your history. I'll explain my approach and together we'll create a plan that feels right for you. There's no pressure — it's simply a conversation to see if we're a good fit.",
        },
        {
            question: "Do you offer telehealth / online therapy sessions?",
            answer:
                "Yes! I offer both in-person sessions at my Santa Monica office and secure video sessions for clients throughout California. Telehealth is a great option if you have a busy schedule, prefer the comfort of home, or live outside the Santa Monica area.",
        },
        {
            question: "How much do sessions cost, and do you accept insurance?",
            answer:
                "Individual therapy sessions are $200 per 50-minute session. I am an out-of-network provider, which means I don't bill insurance directly. However, I provide superbills that you can submit to your insurance company for potential reimbursement. I also offer a limited number of sliding scale spots.",
        },
        {
            question: "How long does therapy typically last?",
            answer:
                "The duration of therapy varies depending on your unique needs and goals. Some clients find relief in 8–12 sessions, while others benefit from longer-term work. We'll regularly check in on your progress and adjust our approach as needed. You're always in the driver's seat.",
        },
        {
            question: "What is EMDR and how does it work?",
            answer:
                "EMDR (Eye Movement Desensitization and Reprocessing) is an evidence-based therapy specifically designed for processing traumatic memories. During sessions, I guide you through bilateral stimulation (like eye movements) while you focus on distressing memories. This helps your brain reprocess these experiences so they no longer carry the same emotional charge.",
        },
        {
            question: "What's your cancellation policy?",
            answer:
                "I ask for 24 hours' notice for cancellations or rescheduling. Sessions cancelled or missed with less than 24 hours' notice are subject to the full session fee. I understand that life happens, and I'm happy to be flexible when possible — just communicate with me.",
        },
    ];

    return (
        <section
            id="faq"
            style={{
                padding: "100px 24px",
                backgroundColor: "#FFFFFF",
            }}
        >
            <div style={{ maxWidth: "800px", margin: "0 auto" }}>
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
                        Common Questions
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
                        Frequently Asked Questions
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

                {/* FAQ Accordion */}
                <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
                    {faqs.map((faq, index) => (
                        <div
                            key={index}
                            style={{
                                borderRadius: "12px",
                                border: "1px solid rgba(143, 168, 155, 0.15)",
                                overflow: "hidden",
                                transition: "all 0.3s ease",
                                backgroundColor: openIndex === index ? "#FAF8F5" : "transparent",
                            }}
                        >
                            <button
                                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                                style={{
                                    width: "100%",
                                    display: "flex",
                                    alignItems: "center",
                                    justifyContent: "space-between",
                                    padding: "24px",
                                    background: "none",
                                    border: "none",
                                    cursor: "pointer",
                                    textAlign: "left",
                                    gap: "16px",
                                }}
                            >
                                <span
                                    style={{
                                        fontFamily: "var(--font-body)",
                                        fontSize: "1.05rem",
                                        fontWeight: 500,
                                        color: "#2D3B36",
                                        lineHeight: 1.4,
                                    }}
                                >
                                    {faq.question}
                                </span>
                                <span
                                    style={{
                                        flexShrink: 0,
                                        width: "28px",
                                        height: "28px",
                                        borderRadius: "50%",
                                        backgroundColor: openIndex === index ? "#5B7B6F" : "rgba(91, 123, 111, 0.08)",
                                        display: "flex",
                                        alignItems: "center",
                                        justifyContent: "center",
                                        transition: "all 0.3s ease",
                                    }}
                                >
                                    <svg
                                        width="14"
                                        height="14"
                                        viewBox="0 0 24 24"
                                        fill="none"
                                        stroke={openIndex === index ? "#FFFFFF" : "#5B7B6F"}
                                        strokeWidth="2"
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        style={{
                                            transition: "transform 0.3s ease",
                                            transform: openIndex === index ? "rotate(180deg)" : "rotate(0)",
                                        }}
                                    >
                                        <polyline points="6 9 12 15 18 9" />
                                    </svg>
                                </span>
                            </button>
                            <div
                                style={{
                                    maxHeight: openIndex === index ? "300px" : "0",
                                    overflow: "hidden",
                                    transition: "max-height 0.4s ease",
                                }}
                            >
                                <p
                                    style={{
                                        padding: "0 24px 24px",
                                        fontFamily: "var(--font-body)",
                                        fontSize: "0.95rem",
                                        color: "#5B7B6F",
                                        lineHeight: 1.8,
                                        fontWeight: 300,
                                    }}
                                >
                                    {faq.answer}
                                </p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
