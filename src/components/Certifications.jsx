const certs = [
  "Java Course – Mastering the Fundamentals",
  "NPTEL – The Joy of Computing Using Python",
  "Scaler Topics – Object-Oriented Programming, Collections, and Core Java",
  "NPTEL – Understanding Incubation and Entrepreneurship (Score: 99%)",
  
];

export default function Certifications() {
  return (
    <section id="certifications">
      <h2>Certifications &amp; Trainings</h2>
      <ul>
        {certs.map((c) => (
          <li key={c}>{c}</li>
        ))}
      </ul>
    </section>
  );
}
