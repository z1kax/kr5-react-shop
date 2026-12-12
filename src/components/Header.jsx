import { NavLink } from 'react-router-dom';

function Header() {
  return (
    <header className="site-header">
      <div className="site-header__inner">
        <h1>KeyStore</h1>
        <nav className="site-nav" aria-label="Основная навигация">
          <ul className="site-nav__list">
            <li>
              <NavLink to="/" className={({ isActive }) => isActive ? 'site-nav__link site-nav__link--active' : 'site-nav__link'}>
                Главная
              </NavLink>
            </li>
            <li>
              <NavLink to="/catalog" className={({ isActive }) => isActive ? 'site-nav__link site-nav__link--active' : 'site-nav__link'}>
                Каталог
              </NavLink>
            </li>
            <li>
              <NavLink to="/cart" className={({ isActive }) => isActive ? 'site-nav__link site-nav__link--active' : 'site-nav__link'}>
                Корзина
              </NavLink>
            </li>
            <li>
              <NavLink to="/order" className={({ isActive }) => isActive ? 'site-nav__link site-nav__link--active' : 'site-nav__link'}>
                Заявка
              </NavLink>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
}

export default Header;