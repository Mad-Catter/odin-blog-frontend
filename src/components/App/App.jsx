import { useState, useEffect, useRef } from 'react';
import Header from '../Header/Header';
import style from './App.module.css';
import { Link, useLoaderData } from 'react-router';

function App() {
	const [posts, setPosts] = useState(useLoaderData());
	const [page, setPage] = useState(0);
	const [loading, setLoading] = useState(false);
	const [hasMore, setHasMore] = useState(true);
	const loaderRef = useRef(null);

	useEffect(() => {
		//The loader already fetches the 0th page.
		if (page === 0) return;

		let ignore = false;
		async function getPosts() {
			setLoading(true);
			const url = import.meta.env.VITE_API + '/posts/?page=' + page;
			try {
				const response = await fetch(url);
				if (!response.ok) {
					throw new Error(response.status);
				}
				const data = await response.json();
				if (!ignore) {
					if (data.length !== 0) {
						setPosts((prev) => [...prev, ...data]);
					} else {
						// We do not want to be constantly fetching new results when we have run out of posts
						setHasMore(false);
					}
				}
			} catch (error) {
				console.error(error);
			} finally {
				if (!ignore) setLoading(false);
			}
		}

		getPosts();
		return () => {
			ignore = true;
		};
	}, [page]);

	useEffect(() => {
		const observer = new IntersectionObserver(
			(entries) => {
				// Trigger next page if sentinel is visible, not already loading, and more data exists
				if (entries[0].isIntersecting && !loading && hasMore) {
					setPage((prev) => prev + 1);
				}
			},
			{ rootMargin: '100px' },
		);

		const currentTarget = loaderRef.current;
		if (currentTarget) {
			observer.observe(currentTarget);
		}

		return () => {
			if (currentTarget) observer.unobserve(currentTarget);
		};
	}, [loading, hasMore]);

	return (
		<>
			<Header />
			<div className={style.postsContainer}>
				{posts.map((post) => {
					const publishedDate = new Date(post.publishedDate);
					return (
						<Link to={'post/' + post.id} className={style.postLink} key={post.id}>
							<h2>{post.title}</h2>
							<p>{publishedDate.toLocaleString()}</p>
						</Link>
					);
				})}
			</div>
			<div className="" ref={loaderRef} style={{ height: '20px' }}></div>
			{loading && <p>Loading more...</p>}
		</>
	);
}

export default App;
