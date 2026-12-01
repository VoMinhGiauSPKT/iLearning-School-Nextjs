import Reveal from "@/components/ui/reveal";
import { BannerData } from "@/types/landing";
import styles from "./index.module.scss";

interface BannerSectionProps {
    banner: BannerData;
}

export default function BannerSection({ banner }: BannerSectionProps) {
    if (!banner) return null;

    return (
        <section id="gioi-thieu" className={styles.bannerSection}>
            <div className={styles.container}>
                <Reveal>
                    <div className={styles.bannerCard}>
                        <div className={styles.content}>
                            <h2 className={styles.title}>{banner.title}</h2>
                            <p className={styles.description}>{banner.description}</p>
                        </div>
                    </div>
                </Reveal>
            </div>
        </section>
    );
}
