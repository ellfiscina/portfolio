import About from '@/components/about';
import Contact from '@/components/contact';
import Hero from '@/components/hero';
import Nav from '@/components/nav';
import Projects from '@/components/projects';
import { getFacts } from '@/lib/data';

// The page is static; regenerate it daily so the age in "About" stays current.
export const revalidate = 86400;

export default function Home() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <Projects />
        <About facts={getFacts()} />
      </main>
      <Contact />
    </>
  );
}
