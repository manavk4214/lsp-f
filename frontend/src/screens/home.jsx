import Navbar from "../components/navbar";
import Card from "../components/p_card";
import thumb from "../assets/thumb.jpeg";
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
          Learning with
          <span className="accent-letter"> X</span>perience
        </h1>
        <h3>Learn practical skills, not just theory</h3>
        <div className="feat">
          <h2>Featured Courses</h2>
          <div className="card_container">
            <Card
              url={thumb}
              title="Python programming"
              tutor="John Doe"
            ></Card>
            <Card
              url={thumb}
              title="Python programming"
              tutor="John Doe"
            ></Card>
            <Card
              url={thumb}
              title="Python programming"
              tutor="John Doe"
            ></Card>
          </div>
        </div>
      </div>
    </div>
  );
}
