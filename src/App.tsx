import Contact from "./components/Contact";
import Experience from "./components/Experience";
import Nav from "./components/Nav";
import Profile from "./components/Profile";
import Projects from "./components/Projects";
import Skills from "./components/Skills";
import { Footer } from "./components/ui";

export default function App() {
  return (
    <>
      <Nav />
      <main>
        <Profile />
        <Projects />
        <Experience />
        <Skills />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
