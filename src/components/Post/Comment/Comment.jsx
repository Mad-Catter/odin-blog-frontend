import DOMpurify from 'dompurify';
import style from '../Post.module.css';
import { useState, useRef } from 'react';
import { Editor } from '@tinymce/tinymce-react';

export default function Comment({ comment, post }) {
	const [editingComment, toggleEditingComment] = useState(false);
	const editorRef = useRef(null);
	let user = localStorage.getItem('user');
	user = JSON.parse(user);
	async function deleteComment() {
		const token = localStorage.getItem('authToken');
		const url = import.meta.env.VITE_API + '/posts/' + post.id + '/comments/' + comment.id;
		const response = await fetch(url, {
			method: 'DELETE',
			headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + token },
		});
		if (!response.ok) {
			const body = await response.json().catch(() => null);
			const message = body?.message || body?.error || response.statusText;
			const err = new Error(message);
			err.status = response.status;
			err.details = body;
			throw err;
		}
		// This should maybe be changed to a more elegant solution
		window.location.reload();
	}

	async function patchComment(formData) {
		const token = localStorage.getItem('authToken');
		const url = import.meta.env.VITE_API + '/posts/' + post.id + '/comments/' + comment.id;
		const payload = Object.fromEntries(formData);
		try {
			const response = await fetch(url, {
				method: 'PATCH',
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
			// This should maybe be changed to a more elegant solution
			window.location.reload();
		} catch (error) {
			console.error(`Request failed (${error.status ?? 'network error'}):`, error.message);
			console.log(error.details.errors.errors);
		}
	}

	return (
		<div className="comment">
			{!editingComment && (
				<>
					<header>{comment.author.username}</header>
					<div
						className={style.commentContents}
						dangerouslySetInnerHTML={{ __html: DOMpurify.sanitize(comment.content) }}
					></div>
					<div className="buttons">
						{((user && user.admin) || (user && user.id === comment.authorId)) && (
							<button type="button" onClick={deleteComment}>
								Delete
							</button>
						)}
						{user && user.id === comment.authorId && (
							<button type="button" onClick={() => toggleEditingComment(true)}>
								Edit
							</button>
						)}
					</div>{' '}
				</>
			)}
			{editingComment && (
				<>
					<form action={patchComment}>
						<Editor
							apiKey={import.meta.env.VITE_TINY_KEY}
							onInit={(_evt, editor) => (editorRef.current = editor)}
							initialValue={comment.content}
							textareaName="content"
						></Editor>
						<button type="submit">Update Comment</button>
						<button type="button" onClick={() => toggleEditingComment(false)}>
							Back
						</button>
					</form>
				</>
			)}
		</div>
	);
}
