// FAQ item – React
// Read it in four zones: STRUCTURE · STYLES · DATA · STATE
// Figma: Components → FAQ item (State=Closed / State=Open)

import { useState } from "react";
import "./faq-item.css"; // STYLES live in another file

// DATA: what comes from outside (Figma: component properties Question, Answer)
type FaqProps = {
    question: string;
    answer: string;
};

export function FaqItem({ question, answer }: FaqProps) {
    // STATE: what changes while you use it (Figma: variants Closed / Open)
    const [open, setOpen] = useState(false);

    // STRUCTURE: the tags inside return ( … )
    return (
        <div className="faq-item">
            <button
                className="faq-question"
                aria-expanded={open}
                onClick={() => setOpen(!open)}
            >
                {question}
                <span className="faq-icon" aria-hidden="true">
                    {open ? "–" : "+"}
                </span>
            </button>

            {open && <p className="faq-answer">{answer}</p>}
        </div>
    );
}
