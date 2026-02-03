import { Link, Navigate, Route, Routes } from 'react-router-dom'
import './App.css'
import PostsList from './pages/PostsList'
import PostDetail from './pages/PostDetail'

function NotFound() {
  return (
    <div className="card">
      <h2>Страница не найдена</h2>
      <p>
        Вернитесь к <Link to="/posts">списку постов</Link>.
      </p>
    </div>
  )
}

function App() {
  return (
    <div className="app">
      <header className="app-header">
        <Link to="/posts" className="brand-link">
          Nurs Blog
        </Link>
      </header>
      <main className="app-main">
        <Routes>
          <Route path="/" element={<Navigate to="/posts" replace />} />
          <Route path="/posts" element={<PostsList />} />
          <Route path="/posts/:id" element={<PostDetail />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
    </div>
  )
}

export default App
