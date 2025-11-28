import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { Container } from 'react-bootstrap';
import API from '../api/api';

export default function PostDetails() {
  const { id } = useParams();
  const [post, setPost] = useState(null);

  useEffect(() => {
    API.get(`/posts/${id}`).then(res => setPost(res.data));
  }, [id]);

  if (!post) return <p className="text-center mt-5">Loading...</p>;

  return (
    <Container className="mt-4">
      <h2>{post.title}</h2>
      <p><strong>By:</strong> {post.author?.name}</p>

      {/* Display all images */}
      {post.images && post.images.length > 0 && (
        <div className="mb-3">
          {post.images.map((img, index) => (
            <img
              key={index}
              src={`http://localhost:5000/uploads/${img}`}
              alt={`image-${index}`}
              style={{ width: '100%', marginBottom: '10px' }}
            />
          ))}
        </div>
      )}

      <div dangerouslySetInnerHTML={{ __html: post.content }} />
    </Container>
  );
}
