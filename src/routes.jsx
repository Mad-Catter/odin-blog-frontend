import App from './components/App/App';
import ErrorPage from './components/ErrorPage/ErrorPage';
import Post from './components/Post/Post';
import Login from './components/Login/Login';
import CreateAccount from './components/CreateAccount/CreateAccount';
async function mainLoader({ request }) {
	const requestURL = new URL(request.url);
	const queries = requestURL.search ? '&' + requestURL.search.slice(1) : '';
	// I have this currently taking all posts available which should probably be fine for this project but it could cause issues for a bigger one.
	const url = import.meta.env.VITE_API + '/posts/admin?take=max' + queries;
	try {
		const response = await fetch(url, {});
		if (!response.ok) {
			throw new Error(response.status);
		}
		return await response.json();
	} catch (error) {
		console.error(error);
	}
}
async function postLoader({ params }) {
	const url = import.meta.env.VITE_API + '/posts/' + params.postId;
	try {
		const response = await fetch(url);
		if (!response.ok) {
			throw new Error(response.status);
		}
		return await response.json();
	} catch (e) {
		console.error(e);
	}
}
const routes = [
	{
		path: '/',
		element: <App />,
		loader: mainLoader,
		errorElement: <ErrorPage />,
	},
	{
		path: 'post/:postId',
		element: <Post />,
		loader: postLoader,
		errorElement: <ErrorPage />,
	},
	{
		path: 'login',
		element: <Login />,
		errorElement: <ErrorPage />,
	},
	{
		path: 'create-account',
		element: <CreateAccount />,
		errorElement: <ErrorPage />,
	},
];

export default routes;
