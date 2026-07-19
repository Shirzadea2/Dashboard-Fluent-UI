import { useState } from 'react';
import './Sidebar.css';

const defaultMenuItems = [
  { id: 'dashboard', label: 'داشبورد', icon: '📊' },
  { id: 'users', label: 'کاربران', icon: '👥' },
  { id: 'products', label: 'محصولات', icon: '📦' },
  { id: 'orders', label: 'سفارشات', icon: '🛒' },
  { id: 'analytics', label: 'تحلیل و آمار', icon: '📈' },
  { id: 'settings', label: 'تنظیمات', icon: '⚙️' },
];

export default function Sidebar({ 
  menuItems = defaultMenuItems, 
  activeItem, 
  onMenuItemClick,
  collapsed = false,
  onToggleCollapse 
}) {
  const [isOpen, setIsOpen] = useState(true);

  const handleToggle = () => {
    if (onToggleCollapse) {
      onToggleCollapse(!collapsed);
    } else {
      setIsOpen(!isOpen);
    }
  };

  const isCollapsed = collapsed !== undefined ? collapsed : !isOpen;

  return (
    <aside className={`sidebar ${isCollapsed ? 'collapsed' : ''}`}>
      <div className="sidebar-header">
        {!isCollapsed && <h2 className="logo">پنل مدیریت</h2>}
        <button 
          className="toggle-btn" 
          onClick={handleToggle}
          title={isCollapsed ? 'باز کردن منو' : 'بستن منو'}
        >
          {isCollapsed ? '◀' : '▶'}
        </button>
      </div>

      <nav className="sidebar-nav">
        <ul className="menu-list">
          {menuItems.map((item) => (
            <li key={item.id} className="menu-item">
              <button
                className={`menu-link ${activeItem === item.id ? 'active' : ''}`}
                onClick={() => onMenuItemClick && onMenuItemClick(item.id)}
                title={isCollapsed ? item.label : ''}
              >
                <span className="menu-icon">{item.icon}</span>
                {!isCollapsed && <span className="menu-label">{item.label}</span>}
              </button>
            </li>
          ))}
        </ul>
      </nav>

      <div className="sidebar-footer">
        {!isCollapsed && (
          <div className="user-info">
            <div className="avatar">👤</div>
            <div className="user-details">
              <span className="user-name">کاربر نمونه</span>
              <span className="user-role">مدیر سیستم</span>
            </div>
          </div>
        )}
      </div>
    </aside>
  );
}
