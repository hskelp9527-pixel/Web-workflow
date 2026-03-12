import { motion } from 'framer-motion'
import { cases } from '../data/cases'
import { useState } from 'react'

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

function Cases() {
  const [selectedCaseId, setSelectedCaseId] = useState(cases[0]?.id || '')
  const selectedCase = cases.find(c => c.id === selectedCaseId)

  return (
    <div className="cases">
      <motion.div
        className="cases-container"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        {/* 页面标题 */}
        <motion.div
          className="cases-header"
          variants={itemVariants}
        >
          <span className="cases-subtitle">工作案例</span>
          <h1 className="cases-title">
            <span className="gradient-text">深度案例分析</span>
          </h1>
          <p className="cases-description">
            拆解产品实战案例，还原问题分析到解决方案的完整思考过程
          </p>
        </motion.div>

        {/* 案例选择器 */}
        <motion.div
          className="case-selector"
          variants={itemVariants}
        >
          {cases.map((caseItem) => (
            <button
              key={caseItem.id}
              className={`case-tab ${selectedCaseId === caseItem.id ? 'active' : ''}`}
              onClick={() => setSelectedCaseId(caseItem.id)}
            >
              {caseItem.title.split('：')[0]}
            </button>
          ))}
        </motion.div>

        {/* 案例内容 */}
        {selectedCase && (
          <motion.div
            key={selectedCaseId}
            className="case-content"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.3 }}
          >
            <h2 className="case-title">{selectedCase.title}</h2>

            {selectedCase.sections.map((section, index) => (
              <motion.div
                key={index}
                className="case-section"
                variants={itemVariants}
              >
                <h3 className="case-section-title">
                  <span className="section-number">{index + 1}</span>
                  {section.title}
                </h3>

                {section.type === 'text' ? (
                  <div className="case-section-text">
                    {section.content.split('\n\n').map((paragraph, pIndex) => (
                      <p key={pIndex}>{paragraph}</p>
                    ))}
                  </div>
                ) : section.type === 'data' ? (
                  <div className="case-section-data">
                    {section.items?.map((item, iIndex) => (
                      <div
                        key={iIndex}
                        className={`data-item ${item.highlight ? 'highlight' : ''}`}
                      >
                        <span className="data-label">{item.label}</span>
                        <span className="data-value">{item.value}</span>
                      </div>
                    ))}
                  </div>
                ) : null}
              </motion.div>
            ))}
          </motion.div>
        )}
      </motion.div>
    </div>
  )
}

export default Cases
