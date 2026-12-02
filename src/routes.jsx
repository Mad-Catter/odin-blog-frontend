import App from './components/App/App';
import ErrorPage from './components/ErrorPage/ErrorPage';
import Post from './components/Post/Post';
import Login from './components/Login/Login';
import CreateAccount from './components/Login/CreateAccount/CreateAccount';
async function mainLoader() {
	const url = import.meta.env.VITE_API + '/posts';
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
