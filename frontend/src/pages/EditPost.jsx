import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import API from '../api/api';
import ReactQuill from 'react-quill';
import 'react-quill/dist/quill.snow.css';

export default function EditPost() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [tags, setTags] = useState('');
  const [image, setImage] = useState(null);

  useEffect(() => {
    API.get(`/posts/${id}`).then(res => {
      setTitle(res.data.title);
      setContent(res.data.content);
      setTags(res.data.tags.join(', '));
    });
  }, [id]);

  const handleFileChange = e => setImage(e.target.files[0]);

  const handleSubmit = async e => {
    e.preventDefault();
    const formData = new FormData();
    formData.append('title', title);
    formData.append('content', content);
    formData.append('tags', tags);
    if (image) formData.append('image', image);

    try {
      await API.put(`/posts/${id}`, formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });
      alert('Post updated!');
      navigate('/my-recipes');
    } catch (err) {
      console.error(err);
      alert('Error updating post');
    }
  };

  return (
    <div className="container mt-4">
      <h2>Edit Post</h2>
      <form onSubmit={handleSubmit}>
        <input type="text" placeholder="Title" value={title} onChange={e => setTitle(e.target.value)} className="form-control mb-3" />
        <ReactQuill value={content} onChange={setContent} className="mb-3" />
        <input type="text" placeholder="Tags" value={tags} onChange={e => setTags(e.target.value)} className="form-control mb-3" />
        <input type="file" onChange={handleFileChange} className="form-control mb-3" />
        <button type="submit" className="btn btn-primary">Update Post</button>
      </form>
    </div>
  );
}
