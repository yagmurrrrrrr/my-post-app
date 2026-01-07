import React from 'react';

const PostList = ({ posts }) => {
  // Eğer filtreleme sonucu hiçbir şey bulunamazsa bu yazı çıkar
  if (posts.length === 0) {
    return <p style={{ textAlign: 'center', color: '#666' }}>Eşleşen sonuç bulunamadı.</p>;
  }

  return (
    <div style={{ display: 'grid', gap: '20px' }}>
      {posts.map((post) => (
        <div 
          key={post.id} 
          style={{ 
            padding: '20px', 
            border: '1px solid #eee', 
            borderRadius: '10px',
            boxShadow: '0 2px 4px rgba(0,0,0,0.05)',
            backgroundColor: '#fff'
          }}
        >
          <h3 style={{ textTransform: 'capitalize', color: '#2c3e50', marginTop: 0 }}>
            {post.title}
          </h3>
          <p style={{ color: '#555', lineHeight: '1.5' }}>
            {post.body}
          </p>
        </div>
      ))}
    </div>
  );
};

export default PostList;