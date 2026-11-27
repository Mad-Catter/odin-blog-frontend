import { useState } from 'react';
import Header from '../Header/Header';
import style from './App.module.css';
import { Link, useLoaderData } from 'react-router';

function App() {
	const posts = useLoaderData();
	return (
		<>
			<Header />
			<h1>I'm app</h1>
			{posts.map((post) => {
				return (
					<div className={style.postDiv} key={post.id}>
						<Link to={'post/' + post.id}>{post.title}</Link>
					</div>
				);
			})}
		</>
	);
}

export default App;
