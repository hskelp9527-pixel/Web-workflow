import { motion } from 'framer-motion'
import { profile } from '../data/profile'

// 动画变体
const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
      delayChildren: 0.2
    }
  }
}

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5,
      ease: [0.25, 0.1, 0.25, 1]
    }
  }
}

function Home() {
  return (
    <motion.div
      className="home"
      variants={containerVariants}
      initial="hidden"
      animate="visible"
    >
      {/* 背景装饰 */}
      <div className="home-bg">
        <div className="home-bg-gradient home-bg-gradient-1" />
        <div className="home-bg-gradient home-bg-gradient-2" />
      </div>

      {/* 主内容区 */}
      <div className="home-content">
        {/* 头像 */}
        <motion.div
          className="home-avatar-wrapper"
          variants={itemVariants}
        >
          <div className="home-avatar">
            <img
              src={profile.avatar}
              alt={profile.name}
              className="home-avatar-img"
            />
            <div className="home-avatar-ring" />
          </div>
        </motion.div>

        {/* 姓名和定位 */}
        <motion.div
          className="home-header"
          variants={itemVariants}
        >
          <h1 className="home-name gradient-text">
            {profile.name}
          </h1>
          <p className="home-tagline">
            {profile.tagline}
          </p>
          <p className="home-bio">
            {profile.bio}
          </p>
        </motion.div>

        {/* 核心数据 */}
        <motion.div
          className="home-stats"
          variants={itemVariants}
        >
          <div className="stat-card glass-card">
            <div className="stat-value">{profile.stats.years}+</div>
            <div className="stat-label">年产品经验</div>
          </div>
          <div className="stat-divider" />
          <div className="stat-card glass-card">
            <div className="stat-value">{profile.stats.projects}</div>
            <div className="stat-label">成功项目</div>
          </div>
        </motion.div>

        {/* 亮点标签 */}
        <motion.div
          className="home-highlights"
          variants={itemVariants}
        >
          {profile.highlights.map((highlight, index) => (
            <div key={index} className="highlight-tag">
              <span className="highlight-icon">✦</span>
              {highlight}
            </div>
          ))}
        </motion.div>

        {/* CTA 按钮 */}
        <motion.div
          className="home-cta"
          variants={itemVariants}
        >
          <button className="btn btn-primary">
            查看项目经验
          </button>
          <button className="btn btn-secondary">
            联系我
          </button>
        </motion.div>
      </div>
    </motion.div>
  )
}

export default Home
