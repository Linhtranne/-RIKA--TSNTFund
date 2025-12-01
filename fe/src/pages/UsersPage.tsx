import React from 'react'

const mockUsers = [
  {
    name: 'adscascd',
    email: 'tuhithanahihi@gmail.com',
    role: 'user',
    status: 'active',
    createdAt: '28/11/2025',
  },
  {
    name: 'ahaaha122',
    email: 'vubinb2005mt@gmail.com',
    role: 'user',
    status: 'active',
    createdAt: '25/11/2025',
  },
  {
    name: 'user',
    email: 'user@rika.vn',
    role: 'user',
    status: 'active',
    createdAt: '25/11/2025',
  },
  {
    name: 'editor',
    email: 'editor@rika.vn',
    role: 'editor',
    status: 'active',
    createdAt: '25/11/2025',
  },
  {
    name: 'admin',
    email: 'admin@rika.vn',
    role: 'admin',
    status: 'active',
    createdAt: '25/11/2025',
  },
]

const UsersPage: React.FC = () => {
  return (
    <div className="page">
      <div className="page-header">
        <h2>Quản lý người dùng</h2>
        <button className="primary-button">+ Thêm người dùng</button>
      </div>

      <div className="filters-row">
        <input className="input" placeholder="Tìm kiếm..." />
        <select className="input">
          <option>Tất cả trạng thái</option>
          <option>Active</option>
          <option>Inactive</option>
        </select>
        <select className="input">
          <option>Tất cả vai trò</option>
          <option>Admin</option>
          <option>Editor</option>
          <option>User</option>
        </select>
      </div>

      <div className="table-card">
        <table className="table">
          <thead>
            <tr>
              <th>User</th>
              <th>Email</th>
              <th>Vai trò</th>
              <th>Trạng thái</th>
              <th>Ngày tạo</th>
              <th>Thao tác</th>
            </tr>
          </thead>
          <tbody>
            {mockUsers.map((user) => (
              <tr key={user.email}>
                <td>
                  <div className="user-cell">
                    <div className="avatar avatar-circle">
                      {user.name.charAt(0).toUpperCase()}
                    </div>
                    <span>{user.name}</span>
                  </div>
                </td>
                <td>{user.email}</td>
                <td>
                  <span
                    className={`badge ${
                      user.role === 'admin'
                        ? 'badge-danger'
                        : user.role === 'editor'
                          ? 'badge-info'
                          : 'badge-secondary'
                    }`}
                  >
                    {user.role}
                  </span>
                </td>
                <td>
                  <span className="badge badge-success">{user.status}</span>
                </td>
                <td>{user.createdAt}</td>
                <td>
                  <button className="icon-button" aria-label="Edit user">
                    ✏️
                  </button>
                  <button className="icon-button danger" aria-label="Delete user">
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

export default UsersPage


