import '@/components/homepage.css';

import About from '@/components/about';
import Banner from '@/components/banner';
import Footer from '@/components/footer';
import Projects from '@/components/projects';
import { getAbout } from '@/lib/data';

// The page is static; regenerate it daily so the age in "About" stays current.
export const revalidate = 86400;

export default function Home() {
  return (
    <div className='HomePage'>
      <div className='HomePage-banner'>
        <Banner />
      </div>
      <div className='HomePage-about'>
        <About about={getAbout()} />
      </div>
      <div className='HomePage-projects'>
        <Projects />
      </div>
      <div className='HomePage-footer'>
        <Footer />
      </div>
    </div>
  );
}
