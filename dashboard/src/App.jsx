import { useState } from 'react'
import Sidebar from './components/Sidebar'
import Dashboard from './components/Dashboard'
import './App.css'

function App() {
  const [activeMenu, setActiveMenu] = useState('dashboard');
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);

  // منوهای سفارشی - به راحتی قابل تغییر
  const customMenuItems = [
    { id: 'dashboard', label: 'داشبورد', icon: '📊' },
    { id: 'users', label: 'کاربران', icon: '👥' },
    { id: 'products', label: 'محصولات', icon: '📦' },
    { id: 'orders', label: 'سفارشات', icon: '🛒' },
    { id: 'analytics', label: 'تحلیل و آمار', icon: '📈' },
    { id: 'settings', label: 'تنظیمات', icon: '⚙️' },
  ];

  const handleMenuItemClick = (itemId) => {
    setActiveMenu(itemId);
  };

  const handleToggleSidebar = (collapsed) => {
    setSidebarCollapsed(collapsed);
  };

  return (
    <div className="app" dir="rtl">
      <Sidebar 
        menuItems={customMenuItems}
        activeItem={activeMenu}
        onMenuItemClick={handleMenuItemClick}
        collapsed={sidebarCollapsed}
        onToggleCollapse={handleToggleSidebar}
      />
      <main 
        className={`main-content ${sidebarCollapsed ? 'sidebar-collapsed' : ''}`}
      >
        <Dashboard />
      </main>
    </div>
  )
}

export default App
