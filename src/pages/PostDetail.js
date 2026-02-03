import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'

const API_BASE = 'https://jsonplaceholder.typicode.com'

function PostDetail() {
  const { id } = useParams()
  const [post, setPost] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  const [comments, setComments] = useState([])
  const [commentsLoaded, setCommentsLoaded] = useState(false)
  const [commentsLoading, setCommentsLoading] = useState(false)
  const [commentsError, setCommentsError] = useState('')
  const [showComments, setShowComments] = useState(false)
  const simpleEmails = ['user@mail.com', 'author@mail.com']

  useEffect(() => {
    let ignore = false

    const loadPost = async () => {
      setLoading(true)
      setError('')
      try {
        const response = await fetch(`${API_BASE}/posts/${id}`)
        if (!response.ok) {
          throw new Error('Fetch failed')
        }
        const data = await response.json()
        if (!ignore) {
          setPost(data)
        }
      } catch (err) {
        if (!ignore) {
          setError('Не удалось загрузить пост.')
        }
      } finally {
        if (!ignore) {
          setLoading(false)
        }
      }
    }

    loadPost()

    return () => {
      ignore = true
    }
  }, [id])

  useEffect(() => {
    setComments([])
    setCommentsLoaded(false)
    setCommentsLoading(false)
    setCommentsError('')
    setShowComments(false)
  }, [id])

  const handleLoadComments = async () => {
    if (commentsLoaded) {
      setShowComments((prev) => !prev)
      return
    }

    setCommentsLoading(true)
    setCommentsError('')
    setShowComments(true)

    try {
      const response = await fetch(`${API_BASE}/posts/${id}/comments?_limit=3`)
      if (!response.ok) {
        throw new Error('Fetch failed')
      }
      const data = await response.json()
      setComments(data)
      setCommentsLoaded(true)
    } catch (err) {
      setCommentsError('Не удалось загрузить комментарии.')
    } finally {
      setCommentsLoading(false)
    }
  }

  return (
    <section className="page">
      <div className="page-header">
        <Link to="/posts" className="back-link">
          ← К списку постов
        </Link>
      </div>

      {loading && <p className="status">Загрузка...</p>}
      {!loading && error && <p className="status status-error">{error}</p>}

      {!loading && !error && post && (
        <article className="card post-detail">
          <h1>{post.title}</h1>
          <p className="post-body">{post.body}</p>

          <button className="link-button" type="button" onClick={handleLoadComments}>
            {showComments ? 'Скрыть комментарии' : 'Показать комментарии'}
          </button>

          {showComments && (
            <div className="comments">
              {commentsLoading && <p className="status">Загрузка комментариев...</p>}
              {!commentsLoading && commentsError && (
                <p className="status status-error">{commentsError}</p>
              )}
              {!commentsLoading && !commentsError && commentsLoaded && (
                <ul className="comments-list">
                  {comments.map((comment) => (
                    <li key={comment.id} className="comment-card">
                      <p className="comment-name">{comment.name}</p>
                      <p className="comment-email">
                        {simpleEmails[comment.id % simpleEmails.length]}
                      </p>
                      <p>{comment.body}</p>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          )}
        </article>
      )}
    </section>
  )
}

export default PostDetail
