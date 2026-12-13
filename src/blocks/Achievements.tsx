import AchievementCard from "../components/AchievementCard";

function Achievements() {
  return (
    <section id="achievements" aria-labelledby="achievements-title" className="section wrap">
      <div className="section-heading">
        <div>
          <h2 id="achievements-title">Achievements<span>:</span></h2>
          <p>Stuff I accomplished</p>
        </div>
        
      </div>
      <AchievementCard />
    </section>
  );
}

export default Achievements;
