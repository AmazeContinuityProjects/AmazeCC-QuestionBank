import {
  Archive,
  Check,
  ExternalLink,
  MoreHorizontal,
  X
} from "lucide-react";
import { IconButton } from "@/components/buttons";
import { EmptyState } from "@/components/empty-state";
import type { QueueItem } from "@/lib/mock-data";
import { classNames } from "@/lib/class-names";
import paperStyles from "./paper-card.module.css";
import {
  DEFAULT_QUEUE_STATUS,
  QUEUE_STATUS,
  type QueueStatus
} from "@/lib/question-bank-options";
import styles from "./moderation-queue.module.css";

type Props = {
  items: QueueItem[];
  onStatusChange: (id: string, status: QueueStatus) => void;
};

export function ModerationQueue({ items, onStatusChange }: Props) {
  return (
    <div className={styles.list}>
      {items.map(item => (
        <article className={paperStyles.card} key={item.id}>
          <div className={paperStyles.grain} aria-hidden="true" />
          <div className={paperStyles.folderTab} aria-hidden="true" />
          <div className={paperStyles.paperClip} aria-hidden="true" />

          <div className={paperStyles.top}>
            <div className={paperStyles.archive}>
              <Archive size={14} strokeWidth={1.5} />
              <span>AMAZE / QBANK</span>
            </div>
            <span
              className={classNames(
                paperStyles.record,
                styles.status,
                item.status === QUEUE_STATUS.approved && styles.approved,
                item.status === QUEUE_STATUS.rejected && styles.rejected
              )}
            >
              {item.status.toUpperCase()}
            </span>
          </div>

          <div className={paperStyles.classification}>
            <span className={paperStyles.type}>{item.exam}</span>
            <div className={paperStyles.year}>
              <span>{item.year}</span>
              <span>·</span>
              <span>SEM {item.semester}</span>
            </div>
          </div>

          <div className={paperStyles.content}>
            <div className={paperStyles.course}>{item.courseCode}</div>
            <h3 className={paperStyles.title}>{item.title}</h3>
            <p className={paperStyles.description}>
              Submitted by {item.submittedBy} · {item.submittedAt}
            </p>
          </div>

          <div className={paperStyles.bottom}>
            <a
              href={item.url}
              target="_blank"
              rel="noreferrer"
              className={paperStyles.openLink}
            >
              <span>OPEN SUBMISSION</span>
              <ExternalLink size={15} />
            </a>
          </div>

          <div className={styles.reviewActions}>
            {item.status === DEFAULT_QUEUE_STATUS ? (
              <div className={styles.actionPair}>
                <IconButton
                  type="button"
                  title="Approve in demo"
                  aria-label="Approve submission"
                  onClick={() => onStatusChange(item.id, QUEUE_STATUS.approved)}
                >
                  <Check size={16} />
                  <span>APPROVE</span>
                </IconButton>

                <IconButton
                  type="button"
                  title="Reject in demo"
                  aria-label="Reject submission"
                  onClick={() => onStatusChange(item.id, QUEUE_STATUS.rejected)}
                >
                  <X size={16} />
                  <span>REJECT</span>
                </IconButton>
              </div>
            ) : (
              <IconButton
                type="button"
                className={styles.resetAction}
                onClick={() => onStatusChange(item.id, DEFAULT_QUEUE_STATUS)}
                title="Reset to pending"
                aria-label="Reset submission to pending"
              >
                <MoreHorizontal size={17} />
                <span>RESET</span>
              </IconButton>
            )}
          </div>
        </article>
      ))}

      {!items.length && (
        <EmptyState
          title="Nothing in this view."
          description="Choose another status filter."
        />
      )}
    </div>
  );
}
