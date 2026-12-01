"use client";

import { useState } from "react";
import Reveal from "@/components/ui/reveal";
import CourseItem from "../course-item/index";
import { CourseItem as CourseItemType, CoursesSectionData } from "@/types/landing";
import styles from "./index.module.scss";

interface CourseListProps {
    courses: CourseItemType[];
    curriculum: CoursesSectionData["curriculum"];
    allCoursesLabel?: string;
}

export default function CourseList({
    courses,
    curriculum,
    allCoursesLabel = "Tất cả khoá học",
}: CourseListProps) {
    const [showAll, setShowAll] = useState(false);

    if (!courses.length) return null;

    const displayedCourses = showAll ? courses : courses.slice(0, 5);
    const hasMore = courses.length > 5;

    return (
        <>
            <div className={styles.courseList}>
                {displayedCourses.map((course, index) => (
                    <Reveal key={course.id} delay={index === 0 ? 80 : 0}>
                        <CourseItem
                            course={course}
                            curriculum={curriculum}
                            defaultOpen={index === 0}
                        />
                    </Reveal>
                ))}
            </div>

            {hasMore && !showAll && (
                <div className={styles.allCoursesWrap}>
                    <button
                        type="button"
                        onClick={() => setShowAll(true)}
                        className={styles.allCoursesBtn}
                    >
                        {allCoursesLabel}
                    </button>
                </div>
            )}
        </>
    );
}
