import Header from './Header';
import Work from './Work';
import GooseFooter from './GooseFooter';

function HomePage() {
  return (
    <div className="space-y-12 text-primary-white">
      <Header />
      <Work />
      <GooseFooter />
    </div>
  );
}

export default HomePage;
