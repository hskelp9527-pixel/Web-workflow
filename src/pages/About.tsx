import { motion } from 'framer-motion'
import { experiences } from '../data/experience'

// 动画变体
const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15
    }
  }
}

const itemVariants = {
  hidden: { opacity: 0, x: -20 },
  visible: {
    opacity: 1,
    x: 0,
    transition: {
      duration: 0.4,
      ease: [0.25, 0.1, 0.25, 1]
    }
  }
}

function About() {
  const workExperiences = experiences.filter(e => e.type === 'work')
  const educationExperiences = experiences.filter(e => e.type === 'education')

  return (
    <div className="about">
      <motion.div
        className="about-container"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        {/* 页面标题 */}
        <motion.div
          className="about-header"
          variants={itemVariants}
        >
          <span className="about-subtitle">关于我</span>
          <h1 className="about-title">
            <span className="gradient-text">经历与成长</span>
          </h1>
          <p className="about-description">
            从技术背景转型产品，用数据和用户思维驱动决策
          </p>
        </motion.div>

        {/* 工作经历 */}
        <motion.div
          className="about-section"
          variants={itemVariants}
        >
          <div className="section-header">
            <div className="section-icon work-icon">💼</div>
            <h2 className="section-title">工作经历</h2>
          </div>

          <div className="timeline">
            {workExperiences.map((exp, index) => (
              <motion.div
                key={exp.id}
                className="timeline-item"
                variants={itemVariants}
              >
                <div className="timeline-dot" />
                <div className="timeline-card glass-card">
                  <div className="timeline-period">{exp.period}</div>
                  <h3 className="timeline-title">{exp.title}</h3>
                  <div className="timeline-role">{exp.role}</div>
                  <p className="timeline-description">{exp.description}</p>
                  {exp.achievements && (
                    <ul className="timeline-achievements">
                      {exp.achievements.map((achievement, i) => (
                        <li key={i}>{achievement}</li>
                      ))}
                    </ul>
                  )}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* 教育背景 */}
        <motion.div
          className="about-section"
          variants={itemVariants}
        >
          <div className="section-header">
            <div className="section-icon education-icon">🎓</div>
            <h2 className="section-title">教育背景</h2>
          </div>

          <div className="timeline">
            {educationExperiences.map((exp, index) => (
              <motion.div
                key={exp.id}
                className="timeline-item"
                variants={itemVariants}
              >
                <div className="timeline-dot education-dot" />
                <div className="timeline-card glass-card">
                  <div className="timeline-period">{exp.period}</div>
                  <h3 className="timeline-title">{exp.title}</h3>
                  <div className="timeline-role">{exp.role}</div>
                  <p className="timeline-description">{exp.description}</p>
                  {exp.achievements && (
                    <ul className="timeline-achievements">
                      {exp.achievements.map((achievement, i) => (
                        <li key={i}>{achievement}</li>
                      ))}
                    </ul>
                  )}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </motion.div>
    </div>
  )
}

export default About
