import { Hero } from './sections/Hero';
import { SocialProof } from './sections/SocialProof';
import { Promise } from './sections/Promise';
import { Profiles } from './sections/Profiles';
import { Trust } from './sections/Trust';
import { FAQ } from './sections/FAQ';
import { FooterCTA } from './sections/FooterCTA';

export default function App() {
  return (
    <>
      <Hero />
      <main>
        <SocialProof />
        <Promise />
        <Profiles />
        <Trust />
        <FAQ />
      </main>
      <FooterCTA />
    </>
  );
}
