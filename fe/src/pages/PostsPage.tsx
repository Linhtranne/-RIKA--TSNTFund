import React from 'react'

const mockPosts = [
  {
    title: 'Cùng Quỹ học bổng Thắp Sáng Niềm Tin góp Heo Vàng trao học bổng',
    author: 'admin',
    status: 'published',
    createdAt: '25/11/2025',
  },
  {
    title: 'Thông báo bảo trì hệ thống',
    author: 'admin',
    status: 'published',
    createdAt: '25/11/2025',
  },
  {
    title: 'Hướng dẫn sử dụng hệ thống',
    author: 'editor',
    status: 'draft',
    createdAt: '24/11/2025',
  },
]

const PostsPage: React.FC = () => {
  return (
    <div className="page">
      <div className="page-header">
        <h2>Quản lý bài viết</h2>
        <button className="primary-button">+ Thêm bài viết</button>
      </div>

      <div className="filters-row">
        <input className="input" placeholder="Tìm kiếm bài viết..." />
        <select className="input">
          <option>Tất cả trạng thái</option>
          <option>Published</option>
          <option>Draft</option>
        </select>
      </div>

      <div className="table-card">
        <table className="table">
          <thead>
            <tr>
              <th>Tiêu đề</th>
              <th>Tác giả</th>
              <th>Trạng thái</th>
              <th>Ngày tạo</th>
              <th>Thao tác</th>
            </tr>
          </thead>
          <tbody>
            {mockPosts.map((post) => (
              <tr key={post.title}>
                <td>{post.title}</td>
                <td>{post.author}</td>
                <td>
                  <span
                    className={`badge ${
                      post.status === 'published' ? 'badge-success' : 'badge-secondary'
                    }`}
                  >
                    {post.status}
                  </span>
                </td>
                <td>{post.createdAt}</td>
                <td>
                  <button className="icon-button" aria-label="Edit post">
                    ✏️
                  </button>
                  <button className="icon-button danger" aria-label="Delete post">
                    🗑️
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}

export default PostsPage


