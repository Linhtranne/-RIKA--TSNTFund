import React from 'react'

const DashboardPage: React.FC = () => {
  return (
    <div className="dashboard">
      <section className="stats-grid">
        <div className="stat-card">
          <div className="stat-label">Tổng người dùng</div>
          <div className="stat-value">5</div>
          <div className="stat-meta success">↑ 12% so với tháng trước</div>
        </div>
        <div className="stat-card">
          <div className="stat-label">Bài viết</div>
          <div className="stat-value">4</div>
          <div className="stat-meta success">↑ 8% so với tháng trước</div>
        </div>
        <div className="stat-card">
          <div className="stat-label">Bình luận</div>
          <div className="stat-value">0</div>
          <div className="stat-meta danger">↓ 3% so với tháng trước</div>
        </div>
        <div className="stat-card">
          <div className="stat-label">Lượt truy cập</div>
          <div className="stat-value">0</div>
          <div className="stat-meta success">↑ 25% so với tháng trước</div>
        </div>
      </section>

      <section className="dashboard-main-grid">
        <div className="panel">
          <div className="panel-header">
            <h2>Bài viết gần đây</h2>
          </div>
          <div className="panel-list">
            {[
              'Cùng Quỹ học bổng Thắp Sáng Niềm Tin góp Heo Vàng trao học bổng',
              'Thông báo bảo trì hệ thống',
              'Hướng dẫn sử dụng hệ thống',
              'Chào mừng đến với Quỹ thắp sáng niềm tin',
            ].map((title) => (
              <div className="post-row" key={title}>
                <div>
                  <div className="post-title">{title}</div>
                  <div className="post-date">25/11/2025</div>
                </div>
                <span className="badge badge-success">published</span>
              </div>
            ))}
          </div>
        </div>

        <div className="panel">
          <div className="panel-header">
            <h2>Người dùng mới</h2>
          </div>
          <div className="panel-list">
            {[
              { name: 'adscascd', email: 'tuhithanahihi@gmail.com' },
              { name: 'ahaaha122', email: 'vubinb2005mt@gmail.com' },
              { name: 'user', email: 'user@rika.vn' },
              { name: 'editor', email: 'editor@rika.vn' },
              { name: 'admin', email: 'admin@rika.vn' },
            ].map((user) => (
              <div className="user-row" key={user.email}>
                <div className="avatar avatar-circle">
                  {user.name.charAt(0).toUpperCase()}
                </div>
                <div className="user-main">
                  <div className="user-name">{user.name}</div>
                  <div className="user-email">{user.email}</div>
                </div>
                <span className="badge badge-success">active</span>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}

export default DashboardPage


