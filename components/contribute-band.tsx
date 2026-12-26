import { ArrowUpRight, FileText } from "lucide-react";
import { Eyebrow } from "@/components/eyebrow";
import { LightLink } from "@/components/buttons";
import { GreenBoard } from "@/components/green-board";
import styles from "./contribute-band.module.css";

export function ContributeBand() {
  return (
    <GreenBoard className={styles.band}>
      <div className={styles.icon}>
        <FileText size={24} />
      </div>

      <div>
        <Eyebrow tone="section">GIVE BACK TO THE COMMUNITY</Eyebrow>

        <h2>
          Have a paper? <em>Pass it on.</em>
        </h2>

        <p>
          Share a link to a theory question paper and help the
          next person prepare better.
        </p>
      </div>

      <LightLink href="/submit">
        Submit a paper <ArrowUpRight size={17} />
      </LightLink>
    </GreenBoard>
  );
}
