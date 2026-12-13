import EducationCard from "../components/EducationCard";

function Education() {
  return (
    <section id="education" aria-labelledby="education-title" className="section wrap">
      <div className="section-heading">
        <div>
        <h2 id="education-title">Education<span>:</span></h2>
        <p>Background of my learning journey</p>
        </div>
      </div>
      <div className="divide-y divide-(--rule)">
        <EducationCard
          degree="Bachelor of Science in Computer Science"
          school="University of the Philippines Visayas"
          duration="2024 – Present"
        />
        <EducationCard
          degree="Specialization Years Program — Computer Science Elective"
          school="Philippine Science High School — Western Visayas Campus, Iloilo City"
          duration="2022 – 2024"
        />
      </div>
    </section>
  );
}

export default Education;
