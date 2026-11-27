import { jwtDecode } from 'jwt-decode';

export default function isLoggedIn() {
	const token = localStorage.getItem('authToken');
	if (!token || token === 'undefined') {
		return false;
	}
	const decoded = jwtDecode(token);
	return decoded.exp * 1000 < Date.now() ? false : true;
}
