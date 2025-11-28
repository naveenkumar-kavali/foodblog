import { useEffect, useState } from 'react';
import { Container, Row, Col } from 'react-bootstrap';
import API from '../api/api';
import PostCard from '../components/PostCard';

export default function MyRecipes() {
  const [posts, setPosts] = useState([]);

  useEffect(() => {
    fetchMyRecipes();
  }, []);

  const fetchMyRecipes = async () => {
  try {
    const res = await API.get('/posts?my=true'); // token already added

    setPosts(res.data.posts);
  } catch (err) {
    console.error(err);
  }
};


  const handleDelete = (deletedId) => {
    setPosts(posts.filter(post => post._id !== deletedId));
  };

  return (
    <Container className="mt-4">
      <h2 className="text-center mb-4">My Recipes 🍳</h2>
      <Row>
        {posts.map(post => (
          <Col key={post._id} md={4} className="mb-4">
            <PostCard post={post} onDelete={handleDelete} showEdit={true} />
          </Col>
        ))}
      </Row>
    </Container>
  );
}
