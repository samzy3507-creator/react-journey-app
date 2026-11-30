import heroImg from "./assets/hero.png";
import viteLogo from "./assets/vite.svg";
import hsiLogo from "./assets/hsi-logo.jpg";
import StudentList from "./componens/StudentList";
import StudentVoting from "./componens/StudentVoting";
import "./App.css";

function App() {
  return (
    <>
      <section id="center">
        <div className="hero">
          <img src={heroImg} className="base" width="170" height="179" alt="" />
          <img src={hsiLogo} className="framework" alt="HSI BS logo" />
          <img src={viteLogo} className="vite" alt="Vite logo" />
        </div>
        <div>
          <h1>Assalamu'alaikum! 👋</h1>
          <h2>Welcome to HSI-BS React Class</h2>
          <p>My first React application.</p>
        </div>
        {/* call StudentList component */}
        <StudentList />
        <StudentVoting />
      </section>

      <div className="ticks"></div>
      <section id="spacer"></section>
    </>
  );
}

export default App;
