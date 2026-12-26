"use client";

import { useState } from "react";
import { ArrowUpRight, FileUp, Info } from "lucide-react";
import { courses } from "@/lib/mock-data";
import { GreenBoard } from "@/components/green-board";
import {
  ACADEMIC_YEARS,
  DEFAULT_ACADEMIC_YEAR,
  DEFAULT_EXAM_TYPE,
  DEFAULT_SEMESTER,
  SEMESTERS,
  SUBMISSION_EXAM_TYPES
} from "@/lib/question-bank-options";
import { PrimaryButton } from "@/components/buttons";
import { Eyebrow } from "@/components/eyebrow";
import { FormField } from "@/components/form-field";
import { SubmissionPreview } from "@/components/submission-preview";
import styles from "./submission-workflow.module.css";

export function SubmissionWorkflow() {
  const [course, setCourse] = useState("");
  const [exam, setExam] = useState<string>(DEFAULT_EXAM_TYPE);
  const [semester, setSemester] = useState<string>(DEFAULT_SEMESTER);
  const [year, setYear] = useState<string>(DEFAULT_ACADEMIC_YEAR);
  const [url, setUrl] = useState("");
  const [title, setTitle] = useState("");
  const [note, setNote] = useState("");
  const [showPreview, setShowPreview] = useState(false);
  const [error, setError] = useState("");

  function previewSubmission(event: React.FormEvent) {
    event.preventDefault();

    if (!course || !title.trim() || !url.trim()) {
      setError("Please complete the required fields.");
      return;
    }

    try {
      const parsed = new URL(url);

      if (parsed.protocol !== "https:") {
        setError("Please use a secure HTTPS sharing link.");
        return;
      }
    } catch {
      setError("Enter a valid sharing URL.");
      return;
    }

    setError("");
    setShowPreview(true);
  }

  return (
    <>
      <div className={styles.layout}>
        <GreenBoard className={styles.intro}>
          <Eyebrow tone="section" dot>
            COMMUNITY CONTRIBUTION / 02
          </Eyebrow>

          <h1>
            Share what
            <br />
            you <em>have.</em>
          </h1>

          <p>
            Submit a link to a theory question paper. Add accurate
            course and exam details so other students can find it.
          </p>

          <div className={styles.aside}>
            <Info size={17} />
            <span>
              Use a viewable link from Google Drive, Dropbox,
              OneDrive or another trusted file host. Make sure
              link access is set to Anyone with the link can view.
            </span>
          </div>

          <div className={styles.aside}>
            <FileUp size={17} />
            <span>
              Only theory papers are part of this archive.
              Do not submit lab-only or project-only assessments.
            </span>
          </div>
        </GreenBoard>

        <form className={styles.form} onSubmit={previewSubmission}>
          <div className={styles.formTopline}>
            <span>NEW SUBMISSION</span>
            <span>FIELDS MARKED * ARE REQUIRED</span>
          </div>

          <FormField label="Paper title *">
            <input
              value={title}
              onChange={event => setTitle(event.target.value)}
              placeholder="e.g. CAT-I Question Paper"
            />
          </FormField>

          <FormField label="Course *">
            <select
              value={course}
              onChange={event => setCourse(event.target.value)}
            >
              <option value="">Select a course</option>
              {courses.map(item => (
                <option key={item.code} value={item.code}>
                  {item.code} — {item.name}
                </option>
              ))}
            </select>
          </FormField>

          <div className={styles.row}>
            <FormField label="Exam type *">
              <select
                value={exam}
                onChange={event => setExam(event.target.value)}
              >
                {SUBMISSION_EXAM_TYPES.map(examType => (
                  <option key={examType} value={examType}>
                    {examType}
                  </option>
                ))}
              </select>
            </FormField>

            <FormField label="Semester *">
              <select
                value={semester}
                onChange={event => setSemester(event.target.value)}
              >
                {SEMESTERS.map(value => (
                  <option key={value} value={value}>
                    {value}
                  </option>
                ))}
              </select>
            </FormField>
          </div>

          <FormField label="Academic year *">
            <select
              value={year}
              onChange={event => setYear(event.target.value)}
            >
              {ACADEMIC_YEARS.map(value => (
                <option key={value} value={value}>
                  {value}
                </option>
              ))}
            </select>
          </FormField>

          <FormField label="External file link *">
            <input
              value={url}
              onChange={event => setUrl(event.target.value)}
              placeholder="https://drive.google.com/..."
              type="url"
            />
          </FormField>

          <FormField label="Additional note">
            <textarea
              value={note}
              onChange={event => setNote(event.target.value)}
              placeholder="Optional context, e.g. slot or faculty if known."
              rows={3}
            />
          </FormField>

          {error && <p className={styles.error}>{error}</p>}

          <PrimaryButton wide type="submit">
            Preview submission <ArrowUpRight size={17} />
          </PrimaryButton>

          <p className={styles.footnote}>
            Frontend preview only. Submissions will be connected
            to the review workflow during backend integration.
          </p>
        </form>
      </div>

      {showPreview && (
        <SubmissionPreview
          title={title}
          course={course}
          exam={exam}
          semester={semester}
          year={year}
          url={url}
          note={note}
          onClose={() => setShowPreview(false)}
        />
      )}
    </>
  );
}
