import './Dashboard.css';

const defaultStats = [
  { id: 1, title: 'کاربران کل', value: '۱,۲۳۴', change: '+۱۲٪', trend: 'up' },
  { id: 2, title: 'سفارشات', value: '۵۶۷', change: '+۸٪', trend: 'up' },
  { id: 3, title: 'فروش', value: '۹۸,۷۶۵,۰۰۰ تومان', change: '+۱۵٪', trend: 'up' },
  { id: 4, title: 'محصولات', value: '۲۳۴', change: '-۳٪', trend: 'down' },
];

export default function Dashboard({ stats = defaultStats }) {
  return (
    <div className="dashboard">
      <header className="dashboard-header">
        <h1>داشبورد مدیریت</h1>
        <div className="header-actions">
          <button className="notification-btn">🔔</button>
          <button className="search-btn">🔍</button>
        </div>
      </header>

      <main className="dashboard-content">
        <section className="stats-grid">
          {stats.map((stat) => (
            <div key={stat.id} className="stat-card">
              <div className="stat-header">
                <h3 className="stat-title">{stat.title}</h3>
                <span className={`stat-change ${stat.trend}`}>{stat.change}</span>
              </div>
              <p className="stat-value">{stat.value}</p>
            </div>
          ))}
        </section>

        <section className="content-grid">
          <div className="card">
            <h2>آخرین سفارشات</h2>
            <div className="table-container">
              <table className="data-table">
                <thead>
                  <tr>
                    <th>شماره سفارش</th>
                    <th>مشتری</th>
                    <th>مبلغ</th>
                    <th>وضعیت</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>#۱۲۳۴</td>
                    <td>علی محمدی</td>
                    <td>۱,۲۵۰,۰۰۰ تومان</td>
                    <td><span className="status success">تکمیل شده</span></td>
                  </tr>
                  <tr>
                    <td>#۱۲۳۵</td>
                    <td>مریم احمدی</td>
                    <td>۸۹۰,۰۰۰ تومان</td>
                    <td><span className="status warning">در حال پردازش</span></td>
                  </tr>
                  <tr>
                    <td>#۱۲۳۶</td>
                    <td>رضا کریمی</td>
                    <td>۲,۱۰۰,۰۰۰ تومان</td>
                    <td><span className="status info">ارسال شده</span></td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          <div className="card">
            <h2>فعالیت‌های اخیر</h2>
            <ul className="activity-list">
              <li className="activity-item">
                <span className="activity-icon">👤</span>
                <div className="activity-content">
                  <p className="activity-text">کاربر جدید ثبت‌نام کرد</p>
                  <span className="activity-time">۵ دقیقه پیش</span>
                </div>
              </li>
              <li className="activity-item">
                <span className="activity-icon">🛒</span>
                <div className="activity-content">
                  <p className="activity-text">سفارش جدید ثبت شد</p>
                  <span className="activity-time">۱۵ دقیقه پیش</span>
                </div>
              </li>
              <li className="activity-item">
                <span className="activity-icon">💰</span>
                <div className="activity-content">
                  <p className="activity-text">پرداخت موفق انجام شد</p>
                  <span className="activity-time">۱ ساعت پیش</span>
                </div>
              </li>
            </ul>
          </div>
        </section>
      </main>
    </div>
  );
}
