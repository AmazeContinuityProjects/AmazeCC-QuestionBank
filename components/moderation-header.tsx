import { Eyebrow } from "@/components/eyebrow";
import { GreenBoard } from "@/components/green-board";
import { MutedText } from "@/components/muted-text";
import { QUEUE_STATUS } from "@/lib/question-bank-options";
import styles from "./moderation-header.module.css";

export function ModerationHeader({
  pendingCount
}: {
  pendingCount: number;
}) {
  return (
    <GreenBoard className={styles.heading}>
      <div>
        <Eyebrow tone="section" dot>
          MODERATION DESK / 03
        </Eyebrow>

        <h1>
          Review the <em>queue.</em>
        </h1>

        <MutedText>
          A frontend demonstration of the admin review experience.
          No admin login or real moderation actions are connected.
        </MutedText>
      </div>

      <div className={styles.count}>
        <strong>{pendingCount.toString().padStart(2, "0")}</strong>
        <span>{QUEUE_STATUS.pending.toUpperCase()} REVIEW</span>
      </div>
    </GreenBoard>
  );
}
