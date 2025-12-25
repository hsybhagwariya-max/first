import './App.css'

function App() {
  return (
    <div className="page">
      {/* ❄️ 雪花 */}
      <div className="snow">
        {Array.from({ length: 50 }).map((_, i) => (
          <span key={i} style={{
            left: `${Math.random() * 100}%`,
            animationDuration: `${6 + Math.random() * 6}s`,
            animationDelay: `${Math.random() * 6}s`,
            opacity: Math.random(),
            transform: `scale(${0.5 + Math.random()})`
          }} />
        ))}
      </div>

      {/* 🎄 卡片 */}
      <div className="card">
        <h1>🎄 圣诞夜</h1>
        <h2>A Warm December Night</h2>

        <p>雪落在窗外，</p>
        <p>灯光在屋内闪烁。</p>
        <p>这一刻，世界慢了下来。</p>

        <br />

        <p>愿你被温柔包围，</p>
        <p>也被思念的人惦记。</p>

        <div className="footer">
          ❄️ May your winter be soft and bright ❄️
        </div>
      </div>
    </div>
  )
}

export default App
