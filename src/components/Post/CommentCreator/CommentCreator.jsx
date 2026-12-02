import { useRef, useState } from 'react';
import { Editor } from '@tinymce/tinymce-react';
import isLoggedIn from '../../../helpers/isLoggedIn';
import style from '../Post.module.css';
export default function CommentCreator({ post }) {
	const editorRef = useRef(null);
	const [hasContent, setHasContent] = useState(false);
	const loggedIn = isLoggedIn();

	function checkContent(editor) {
		// getContent({ format: 'text' }) strips HTML, so "<p>&nbsp;</p>" or "<p></p>" count as empty
		const text = editor.getContent({ format: 'text' }).trim();
		setHasContent(text.length > 0);
	}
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
			// This should be changed to a more elegant solution
			window.location.reload();
		} catch (error) {
			console.error(`Request failed (${error.status ?? 'network error'}):`, error.message);
			console.log(error.details.errors.errors);
		}
	}
	return (
		// The submit button should only be available if there is content in the editor.
		<form action={postComment} className={`${style.editorForm} ${!loggedIn ? style.disabledEditor : style.enabled}`}>
			<Editor
				apiKey={import.meta.env.VITE_TINY_KEY}
				onInit={(_evt, editor) => {
					editorRef.current = editor;
					checkContent(editor);
				}}
				onEditorChange={(_value, editor) => checkContent(editor)}
				initialValue={!loggedIn ? 'You must be logged in to comment!' : ''}
				disabled={!loggedIn}
				textareaName="content"
				init={{
					menubar: 'format edit',
					height: '250px',
					content_style: 'body {font-size: 1.25rem;}',
				}}
			></Editor>
			<button type="submit" disabled={!loggedIn || !hasContent}>
				Post
			</button>
		</form>
	);
}
