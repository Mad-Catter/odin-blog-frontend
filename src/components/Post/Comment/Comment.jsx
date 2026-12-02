import DOMpurify from 'dompurify';
import style from '../Post.module.css';
import { useState, useRef } from 'react';
import { Editor } from '@tinymce/tinymce-react';

export default function Comment({ comment, post }) {
	const [editingComment, toggleEditingComment] = useState(false);
	const [hasContent, setHasContent] = useState(false);
	const editorRef = useRef(null);
	const uploadDate = new Date(comment.uploadDate);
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
	function checkContent(editor) {
		// getContent({ format: 'text' }) strips HTML, so "<p>&nbsp;</p>" or "<p></p>" count as empty
		const text = editor.getContent({ format: 'text' }).trim();
		setHasContent(text.length > 0);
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
		<div className={style.comment}>
			{!editingComment && (
				<>
					<header>
						<p>{comment.author.username}</p>
						<p>{uploadDate.toLocaleString()}</p>
					</header>
					<div className={style.commentBody}>
						<div
							className={style.commentContents}
							dangerouslySetInnerHTML={{ __html: DOMpurify.sanitize(comment.content) }}
						></div>
						<div className={style.buttons}>
							{user && user.id === comment.authorId && (
								<button type="button" onClick={() => toggleEditingComment(true)}>
									Edit
								</button>
							)}
							{/* This is to add an invisible div so that delete always stays in its same place. */}
							{user && user.id !== comment.authorId && user && user.admin && <div></div>}
							{((user && user.admin) || (user && user.id === comment.authorId)) && (
								<button type="button" onClick={deleteComment}>
									Delete
								</button>
							)}
						</div>
					</div>
				</>
			)}
			{editingComment && (
				<>
					<form action={patchComment} className={style.editorForm}>
						<Editor
							apiKey={import.meta.env.VITE_TINY_KEY}
							onInit={(_evt, editor) => {
								editorRef.current = editor;
								checkContent(editor);
							}}
							onEditorChange={(_value, editor) => checkContent(editor)}
							initialValue={comment.content}
							textareaName="content"
							init={{
								menubar: 'format edit',
								height: '250px',
								content_style: 'body {font-size: 1.25rem;}',
							}}
						></Editor>
						<div className={style.buttons}>
							<button type="button" onClick={() => toggleEditingComment(false)}>
								Back
							</button>
							<button type="submit" disabled={!hasContent}>
								Update
							</button>
						</div>
					</form>
				</>
			)}
		</div>
	);
}
