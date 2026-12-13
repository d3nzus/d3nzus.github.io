function AchievementCard() {
  return (
    <article className="grid items-center gap-7 md:grid-cols-2 md:gap-[5%]">
      <img
        src="/achievement-images/Achievement1.jpg"
        alt="Renz and his team at the 2026 hackathon in Iloilo"
        width={1280}
        height={720}
        loading="lazy"
        decoding="async"
        className="w-full rounded-2xl"
      />
      <div className="max-w-lg">
        <p className="mb-4 flex items-center gap-2 font-semibold text-(--orange)">
          <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24"
            fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" strokeLinecap="round">
            <path d="M7 3h10v7a5 5 0 0 1-10 0ZM7 5H2v1a5 5 0 0 0 5 5m10-6h5v1a5 5 0 0 1-5 5m-5 4v6m-5 0h10" />
          </svg>
          Champion · 2026
        </p>
        <h3>Quantum Computing and Cybersecurity CTF Hackathon</h3>
        <p className="mt-4">
          My team won first place with 165 points at the University of the Philippines Visayas in Iloilo.
        </p>
      </div>
    </article>
  );
}

export default AchievementCard;
