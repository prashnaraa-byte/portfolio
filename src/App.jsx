import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Projects from "@/components/Projects";
import Skills from "@/components/Skills";
import Experience from "@/components/Experience";
import Education from "@/components/Education";
import Contact from "@/components/Contact";
export default function App() {
  return (
    <>
      <Header />
      <main><Hero /><Projects /><Skills /><Experience /><Education /><Contact /></main>
      <footer className="py-10 text-center text-sm">Built with React, Vite and Tailwind CSS.</footer>
    </>
  );
}
