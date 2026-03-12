import { motion } from 'framer-motion'
import { contactMethods } from '../data/contact'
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

function Contact() {
  const [copiedId, setCopiedId] = useState<string | null>(null)

  const handleCopy = (text: string, id: string) => {
    navigator.clipboard.writeText(text)
    setCopiedId(id)
    setTimeout(() => setCopiedId(null), 2000)
  }

  const handleClick = (method: typeof contactMethods[0]) => {
    if (method.action === 'copy') {
      handleCopy(method.value, method.id)
    } else if (method.action === 'link' && method.url) {
      window.open(method.url, '_blank')
    }
  }

  return (
    <div className="contact">
      <motion.div
        className="contact-container"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        {/* 页面标题 */}
        <motion.div
          className="contact-header"
          variants={itemVariants}
        >
          <span className="contact-subtitle">联系方式</span>
          <h1 className="contact-title">
            <span className="gradient-text">保持联络</span>
          </h1>
          <p className="contact-description">
            期待与您交流产品、技术，或探索合作机会
          </p>
        </motion.div>

        {/* 联系方式卡片 */}
        <motion.div
          className="contact-grid"
          variants={containerVariants}
        >
          {contactMethods.map((method) => (
            <motion.div
              key={method.id}
              className="contact-card"
              variants={itemVariants}
              whileHover={{ y: -4 }}
              onClick={() => handleClick(method)}
            >
              <div className="contact-card-icon">{method.icon}</div>
              <h3 className="contact-card-name">{method.name}</h3>
              <p className="contact-card-value">{method.value}</p>
              <p className="contact-card-description">{method.description}</p>
              <div className="contact-card-action">
                {copiedId === method.id ? (
                  <span className="action-text copied">已复制 ✓</span>
                ) : method.action === 'copy' ? (
                  <span className="action-text">点击复制</span>
                ) : (
                  <span className="action-text">点击访问 →</span>
                )}
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* 底部信息 */}
        <motion.div
          className="contact-footer"
          variants={itemVariants}
        >
          <div className="contact-info">
            <div className="info-item">
              <span className="info-icon">📍</span>
              <span>北京 · 中国</span>
            </div>
            <div className="info-item">
              <span className="info-icon">⏰</span>
              <span>UTC+8 · 24小时内回复</span>
            </div>
            <div className="info-item">
              <span className="info-icon">💼</span>
              <span>开放新机会</span>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </div>
  )
}

export default Contact
