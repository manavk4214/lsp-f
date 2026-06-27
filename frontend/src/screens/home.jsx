import Navbar from "../components/navbar";

const techStack = [
  { name: "React", slug: "react", color: "D85A30" },
  { name: "Node.js", slug: "nodedotjs", color: "1D9E75" },
  { name: "Python", slug: "python", color: "5F5E5A" },
];

export default function Home() {
  return (
    <div className="home">
      <Navbar></Navbar>
      <div className="hero">
        <h1 className="hero_heading">
          Learning for
          <span className="accent-letter"> X</span>tra factor
        </h1>

        <div className="carousal-tray">
          <div className="carousal-track">
            {techStack.map((tech) => (
              <img
                key={`a-${tech.slug}`}
                src={`https://cdn.simpleicons.org/${tech.slug}/${tech.color}`}
                alt={tech.name}
                className="carousal-icon"
              />
            ))}
            {techStack.map((tech) => (
              <img
                key={`b-${tech.slug}`}
                src={`https://cdn.simpleicons.org/${tech.slug}/${tech.color}`}
                alt={tech.name}
                className="carousal-icon"
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
