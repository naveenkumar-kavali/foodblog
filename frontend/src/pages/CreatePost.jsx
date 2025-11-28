import { useState, useRef } from 'react';
import axios from '../api/api';
import ReactQuill from 'react-quill';
import 'react-quill/dist/quill.snow.css';

export default function CreatePost() {
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [images, setImages] = useState([]);
  const [tags, setTags] = useState('');

  // ✅ Create a ref for ReactQuill
  const quillRef = useRef();

  const handleFileChange = (e) => {
    setImages(e.target.files);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const formData = new FormData();
    formData.append('title', title);
    formData.append('content', content);

    if (images.length > 0) {
      formData.append('image', images[0]); // send only one file with field name 'image'
    }

    try {
      const res = await axios.post('/posts', formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });
      alert('Post created!');
      console.log(res.data);
      // Reset form if needed
      // setTitle('');
      // setContent('');
      // setTags('');
      // setImages([]);
    } catch (err) {
      console.error(err);
      alert('Error creating post');
    }
  };

  return (
    <div className="container mt-4">
      <h2>Create New Post</h2>
      <form onSubmit={handleSubmit}>
        <div className="mb-3">
          <label className="form-label">Title</label>
          <input
            type="text"
            placeholder="Enter title"
            value={title}
            onChange={e => setTitle(e.target.value)}
            required
            className="form-control"
          />
        </div>

        <div className="mb-3">
          <label className="form-label">Content</label>
          {/* ✅ Pass the ref to ReactQuill */}
          <ReactQuill
            ref={quillRef}
            value={content}
            onChange={setContent}
            className="mb-3"
          />
        </div>

        <div className="mb-3">
          <label className="form-label">Tags (comma separated)</label>
          <input
            type="text"
            placeholder="e.g. Italian, Pasta, Quick"
            value={tags}
            onChange={e => setTags(e.target.value)}
            className="form-control"
          />
        </div>

        <div className="mb-3">
          <label className="form-label">Images</label>
          <input
            type="file"
            onChange={handleFileChange}
            className="form-control"
          />
        </div>

        <button type="submit" className="btn btn-primary">Create Post</button>
      </form>
    </div>
  );
}
