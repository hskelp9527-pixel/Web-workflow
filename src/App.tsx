import { motion, AnimatePresence } from 'framer-motion'
import { useState } from 'react'
import './styles/global.css'
import './styles/components.css'
import './styles/home.css'
import './styles/about.css'
import './styles/projects.css'
import './styles/skills.css'
import './styles/cases.css'
import './styles/contact.css'
import Home from './pages/Home'
import About from './pages/About'
import Projects from './pages/Projects'
import Skills from './pages/Skills'
import Cases from './pages/Cases'
import Contact from './pages/Contact'

// 页面配置
const pages = [
  { id: 'home', label: '首页' },
  { id: 'about', label: '关于我' },
  { id: 'projects', label: '项目经验' },
  { id: 'skills', label: '技能特长' },
  { id: 'cases', label: '工作案例' },
  { id: 'contact', label: '联系方式' },
]

function App() {
  const [currentPage, setCurrentPage] = useState('home')
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  const handlePageChange = (pageId: string) => {
    setCurrentPage(pageId)
    setMobileMenuOpen(false)
  }

  return (
    <div className="app">
      {/* 导航栏 */}
      <motion.nav
        className="navbar bg-glass"
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.5, ease: 'easeOut' }}
      >
        <div className="container navbar-content">
          <div className="navbar-logo">张产品</div>

          {/* 桌面端菜单 */}
          <ul className="navbar-menu desktop-menu">
            {pages.map((page) => (
              <li key={page.id}>
                <motion.button
                  className={`nav-link ${currentPage === page.id ? 'active' : ''}`}
                  onClick={() => handlePageChange(page.id)}
                  whileHover={{ y: -2 }}
                  transition={{ duration: 0.2 }}
                >
                  {page.label}
                  {currentPage === page.id && (
                    <motion.div
                      className="nav-underline"
                      layoutId="underline"
                    />
                  )}
                </motion.button>
              </li>
            ))}
          </ul>

          {/* 移动端汉堡按钮 */}
          <button
            className="mobile-menu-btn"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle menu"
          >
            <motion.span
              className="hamburger-line"
              animate={mobileMenuOpen ? { rotate: 45, y: 8 } : { rotate: 0, y: 0 }}
            />
            <motion.span
              className="hamburger-line"
              animate={mobileMenuOpen ? { opacity: 0 } : { opacity: 1 }}
            />
            <motion.span
              className="hamburger-line"
              animate={mobileMenuOpen ? { rotate: -45, y: -8 } : { rotate: 0, y: 0 }}
            />
          </button>
        </div>
      </motion.nav>

      {/* 移动端菜单 */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <>
            <motion.div
              className="mobile-menu-overlay"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileMenuOpen(false)}
            />
            <motion.div
              className="mobile-menu"
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            >
              <ul className="mobile-menu-list">
                {pages.map((page, index) => (
                  <motion.li
                    key={page.id}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.05 }}
                  >
                    <button
                      className={`mobile-nav-link ${currentPage === page.id ? 'active' : ''}`}
                      onClick={() => handlePageChange(page.id)}
                    >
                      {page.label}
                    </button>
                  </motion.li>
                ))}
              </ul>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* 页面内容 */}
      <main className="main">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentPage}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.35 }}
            className="page"
          >
            {currentPage === 'home' && <Home />}
            {currentPage === 'about' && <About />}
            {currentPage === 'projects' && <Projects />}
            {currentPage === 'skills' && <Skills />}
            {currentPage === 'cases' && <Cases />}
            {currentPage === 'contact' && <Contact />}
          </motion.div>
        </AnimatePresence>
      </main>
    </div>
  )
}

export default App
