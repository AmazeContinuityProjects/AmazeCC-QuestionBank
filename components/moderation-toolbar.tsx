import { Filter } from "lucide-react";
import { FilterTabButton } from "@/components/buttons";
import {
  QUEUE_FILTERS,
  type QueueFilter
} from "@/lib/question-bank-options";
import styles from "./moderation-toolbar.module.css";

export function ModerationToolbar({
  filter,
  onFilterChange,
  visibleCount
}: {
  filter: QueueFilter;
  onFilterChange: (filter: QueueFilter) => void;
  visibleCount: number;
}) {
  return (
    <div className={styles.toolbar}>
      <div className={styles.tabs}>
        {QUEUE_FILTERS.map(value => (
          <FilterTabButton
            key={value}
            active={filter === value}
            onClick={() => onFilterChange(value)}
          >
            {value}
          </FilterTabButton>
        ))}
      </div>

      <span>
        <Filter size={14} />
        DEMO QUEUE · {visibleCount} ITEMS
      </span>
    </div>
  );
}
