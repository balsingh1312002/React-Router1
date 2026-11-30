
import { Link, Outlet } from 'react-router-dom';
const Template = () => {
  return (
    <>
        <nav>
            <Link to="/">Home</Link>
            <Link to="/About">About</Link>
            <Link to="/Services">Services</Link>
            <Link to="/Contact">Contact</Link> 
        </nav>
        <Outlet />
    </>
  )
}

export default Template