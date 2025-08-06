import css from './Header.module.css';
import Nav from './Nav';
import '../App.css';
import { Link } from 'react-router-dom';

const Header = ()=>{
return <header style={css}>
  <Link to="/home" style={{textDecoration:'none'}}><h2>NGO Bliss</h2></Link>
  <Nav />
  <button className={`kgbtn`}>Donate</button>
  
</header>
}
export default Header