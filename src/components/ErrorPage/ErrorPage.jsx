import Header from '../Header/Header';
import style from './ErrorPage.module.css';
export default function ErrorPage() {
	return (
		<>
			<Header />
			<main className={style.errorMain}>
				<h1>An error has occured.</h1>
			</main>
		</>
	);
}
