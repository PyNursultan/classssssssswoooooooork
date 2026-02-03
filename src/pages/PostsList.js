import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'

const API_BASE = 'https://jsonplaceholder.typicode.com'

function PostsList() {
  const [posts, setPosts] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    let ignore = false

    const loadPosts = async () => {
      try {
        const response = await fetch(`${API_BASE}/posts?_limit=6`)
        if (!response.ok) {
          throw new Error('Fetch failed')
        }
        const data = await response.json()
        if (!ignore) {
          setPosts(data)
        }
      } catch (err) {
        if (!ignore) {
          setError('Не удалось загрузить список постов.')
        }
      } finally {
        if (!ignore) {
          setLoading(false)
        }
      }
    }

    loadPosts()

    return () => {
      ignore = true
    }
  }, [])

  return (
    <section className="page">
      <div className="page-header">
        <h1>Список постов</h1>
      </div>

      {loading && <p className="status">Загрузка...</p>}
      {!loading && error && <p className="status status-error">{error}</p>}

      {!loading && !error && (
        <ul className="posts-grid">
          {posts.map((post) => (
            <li key={post.id} className="card post-card">
              <h2 className="post-title">{post.title}</h2>
              <Link className="link-button" to={`/posts/${post.id}`}>
                Открыть пост
              </Link>
            </li>
          ))}
        </ul>
      )}
    </section>
  )
}

export default PostsList
