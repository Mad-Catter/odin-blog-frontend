import { Link, useNavigate } from 'react-router';
import isLoggedIn from '../../helpers/isLoggedIn';

export default function Header() {
	const navigate = useNavigate();
	const loggedIn = isLoggedIn();
	function logout() {
		localStorage.removeItem('authToken');
		localStorage.removeItem('user');
		navigate('/');
	}
	return (
		<header>
			<nav>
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
