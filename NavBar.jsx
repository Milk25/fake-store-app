import { Link } from 'react-router-dom';

function NavBar() {
  return (
    <nav>
      <ul className="nav-main">
        <li><Link to="/">Home</Link></li>
        <li><Link to="/about">About</Link></li>
        <li><Link to="/products">Products</Link></li>
      </ul>
    </nav>
  );
}

export default NavBar;
