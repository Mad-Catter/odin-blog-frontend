import { Link } from 'react-router';
import isLoggedIn from '../../helpers/isLoggedIn';
import style from './Header.module.css';
import logo from '../../assets/logo.svg';

export default function Header() {
	const loggedIn = isLoggedIn();
	function logout() {
		localStorage.removeItem('authToken');
		localStorage.removeItem('user');
		window.location.reload();
	}
	return (
		<header className={style.headerContent}>
			<img src={logo} alt="logo" />
			<nav className={style.headerNav}>
				<Link to="../">Home</Link>
				{!loggedIn && <Link to="../login">Login</Link>}
				{loggedIn && (
					<a>
						<button type="button" onClick={logout}>
							Logout
						</button>
					</a>
				)}
			</nav>
		</header>
	);
}
