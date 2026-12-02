import { useLoaderData } from 'react-router';
import style from './Post.module.css';
import DOMpurify from 'dompurify';
import Header from '../Header/Header';
import CommentCreator from './CommentCreator/CommentCreator';
import Comment from './Comment/Comment';

export default function Post() {
	const post = useLoaderData();
	const publishedDate = new Date(post.publishedDate);
	const lastPublicUpdate = new Date(post.lastPublicUpdate);
	return (
		<>
			<Header />
			<div className={style.post}>
				<h1>{post.title}</h1>
				<div className={style.dates}>
					<p>Uploaded on: {publishedDate.toLocaleString()}</p>
					{post.lastPublicUpdate && <p>Last updated: {lastPublicUpdate.toLocaleString()}</p>}
				</div>
				<div className={style.contentDiv} dangerouslySetInnerHTML={{ __html: DOMpurify.sanitize(post.content) }}></div>
			</div>
			<div className={style.commentsSection}>
				<div className={style.commentCreator}>
					<CommentCreator post={post} />
				</div>
				<div className={style.comments}>
					{post.comments.length !== 0 &&
						post.comments.map((comment) => {
							return <Comment post={post} comment={comment} key={comment.id} />;
						})}
					{post.comments.length === 0 && (
						<div className={style.comment}>
							<div className={style.commentBody}>
								<p className={style.commentContents}>No comments yet, make the first!</p>
							</div>
						</div>
					)}
				</div>
			</div>
		</>
	);
}
