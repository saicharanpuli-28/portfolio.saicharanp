const skillGroups = [
  { title: "Languages", items: ["Java (Primary)", "Python", "JavaScript", "SQL"] },
  { title: "Web Technologies", items: ["HTML", "CSS", "React"] },
  { title: "Cloud & DevOps", items: ["AWS Lambda", "S3",  "DynamoDB", "IAM", "Git", "GitHub"] },
  { title: "Core CS", items: ["Data Structures & Algorithms"] },
];

export default function Skills() {
  return (
    <section id="skills">
      <h2>Technical Skills</h2>
      <div className="skills-grid">
        {skillGroups.map((g) => (
          <div className="card" key={g.title}>
            <h3>{g.title}</h3>
            {g.items.map((item) => (
              <span className="tag" key={item}>{item}</span>
            ))}
          </div>
        ))}
      </div>
    </section>
  );
}
