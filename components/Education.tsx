import EducationCard from "./EducationCards";
import { educationData } from "@/src/data/education";

export default function Education() {
  return (
    <section id="education" className="personal-education">
      <header className="chapter-heading education-heading">
        <h2>Always <span>a student.</span></h2>
        <p>After my M.S.E. at Michigan, I’ll start Georgia Tech’s online master’s in computer science in fall 2027.</p>
      </header>
      <div className="education-spread">{educationData.map((education) => <EducationCard key={education.school} edu={education} />)}</div>
    </section>
  );
}
