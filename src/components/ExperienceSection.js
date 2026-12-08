const ExperienceSection = ({ companyName, position, period }) => {
  return (
    <div className="about-xp">
      <h3>{position}</h3>
      <h5>{companyName}</h5>
      <p>{period}</p>
    </div>
  );
};

export default ExperienceSection;
