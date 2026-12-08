import { skills } from './Skills';

const SkillsSection = () => {
  return (
    <ul className="skills-sect">
      {skills.map((item) => (
        <li key={item.id}>{item.skillName}</li>
      ))}
    </ul>
  );
};

export default SkillsSection;
