import Header from './Header';
import Work from './Work';
import GooseFooter from './GooseFooter';

function HomePage() {
  return (
    <main className="space-y-12 text-primary-white">
      <Header />
      <Work />
      <GooseFooter />
    </main>
  );
}

export default HomePage;
