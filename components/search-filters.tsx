
"use client";

import { RotateCcw } from "lucide-react";
import type { Course } from "@/lib/mock-data";
import { ClearFiltersButton } from "@/components/buttons";
import {
  ALL_FILTER_VALUE,
  PAPER_EXAM_TYPES,
  SEMESTERS,
  SORT_OPTIONS
} from "@/lib/question-bank-options";

import {
  SearchableSelect,
  type SelectOption
} from "./searchable-select";

import styles from "./search-filters.module.css";

type Props = {
  course: string;
  setCourse: (value: string) => void;

  exam: string;
  setExam: (value: string) => void;

  semester: string;
  setSemester: (value: string) => void;

  sort: string;
  setSort: (value: string) => void;

  courses: Course[];
  onClear: () => void;
};

export function SearchFilters(props: Props) {
  const courseOptions: SelectOption[] = [
    {
      value: ALL_FILTER_VALUE,
      label: "All courses"
    },
    ...props.courses.map(course => ({
      value: course.code,
      label: course.code,
      searchText: course.name
    }))
  ];

  const examOptions: SelectOption[] = [
    {
      value: ALL_FILTER_VALUE,
      label: "All exams"
    },
    ...PAPER_EXAM_TYPES.map(examType => ({
      value: examType,
      label: examType
    }))
  ];

  const semesterOptions: SelectOption[] = [
    {
      value: ALL_FILTER_VALUE,
      label: "All semesters"
    },
    ...SEMESTERS.map(value => ({
      value: String(value),
      label: String(value)
    }))
  ];

  const sortOptions: SelectOption[] = SORT_OPTIONS.map(option => ({
    value: option.value,
    label: option.label
  }));

  return (
    <div className={styles.row}>
      <label>
        <span>COURSE</span>
        <SearchableSelect
          value={props.course}
          onChange={props.setCourse}
          options={courseOptions}
          searchPlaceholder="Search courses..."
        />
      </label>

      <label>
        <span>EXAM TYPE</span>
        <SearchableSelect
          value={props.exam}
          onChange={props.setExam}
          options={examOptions}
          searchPlaceholder="Search exam types..."
        />
      </label>

      <label>
        <span>SEMESTER</span>
        <SearchableSelect
          value={props.semester}
          onChange={props.setSemester}
          options={semesterOptions}
          searchPlaceholder="Search semesters..."
        />
      </label>

      <label>
        <span>SORT BY</span>
        <SearchableSelect
          value={props.sort}
          onChange={props.setSort}
          options={sortOptions}
          searchPlaceholder="Search sorting options..."
        />
      </label>

      <ClearFiltersButton onClick={props.onClear}>
        <RotateCcw size={13} /> CLEAR
      </ClearFiltersButton>
    </div>
  );
}
