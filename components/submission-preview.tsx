import { CheckCircle2 } from "lucide-react";
import { PrimaryButton } from "@/components/buttons";
import { Eyebrow } from "@/components/eyebrow";
import { MutedText } from "@/components/muted-text";
import styles from "./submission-preview.module.css";

type Props = {
  title: string;
  course: string;
  exam: string;
  semester: string;
  year: string;
  url: string;
  note: string;
  onClose: () => void;
};

export function SubmissionPreview({
  title,
  course,
  exam,
  semester,
  year,
  url,
  note,
  onClose
}: Props) {
  return (
    <div className={styles.modalBackdrop} onClick={onClose}>
      <div
        className={styles.previewModal}
        role="dialog"
        aria-modal="true"
        aria-labelledby="preview-title"
        onClick={event => event.stopPropagation()}
      >
        <div className={styles.modalSuccess}>
          <CheckCircle2 size={25} />
        </div>

        <Eyebrow>SUBMISSION PREVIEW</Eyebrow>

        <h2 id="preview-title">
          Looks <em>good.</em>
        </h2>

        <MutedText>
          This is a local frontend preview. Nothing has been
          uploaded or sent to an admin yet.
        </MutedText>

        <div className={styles.previewDetails}>
          <div>
            <small>TITLE</small>
            <strong>{title}</strong>
          </div>

          <div>
            <small>COURSE</small>
            <strong>{course}</strong>
          </div>

          <div>
            <small>EXAM</small>
            <strong>{exam} · {semester} {year}</strong>
          </div>

          <div>
            <small>LINK</small>
            <a href={url} target="_blank" rel="noreferrer">
              {url}
            </a>
          </div>

          {note && (
            <div>
              <small>NOTE</small>
              <strong>{note}</strong>
            </div>
          )}
        </div>

        <PrimaryButton wide onClick={onClose}>
          Back to form
        </PrimaryButton>
      </div>
    </div>
  );
}
