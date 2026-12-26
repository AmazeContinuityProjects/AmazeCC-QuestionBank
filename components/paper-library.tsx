"use client";

import { BookOpen, Search, SlidersHorizontal } from "lucide-react";
import { Eyebrow } from "@/components/eyebrow";
import { PaperCard } from "@/components/paper-card";
import { SearchFilters } from "@/components/search-filters";
import { TextButton } from "@/components/buttons";
import { EmptyState } from "@/components/empty-state";
import type { Course, Paper } from "@/lib/mock-data";
import styles from "./paper-library.module.css";

type Props = {
  search: string;
  setSearch: (value: string) => void;
  course: string;
  setCourse: (value: string) => void;
  exam: string;
  setExam: (value: string) => void;
  semester: string;
  setSemester: (value: string) => void;
  sort: string;
  setSort: (value: string) => void;
  courses: Course[];
  filtered: Paper[];
  onClear: () => void;
};

export function PaperLibrary(props: Props) {
  return (
    <section className={styles.library} id="library">
      <div className={styles.heading}>
        <div>
          <h2>
            Find your <em>paper...</em>
          </h2>
        </div>

        <p>
          Search by course code, subject, exam type or academic
          year. Use filters to narrow it down.
        </p>
      </div>

      
      <div className={styles.searchbar}>
        <div className={styles.searchIcon}>
          <Search size={19} strokeWidth={2} />
        </div>

        <div className={styles.searchInput}>
          <span className={styles.searchLabel}>SEARCH THE COLLECTION</span>

          <input
            value={props.search}
            onChange={e => props.setSearch(e.target.value)}
            placeholder="Course code, subject, exam..."
            aria-label="Search papers"
          />
        </div>
      </div>

      <SearchFilters
        course={props.course}
        setCourse={props.setCourse}
        exam={props.exam}
        setExam={props.setExam}
        semester={props.semester}
        setSemester={props.setSemester}
        sort={props.sort}
        setSort={props.setSort}
        courses={props.courses}
        onClear={props.onClear}
      />


        <div className={styles.results}>
          <span>
            <SlidersHorizontal size={14} />
            SHOWING <b>{props.filtered.length}</b> PAPERS
          </span>

          <span>LINKS OPEN IN A NEW TAB ↗</span>
        </div>

        {props.filtered.length > 0 ? (
          <div className={styles.grid}>
            {props.filtered.map(paper => (
              <PaperCard key={paper.id} paper={paper} />
            ))}
          </div>
        ) : (
          <EmptyState
            icon={<BookOpen size={28} />}
            title="No papers match those filters."
            description="Try another course code or clear a filter."
            action={
              <TextButton onClick={props.onClear}>
                Clear all filters ↗
              </TextButton>
            }
          />
        )}

    </section>
  );
}
