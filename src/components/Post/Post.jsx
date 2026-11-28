import { useLoaderData } from 'react-router';
import style from './Post.module.css';
import DOMpurify from 'dompurify';
import Header from '../Header/Header';
import CommentCreator from './CommentCreator/CommentCreator';
import Comment from './Comment/Comment';

export default function Post() {
	const post = useLoaderData();
	return (
		<>
			<Header />
			<div className="post">
				<h1>{post.title}</h1>
				<div className={style.contentDiv} dangerouslySetInnerHTML={{ __html: DOMpurify.sanitize(post.content) }}></div>
			</div>
			<div className="commentCreator">
				<CommentCreator post={post} />
			</div>
			<div className="comments">
				{post.comments.map((comment) => {
					return <Comment post={post} comment={comment} key={comment.id} />;
				})}
			</div>
			<button type="button" onClick={() => console.log(post)}>
				log
			</button>
		</>
	);
}
