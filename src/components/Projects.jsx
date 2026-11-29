const projects = [
  {
    title: "NIMBUS: A Cloud-Based File Storage System",
    stack: "AWS Lambda, S3, API Gateway, DynamoDB, IAM, Node.js",
    points: [
      "Designed and deployed a serverless three-tier web application on AWS, enabling users to upload, list, and delete files through a live, publicly hosted interface.",
      "Built a RESTful API using API Gateway and Node.js Lambda functions, persisting file metadata in DynamoDB and storing objects in S3, secured with least-privilege IAM roles.",
      "Diagnosed a Lambda payload size limitation and re-architected the upload flow using S3 presigned URLs, enabling direct browser-to-S3 uploads for files of any size.",
    ],
    github: "https://github.com/saicharanpuli-28", // TODO: replace with the project's repo link
  },
];

export default function Projects() {
  return (
    <section id="projects">
      <h2>Projects</h2>
      {projects.map((p) => (
        <div className="card" key={p.title}>
          <h3>{p.title}</h3>
          <p className="sub">{p.stack}</p>
          <ul>
            {p.points.map((pt) => (
              <li key={pt}>{pt}</li>
            ))}
          </ul>
          <a className="btn" href={p.github} target="_blank" rel="noreferrer">
            View on GitHub
          </a>
        </div>
      ))}
    </section>
  );
}
