import Navigation from './components/Navigation';
import HeroSection from './components/HeroSection';
import WelcomeSection from './components/WelcomeSection';
import AtAGlance from './components/AtAGlance';
import CommunitySection from './components/CommunitySection';
import NewsSection from './components/NewsSection';
import CallToAction from './components/CallToAction';
import Footer from './components/Footer';

function App() {
  return (
    <div className="min-h-screen bg-white">
      <Navigation />
      <main className="pt-20">
        <HeroSection />
        <WelcomeSection />
        <AtAGlance />
        <CommunitySection />
        <NewsSection />
        <CallToAction />
      </main>
      <Footer />
    </div>
  );
}

export default App;
