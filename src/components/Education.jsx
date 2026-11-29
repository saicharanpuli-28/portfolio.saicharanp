const education = [
  {
    school: "Madanapalle Institute of Technology & Science",
    place: "Andhra Pradesh, India",
    detail: "B.Tech in Computer Science and Engineering | CGPA: 9/10 | Expected Graduation: 2028",
  },
  {
    school: "Sastra Junior College",
    place: "Vijayawada, Andhra Pradesh, India",
    detail: "Intermediate (XII), State Board | 96% | 2024",
  },
  {
    school: "Balavikas English Medium High School",
    place: "Kadapa, Andhra Pradesh, India",
    detail: "Secondary Education, State Board | 93% | 2022",
  },
];

export default function Education() {
  return (
    <section id="education">
      <h2>Education</h2>
      {education.map((e) => (
        <div className="card" key={e.school}>
          <h3>{e.school}</h3>
          <p className="sub">{e.place}</p>
          <p>{e.detail}</p>
        </div>
      ))}
    </section>
  );
}
