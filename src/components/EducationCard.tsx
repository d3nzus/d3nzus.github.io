type EducationCardProps = {
  degree: string;
  school: string;
  duration: string;
};

function EducationCard({ degree, school, duration }: EducationCardProps) {
  return (
    <article className="grid gap-3 py-8 first:pt-0 last:pb-0 md:grid-cols-[24%_1fr]">
      <p className="font-medium text-(--orange) md:pt-1">{duration}</p>
      <div>
        <h3>{degree}</h3>
        <p className="mt-2">{school}</p>
      </div>
    </article>
  );
}

export default EducationCard;
