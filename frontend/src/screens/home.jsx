import Navbar from "../components/navbar";

export default function Home() {
  return (
    <div className="home">
      <Navbar></Navbar>
      <div className="hero">
        <h1 className="hero_heading">
          <span className="accent-letter">Learn</span>ing for{" "}
          <span className="accent-letter">X</span> factor
        </h1>
      </div>
    </div>
  );
}
