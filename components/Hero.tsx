import DecorativeMark from "./DecorativeMark";
import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowUpRight, Download, MapPin, Music2, Sparkles, Utensils } from "lucide-react";

export default function Hero() {
  return (
    <section id="hero" className="personal-hero">
      <div className="hero-layout">
        <div className="hero-copy">
          <h1>Hi, I’m<br /><span className="hero-name">Austyn<span className="hero-period">.</span></span></h1>
          <p className="hero-intro">A technical mind.<br />A <span className="hero-highlight">people-first</span> heart.</p>
          <p className="hero-description">I’m a Michigan engineering master’s student. I work with people to build software that makes everyday tasks easier, from verifying a bank account to scheduling surgery.</p>
          <div className="hero-actions">
            <a href="#projects" className="hero-button hero-button-primary">Explore my work <ArrowUpRight className="link-arrow" size={20} aria-hidden="true" /></a>
            <a href="/Austyn_Nguyen_Resume.pdf" download className="hero-button hero-button-secondary">My résumé <Download className="download-icon" size={17} aria-hidden="true" /></a>
          </div>
          <p className="hero-location"><MapPin size={15} aria-hidden="true" /> Ann Arbor, MI <span aria-hidden="true">·</span> Go Blue!</p>
        </div>

        <div className="hero-portrait-area">
          <span className="portrait-spark portrait-spark-one" aria-hidden="true"><DecorativeMark /></span>
          <span className="portrait-spark portrait-spark-two" aria-hidden="true"><DecorativeMark kind="sparkle" /></span>
          <figure className="hero-photo">
            <span className="photo-tape" aria-hidden="true" />
            <div className="hero-photo-image">
              <div className="hero-photo-crop">
                <Image src="/images/portraits/austyn-nguyen-graduation.jpg" alt="Austyn Nguyen in graduation regalia on the University of Michigan campus" fill preload quality={95} sizes="(max-width: 767px) min(704px, 186vw), 838px" />
              </div>
            </div>
            <figcaption>Equal parts curious &amp; creative. <span aria-hidden="true"><DecorativeMark kind="smile" /></span></figcaption>
          </figure>
          <span className="portrait-sticker"><Sparkles size={17} aria-hidden="true" /> Always exploring</span>
        </div>
      </div>

      <div className="hero-footer">
        <a href="#about" className="hero-scroll"><span className="scroll-circle"><ArrowDown size={18} aria-hidden="true" /></span> A little more about me</a>
        <div className="hero-side-quests">
          <span className="side-quests-label">Away from the keyboard</span>
          <Link href="/music"><Music2 size={16} aria-hidden="true" /> Viola <ArrowUpRight className="link-arrow" size={14} aria-hidden="true" /></Link>
          <Link href="/travel"><Utensils size={16} aria-hidden="true" /> Food &amp; adventures <ArrowUpRight className="link-arrow" size={14} aria-hidden="true" /></Link>
        </div>
      </div>
    </section>
  );
}
