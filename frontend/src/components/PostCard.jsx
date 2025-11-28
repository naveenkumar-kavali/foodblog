import { Card, Button } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import { htmlToText } from 'html-to-text';

export default function PostCard({ post, onDelete, showEdit = false }) {

  const imageUrl =
    post.images && post.images.length > 0
      ? `http://localhost:5000/uploads/${post.images[0]}`
      : null;

  // Convert HTML content to plain text
  const previewText = post.excerpt
    ? post.excerpt
    : htmlToText(post.content || '', { wordwrap: false });

  return (
    <Card>
      {imageUrl && <Card.Img variant="top" src={imageUrl} alt={post.title} />}
      <Card.Body>
        <Card.Title>{post.title}</Card.Title>
        <Card.Text className="card-preview">{previewText}</Card.Text>
        <Button as={Link} to={`/post/${post._id}`} variant="primary">
          Read More
        </Button>
        {showEdit && (
  <div className="mt-2 d-flex justify-content-between">
    <Button
      as={Link}
      to={`/edit-post/${post._id}`}
      variant="warning"
      size="sm"
    >
      Edit
    </Button>
    <Button
      variant="danger"
      size="sm"
      onClick={() => onDelete(post._id)}
    >
      Delete
    </Button>
  </div>
)}

      </Card.Body>
    </Card>
  );
}
