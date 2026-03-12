import { motion } from 'framer-motion'
import { projects } from '../data/projects'

// 动画变体
const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1
    }
  }
}

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.4,
      ease: [0.25, 0.1, 0.25, 1]
    }
  }
}

function Projects() {
  return (
    <div className="projects">
      <motion.div
        className="projects-container"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        {/* 页面标题 */}
        <motion.div
          className="projects-header"
          variants={itemVariants}
        >
          <span className="projects-subtitle">项目经验</span>
          <h1 className="projects-title">
            <span className="gradient-text">产品项目展示</span>
          </h1>
          <p className="projects-description">
            从0到1的产品创新，用数据说话的增长案例
          </p>
        </motion.div>

        {/* 项目卡片网格 */}
        <motion.div
          className="projects-grid"
          variants={containerVariants}
        >
          {projects.map((project) => (
            <motion.div
              key={project.id}
              className="project-card"
              variants={itemVariants}
              whileHover={{ y: -4 }}
              transition={{ duration: 0.2 }}
            >
              {/* 卡片头部 */}
              <div className="project-card-header">
                <div className="project-tags">
                  {project.tags.map((tag, index) => (
                    <span key={index} className="project-tag">
                      {tag}
                    </span>
                  ))}
                </div>
                {project.caseId && (
                  <span className="project-case-badge">深度案例</span>
                )}
              </div>

              {/* 项目名称 */}
              <h3 className="project-name">{project.name}</h3>

              {/* 角色 */}
              <div className="project-role">
                <span className="role-icon">👤</span>
                {project.role}
              </div>

              {/* 简介 */}
              <p className="project-summary">{project.summary}</p>

              {/* 数据指标 */}
              <div className="project-stats">
                {Object.entries(project.stats).map(([key, value]) => (
                  <div key={key} className="stat-item">
                    <span className="stat-value">{value}</span>
                  </div>
                ))}
              </div>

              {/* 详情按钮 */}
              {project.caseId ? (
                <button className="project-btn">
                  查看案例分析
                  <span className="btn-arrow">→</span>
                </button>
              ) : (
                <div className="project-btn-placeholder" />
              )}
            </motion.div>
          ))}
        </motion.div>
      </motion.div>
    </div>
  )
}

export default Projects
