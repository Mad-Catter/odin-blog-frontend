import { Link, useNavigate } from 'react-router';
import { useState } from 'react';
import Header from '../Header/Header';
import style from './Login.module.css';
export default function Login() {
	const navigate = useNavigate();
	const [errorMessage, setErrorMessage] = useState('');
	async function login(formData) {
		const url = import.meta.env.VITE_API + '/session';
		const payload = Object.fromEntries(formData);
		try {
			const response = await fetch(url, {
				method: 'post',
				headers: { 'Content-Type': 'application/json' },
				body: JSON.stringify(payload),
			});
			if (!response.ok) {
				if (response.status === 400) {
					throw new Error('Invalid Login');
				}
				throw Error(response.status);
			}
			const json = await response.json();
			localStorage.setItem('authToken', json.token);
			localStorage.setItem('user', JSON.stringify(json.user));
			navigate('/');
		} catch (error) {
			console.error(error);
			setErrorMessage(error.message === 'Failed to fetch' ? 'Could not connect to api' : error.message);
		}
	}
	return (
		<>
			<Header />
			<div className={style.loginContent}>
				<form action={login} className={style.loginForm}>
					<legend>Login:</legend>
					<label htmlFor="username">Username:</label>
					<input type="text" name="username" id="username" required />
					<label htmlFor="password">Password:</label>
					<input type="password" name="password" id="password" required />
					{errorMessage && <h2 className={style.error}>{errorMessage}</h2>}
					<button type="submit">Login</button>
				</form>
				<div className={style.createAccountDiv}>
					<p>Dont have an account?</p>
					<Link to="../create-account">Create one here!</Link>
				</div>
			</div>
		</>
	);
}
