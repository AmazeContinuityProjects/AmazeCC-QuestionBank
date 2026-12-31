import { BackToArchive } from "@/components/back-to-archive";
import { PageBackground } from "@/components/page-background";
import { SubmissionWorkflow } from "@/components/submission-workflow";

export default function SubmitPage() {
  return (
    <PageBackground variant="inner">
      <BackToArchive />
      <SubmissionWorkflow />
    </PageBackground>
  );
}
