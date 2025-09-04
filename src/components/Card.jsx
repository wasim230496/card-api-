import React from 'react'
import './card.css'

const card = ({ post }) => {
  if (!post) {
    return <div>Loading...</div>;
  }
  return (
    <div className='card-container'>
      <div className='card'>
        <p className='userId'>UserId: {post.userId}</p>
        <p className='id'>Id: {post.id}</p>
        <h3 className='title'>title: {post.title}</h3>
      </div>
    </div>
  )
}

export default card