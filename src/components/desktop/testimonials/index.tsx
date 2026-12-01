import { TestimonialsSectionData } from "@/types/landing";
import SectionHeader from "@/components/ui/section-header";
import QuoteIcon from "@/components/ui/quote-icon";
import Reveal from "@/components/ui/reveal";
import styles from "./index.module.scss";

interface TestimonialsSectionProps {
    data: TestimonialsSectionData;
}

export default function TestimonialsSection({ data }: TestimonialsSectionProps) {
    if (!data?.testimonials?.length) return null;

    const displayTestimonials = data.testimonials.slice(0, 3);

    return (
        <section id="goc-hoc-vien" className={styles.testimonialsSection}>
            <div className={styles.container}>
                <Reveal>
                    <SectionHeader subtitle={data.subtitle} title={data.title} />
                </Reveal>

                <div className={styles.grid}>
                    {displayTestimonials.map((item, idx) => (
                        <Reveal key={item.id} delay={idx * 140} className={styles.cardReveal}>
                            <div className={styles.card}>
                                <div className={styles.quoteIconWrap}>
                                    <QuoteIcon className={styles.quoteSvg} />
                                </div>

                                <p className={styles.content}>{item.content}</p>

                                <div className={styles.authorRow}>
                                    <div className={styles.avatar}>
                                        {item.author.avatar ? (
                                            <img src={item.author.avatar} alt={item.author.name} />
                                        ) : null}
                                    </div>
                                    <div className={styles.authorInfo}>
                                        <h4 className={styles.authorName}>{item.author.name}</h4>
                                        <span className={styles.authorLocation}>
                                            {item.author.location}
                                        </span>
                                    </div>
                                </div>
                            </div>
                        </Reveal>
                    ))}
                </div>
            </div>
        </section>
    );
}
