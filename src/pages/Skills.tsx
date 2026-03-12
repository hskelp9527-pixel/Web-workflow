import { motion } from 'framer-motion'
import { skills } from '../data/skills'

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

function Skills() {
  return (
    <div className="skills">
      <motion.div
        className="skills-container"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        {/* 页面标题 */}
        <motion.div
          className="skills-header"
          variants={itemVariants}
        >
          <span className="skills-subtitle">技能特长</span>
          <h1 className="skills-title">
            <span className="gradient-text">专业能力图谱</span>
          </h1>
          <p className="skills-description">
            产品思维为核心，数据驱动为引擎，工具效率为保障
          </p>
        </motion.div>

        {/* 技能分组 */}
        <div className="skills-grid">
          {skills.map((skillGroup) => (
            <motion.div
              key={skillGroup.id}
              className="skill-group"
              variants={itemVariants}
            >
              {/* 分组标题 */}
              <div className="skill-group-header">
                <span className="skill-group-icon">{skillGroup.icon}</span>
                <h3 className="skill-group-title">{skillGroup.category}</h3>
              </div>

              {/* 技能列表 */}
              <div className="skill-list">
                {skillGroup.items.map((skill, index) => (
                  <div key={index} className="skill-item">
                    <div className="skill-info">
                      <span className="skill-name">{skill.name}</span>
                      <span className="skill-level">{skill.level}%</span>
                    </div>
                    <div className="skill-bar-bg">
                      <motion.div
                        className="skill-bar-fill"
                        initial={{ width: 0 }}
                        animate={{ width: `${skill.level}%` }}
                        transition={{
                          duration: 1,
                          delay: 0.5 + index * 0.1,
                          ease: [0.25, 0.1, 0.25, 1]
                        }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </div>
  )
}

export default Skills
