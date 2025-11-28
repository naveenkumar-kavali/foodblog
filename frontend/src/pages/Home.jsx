import { useEffect, useState } from 'react';
import API from '../api/api';
import { Container, Row, Col } from 'react-bootstrap';
import PostCard from '../components/PostCard';

export default function Home() {
  const [posts, setPosts] = useState([]);

  useEffect(() => {
    API.get('/posts').then(res => setPosts(res.data.posts));
  }, []);

  return (
    <Container className="mt-4">
      <h2 className="text-center mb-4">Latest Recipes 🍳</h2>
      <Row>
        {posts.map(post => (
          <Col key={post._id} md={4} className="mb-4">
            <PostCard post={post} />
          </Col>
        ))}
      </Row>
    </Container>
  );
}
