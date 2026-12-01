"use client";

import { useEffect, useRef, useState, ReactNode, CSSProperties } from "react";
import styles from "./index.module.scss";

let fontsReadyPromise: Promise<void> | null = null;

function waitForFonts(): Promise<void> {
    if (typeof document === "undefined" || !document.fonts?.ready) {
        return Promise.resolve();
    }
    if (!fontsReadyPromise) {
        fontsReadyPromise = Promise.race([
            document.fonts.ready.then(() => undefined),
            new Promise<void>((resolve) => setTimeout(resolve, 200)),
        ]);
    }
    return fontsReadyPromise;
}

interface RevealProps {
    children: ReactNode;
    delay?: number;
    className?: string;
}

export default function Reveal({ children, delay = 0, className = "" }: RevealProps) {
    const outerRef = useRef<HTMLDivElement>(null);
    const innerRef = useRef<HTMLDivElement>(null);
    const [isVisible, setIsVisible] = useState(false);
    const [isSettled, setIsSettled] = useState(false);

    useEffect(() => {
        let cancelled = false;
        const el = outerRef.current;
        if (!el) return;

        const rect = el.getBoundingClientRect();
        const viewportHeight = window.innerHeight || document.documentElement.clientHeight;

        if (rect.top <= viewportHeight - 60) {
            waitForFonts().then(() => {
                if (!cancelled) setIsVisible(true);
            });

            return () => {
                cancelled = true;
            };
        }

        const reveal = () => {
            if (!cancelled) setIsVisible(true);
        };

        const observer = new IntersectionObserver(
            (entries) => {
                const entry = entries[0];
                if (entry && entry.isIntersecting) {
                    observer.disconnect();
                    window.removeEventListener("scroll", onScrollCheck);
                    reveal();
                }
            },
            { threshold: 0, rootMargin: "0px 0px -60px 0px" }
        );

        const onScrollCheck = () => {
            const currentRect = el.getBoundingClientRect();
            const vh = window.innerHeight || document.documentElement.clientHeight;
            const atPageBottom = vh + window.scrollY >= document.documentElement.scrollHeight - 24;
            if (currentRect.top <= vh - 60 || (atPageBottom && currentRect.top < vh)) {
                observer.disconnect();
                window.removeEventListener("scroll", onScrollCheck);
                reveal();
            }
        };

        observer.observe(el);
        window.addEventListener("scroll", onScrollCheck, { passive: true });

        return () => {
            cancelled = true;
            observer.disconnect();
            window.removeEventListener("scroll", onScrollCheck);
        };
    }, []);

    return (
        <div
            ref={outerRef}
            className={`${styles.reveal} ${className}`.trim()}
        >
            <div
                ref={innerRef}
                data-reveal-offset={!isVisible ? "50" : undefined}
                onAnimationEnd={(e) => {
                    if (e.target === innerRef.current && isVisible) {
                        setIsSettled(true);
                    }
                }}
                className={`${styles.revealInner} ${isVisible ? styles.visible : ""} ${isSettled ? styles.settled : ""}`.trim()}
                style={delay > 0 ? ({ animationDelay: `${delay}ms` } as CSSProperties) : undefined}
            >
                {children}
            </div>
        </div>
    );
}
