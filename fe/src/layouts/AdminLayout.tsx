import React from 'react'
import { NavLink } from 'react-router-dom'
import logo from '../assets/images/logoTSNT-D3zK_hmW.jpg'
import './layout.css'

interface AdminLayoutProps {
  children: React.ReactNode
}

const AdminLayout: React.FC<AdminLayoutProps> = ({ children }) => {
  return (
    <div className="admin-shell">
      <aside className="admin-sidebar">
        <div className="sidebar-header">
          <img src={logo} alt="Thắp sáng niềm tin" className="sidebar-logo" />
          <div className="sidebar-title">
            <span className="sidebar-brand">Thắp sáng niềm tin</span>
            <span className="sidebar-subtitle">Admin Panel</span>
          </div>
        </div>

        <nav className="sidebar-nav">
          <NavLink
            to="/"
            className={({ isActive }) =>
              `nav-item ${isActive ? 'nav-item-active' : ''}`
            }
            end
          >
            <span className="nav-icon">📊</span>
            <span>Tổng quan</span>
          </NavLink>
          <NavLink
            to="/users"
            className={({ isActive }) =>
              `nav-item ${isActive ? 'nav-item-active' : ''}`
            }
          >
            <span className="nav-icon">👤</span>
            <span>Người dùng</span>
          </NavLink>
          <NavLink
            to="/posts"
            className={({ isActive }) =>
              `nav-item ${isActive ? 'nav-item-active' : ''}`
            }
          >
            <span className="nav-icon">📝</span>
            <span>Bài viết</span>
          </NavLink>
          <button className="nav-item as-button" type="button">
            <span className="nav-icon">📂</span>
            <span>Quản lý chuyên mục</span>
          </button>
          <button className="nav-item as-button" type="button">
            <span className="nav-icon">💬</span>
            <span>Diễn đàn</span>
          </button>
          <button className="nav-item as-button" type="button">
            <span className="nav-icon">💰</span>
            <span>Tài chính</span>
          </button>
          <button className="nav-item as-button" type="button">
            <span className="nav-icon">🎓</span>
            <span>Học bổng</span>
          </button>
          <button className="nav-item as-button" type="button">
            <span className="nav-icon">⚙️</span>
            <span>Cài đặt</span>
          </button>
        </nav>

        <div className="sidebar-footer">
          <button className="home-button">Về trang chủ</button>
        </div>
      </aside>

      <div className="admin-main">
        <header className="admin-header">
          <h1 className="admin-page-title">Dashboard</h1>
          <div className="admin-header-right">
            <button className="icon-button" aria-label="Thông báo">
              🔔
            </button>
            <div className="admin-user">
              <div className="avatar">A</div>
              <div className="admin-user-info">
                <div className="admin-user-name">admin</div>
                <div className="admin-user-email">admin@rika.vn</div>
              </div>
            </div>
          </div>
        </header>

        <main className="admin-content">{children}</main>
      </div>
    </div>
  )
}

export default AdminLayout


