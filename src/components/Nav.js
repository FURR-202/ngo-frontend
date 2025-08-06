import css from './Nav.module.css';
import { Link } from 'react-router-dom'
const Nav = ()=>{
 return <nav>
  <ul style={css}>
    <li><Link className={css.link} to="/">Home</Link></li>
    <li><Link className={css.link} to="/aboutus">About us</Link></li>
    <li><Link className={css.link} to="/form">Volunteer</Link></li>
    <li><Link className={css.link} to="/">Page</Link></li>
    <li><Link className={css.link} to="/admin">admin</Link></li>
  </ul>
  </nav>
}
export default Nav