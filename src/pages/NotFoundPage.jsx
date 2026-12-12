import { Link } from 'react-router-dom';

function NotFoundPage() {
  return (
    <section className="app-main" aria-labelledby="not-found-title">
      <h2 id="not-found-title">Страница не найдена</h2>
      <p>Запрошенная страница не существует или была удалена.</p>
      <Link to="/" className="not-found__link">
        Вернуться на главную
      </Link>
    </section>
  );
}

export default NotFoundPage;