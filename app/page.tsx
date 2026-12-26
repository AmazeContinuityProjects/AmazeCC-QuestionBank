"use client";

import { useMemo, useState } from "react";

import { PageBackground } from "@/components/page-background";
import { HeroSection } from "@/components/hero-section";
import { PaperLibrary } from "@/components/paper-library";
import { ContributeBand } from "@/components/contribute-band";
import { papers, courses } from "@/lib/mock-data";
import {
  ALL_FILTER_VALUE,
  DEFAULT_SORT_OPTION
} from "@/lib/question-bank-options";

export default function HomePage() {
  const [search, setSearch] = useState("");
  const [course, setCourse] = useState<string>(ALL_FILTER_VALUE);
  const [exam, setExam] = useState<string>(ALL_FILTER_VALUE);
  const [semester, setSemester] = useState<string>(ALL_FILTER_VALUE);
  const [sort, setSort] = useState<string>(DEFAULT_SORT_OPTION);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();

    return papers
      .filter(paper => {
        const matchesText =
          !q ||
          [
            paper.title,
            paper.course.code,
            paper.course.name,
            paper.examType,
            paper.year.toString()
          ]
            .join(" ")
            .toLowerCase()
            .includes(q);

        return (
          matchesText &&
          (course === ALL_FILTER_VALUE || paper.course.code === course) &&
          (exam === ALL_FILTER_VALUE || paper.examType === exam) &&
          (semester === ALL_FILTER_VALUE || paper.semester === semester)
        );
      })
      .sort((a, b) =>
        sort === DEFAULT_SORT_OPTION
          ? b.year - a.year
          : a.course.code.localeCompare(b.course.code)
      );
  }, [search, course, exam, semester, sort]);

  function clearFilters() {
    setSearch("");
    setCourse(ALL_FILTER_VALUE);
    setExam(ALL_FILTER_VALUE);
    setSemester(ALL_FILTER_VALUE);
    setSort(DEFAULT_SORT_OPTION);
  }

  return (
    <PageBackground>
      <HeroSection />
      <PaperLibrary
        search={search}
        setSearch={setSearch}
        course={course}
        setCourse={setCourse}
        exam={exam}
        setExam={setExam}
        semester={semester}
        setSemester={setSemester}
        sort={sort}
        setSort={setSort}
        courses={courses}
        filtered={filtered}
        onClear={clearFilters}
      />
      <ContributeBand />
    </PageBackground>
  );
}