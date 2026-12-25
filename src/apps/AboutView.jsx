import { about } from "../data/profile";

function AboutView() {
  return (
    <div className="about-view">
      <figure>
        <img
          src={about.photo}
          alt={about.photoIsSample ? "A hand holding a film camera" : about.name}
        />
        {about.photoIsSample && <figcaption>Sample photo</figcaption>}
      </figure>
      <div>
        <h3>{about.name}</h3>
        {about.story.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
        <h4>Experience</h4>
        <ul className="jobs">
          {about.experience.map((job) => (
            <li key={job.role}>
              <b>{job.role}</b>
              <span>{[job.place, job.time].filter(Boolean).join(", ")}</span>
            </li>
          ))}
        </ul>
        <h4>Tools</h4>
        <ul className="tools">
          {about.tools.map((tool) => (
            <li key={tool}>{tool}</li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default AboutView;
