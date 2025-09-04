import { useState, useEffect } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Card from './components/Card';


function App() {

  const [posts, setPosts] = useState([]) // State to store posts

  useEffect(() => {
    fetch('https://jsonplaceholder.typicode.com/posts')
      .then(response => response.json())
      .then(data => {
        console.log(data);
        setPosts(data)
      });

  }, []);



  return (
    <>
    <div className='cards-wrapper'>

      {posts.length > 0 ? (
        posts.map(post => (
          <Card key={post.id} post={post} />
        ))
      ) : (
        <p>Loading posts...</p>
      )}
      {/* <Card post={posts.length > 0 ? posts[0] : null}/> */}

    </div>
    </>
  )
}

export default App
