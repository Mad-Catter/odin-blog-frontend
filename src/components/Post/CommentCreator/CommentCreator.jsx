import { useRef } from 'react';
import { Editor } from '@tinymce/tinymce-react';
import isLoggedIn from '../../../helpers/isLoggedIn';
import style from '../Post.module.css';
export default function CommentCreator({ post }) {
	const editorRef = useRef(null);
	const loggedIn = isLoggedIn();
	async function postComment(formData) {
		const token = localStorage.getItem('authToken');
		const url = import.meta.env.VITE_API + '/posts/' + post.id + '/comments';
		const payload = Object.fromEntries(formData);
		try {
			const response = await fetch(url, {
				method: 'POST',
				headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + token },
				body: JSON.stringify(payload),
			});
			if (!response.ok) {
				const body = await response.json().catch(() => null);
				const message = body?.message || body?.error || response.statusText;
				const err = new Error(message);
				err.status = response.status;
				err.details = body;
				throw err;
			}
			// const json = await response.json();
			// This should be changed to a more elegant solution
			window.location.reload();
		} catch (error) {
			console.error(`Request failed (${error.status ?? 'network error'}):`, error.message);
			console.log(error.details.errors.errors);
		}
	}
	return (
		// The submit button should only be available if there is content in the editor.
		<form action={postComment} className={!loggedIn ? style.disabledEditor : style.enabled}>
			<Editor
				apiKey={import.meta.env.VITE_TINY_KEY}
				onInit={(_evt, editor) => (editorRef.current = editor)}
				initialValue={!loggedIn ? 'You must be logged in to comment!' : ''}
				disabled={!loggedIn}
				textareaName="content"
			></Editor>
			<button type="submit">Post Comment</button>
		</form>
	);
}
