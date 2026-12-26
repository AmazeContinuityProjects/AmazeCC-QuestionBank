import { ArrowUpRight } from "lucide-react";
import { Eyebrow } from "@/components/eyebrow";
import { HeroArt } from "@/components/hero-art";
import { PrimaryLink, QuietLink } from "@/components/buttons";
import { GreenBoard } from "@/components/green-board";
import styles from "./hero-section.module.css";

export function HeroSection() {
  return (
    <GreenBoard className={styles.hero}>
      <div className={styles.copy}>

        <h1 className={styles.title}>
          Study smarter
          <br />
          <em>Find the loophole</em>
        </h1>

        <p className={styles.subtitle}>
          A growing library of VIT Chennai theory question
          papers, shared by students, for students.
        </p>

        <div className={styles.actions}>
          <PrimaryLink href="#library">
            Explore papers ↗
          </PrimaryLink>

          <QuietLink href="/submit">
            Contribute a paper ↗
          </QuietLink>
        </div>
        <div className={styles.bottomline}>
          SCROLL TO EXPLORE ↓
        </div>
      </div>

      
      <HeroArt />

    </GreenBoard>
  );
}
