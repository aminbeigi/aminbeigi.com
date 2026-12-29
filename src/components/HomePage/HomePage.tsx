import Header from './Header';
import Blog from './Blog';
import SocialLinks from './SocialLinks';
import Work from './Work';

function HomePage() {
  return (
    <main className="text-primary-white pb-8 space-y-12">
      <Header />
      <Work />
      <section className="pt-4">
        <Blog />
      </section>
      <SocialLinks />
    </main>
  );
}

export default HomePage;
