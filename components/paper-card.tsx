
import { ArrowUpRight, Archive } from "lucide-react";
import type { Paper } from "@/lib/mock-data";
import styles from "./paper-card.module.css";

export function PaperCard({ paper }: { paper: Paper }) {
  return (
    <article className={styles.card}>
      <div className={styles.grain} aria-hidden="true" />
      <div className={styles.folderTab} aria-hidden="true" /> 
      <div className={styles.paperClip} aria-hidden="true" />    
      {/* Case file header */}
      <div className={styles.top}>
        <div className={styles.archive}>
          
          <Archive size={14} strokeWidth={1.5} />
          <span>AMAZE / QBANK</span>
        </div>

        <span className={styles.record}>
          CASE No. {paper.caseNumber}
        </span>
      </div>

      {/* Classification details */}
      <div className={styles.classification}>
        <span className={styles.type}>
          {paper.examType}
        </span>

        <div className={styles.year}>
          <span>{paper.year}</span>
          <span>·</span>
          <span>SEM {paper.semester}</span>
        </div>
      </div>

      {/* Course details */}
      <div className={styles.content}>
        <div className={styles.course}>
          {paper.course.code}
        </div>

        <h3 className={styles.title}>
          {paper.course.name}
        </h3>

        <p className={styles.description}>
          {paper.title}
        </p>
      </div>

      {/* Archive footer */}
      <div className={styles.bottom}>
        <div className={styles.regulation}>
          <span>CURRICULUM</span>
          <strong>{paper.course.regulation}</strong>
        </div>

        <a
          href={paper.url}
          target="_blank"
          rel="noreferrer"
          className={styles.openLink}
          aria-label={`Open ${paper.title}`}
        >
          <span>EXAMINE FILE</span>
          <ArrowUpRight size={17} />
        </a>
      </div>

    </article>
  );
}
