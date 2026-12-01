import { PartnersSectionData } from "@/types/landing";
import SectionHeader from "@/components/ui/section-header";
import Reveal from "@/components/ui/reveal";
import PartnerSlider from "./partner-slider/index";
import styles from "./index.module.scss";

interface PartnersSectionProps {
    data: PartnersSectionData;
}

export default function PartnersSection({ data }: PartnersSectionProps) {
    return (
        <section id="doi-tac" className={styles.partnersSection}>
            <div className={styles.container}>
                <Reveal>
                    <SectionHeader
                        subtitle={data?.subtitle || "Khách hàng và"}
                        title={data?.title || "Đối tác của UI8"}
                    />
                </Reveal>

                <Reveal delay={120}>
                    <PartnerSlider partners={data?.partners || []} />
                </Reveal>
            </div>
        </section>
    );
}
