import { Link } from 'react-router-dom';

function HomePage() {
  return (
    <section className="app-main" aria-labelledby="home-title">
      <h2 id="home-title">KeyStore</h2>
      <p>Учебный интернет-магазин клавиатур на React.</p>
      <Link to="/catalog" className="home__link">
        Перейти в каталог
      </Link>
    </section>
  );
}

export default HomePage;