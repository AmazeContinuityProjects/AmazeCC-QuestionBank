"use client";

import { useState } from "react";
import { mockQueue } from "@/lib/mock-data";
import { PageBackground } from "@/components/page-background";
import { BackToArchive } from "@/components/back-to-archive";
import { ModerationQueue } from "@/components/moderation-queue";
import { ModerationHeader } from "@/components/moderation-header";
import { ModerationToolbar } from "@/components/moderation-toolbar";
import { ModerationDisclaimer } from "@/components/moderation-disclaimer";
import {
  ALL_QUEUE_FILTER,
  DEFAULT_QUEUE_STATUS,
  type QueueFilter,
  type QueueStatus
} from "@/lib/question-bank-options";

export default function AdminPage() {
  const [queue, setQueue] = useState(mockQueue);
  const [filter, setFilter] = useState<QueueFilter>(DEFAULT_QUEUE_STATUS);

  const visible = queue.filter(item =>
    filter === ALL_QUEUE_FILTER ? true : item.status === filter
  );
  const pendingCount = queue.filter(
    item => item.status === DEFAULT_QUEUE_STATUS
  ).length;

  function update(
    id: string,
    status: QueueStatus
  ) {
    setQueue(current =>
      current.map(item =>
        item.id === id ? { ...item, status } : item
      )
    );
  }

  return (
    <PageBackground variant="inner">
      <BackToArchive />
      <ModerationHeader pendingCount={pendingCount} />
      <ModerationToolbar
        filter={filter}
        onFilterChange={setFilter}
        visibleCount={visible.length}
      />

      <ModerationQueue items={visible} onStatusChange={update} />
      <ModerationDisclaimer />
    </PageBackground>
  );
}