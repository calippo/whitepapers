import ReactMarkdown from 'react-markdown'
import remarkGfm from 'remark-gfm'
import rehypeRaw from 'rehype-raw'
import content from '../content/whitepaper.md?raw'
import { FlowDiagram, AICodeIllustration, BuildProcessDiagram, CostComparisonChart } from './Illustrations'

// Replace markers with placeholder divs
const processedContent = content
  .replace('<!--ILLUSTRATION:ai-code-->', '\n\n<div data-illustration="ai-code"></div>\n\n')
  .replace('<!--ILLUSTRATION:flow-->', '\n\n<div data-illustration="flow"></div>\n\n')
  .replace('<!--ILLUSTRATION:build-process-->', '\n\n<div data-illustration="build-process"></div>\n\n')
  .replace('<!--ILLUSTRATION:cost-chart-->', '\n\n<div data-illustration="cost-chart"></div>\n\n')
  .replace(/<!--PAGEBREAK-->/g, '\n\n<div data-pagebreak="true"></div>\n\n')
  .replace(/---\n/g, '') // Remove remaining hr markers for cleaner print

const illustrations: Record<string, { component: React.ReactNode; caption: string }> = {
  'ai-code': {
    component: <AICodeIllustration />,
    caption: 'Sviluppo AI-driven: amplifichiamo l\'efficienza dei nostri team'
  },
  'flow': {
    component: <FlowDiagram />,
    caption: ''
  },
  'build-process': {
    component: <BuildProcessDiagram />,
    caption: ''
  },
  'cost-chart': {
    component: <CostComparisonChart />,
    caption: 'Confronto costi cumulativi: SaaS vs soluzione custom'
  }
}

export function Whitepaper() {
  return (
    <div className="whitepaper">
      <header className="whitepaper-header">
        <div className="logo">
          <svg viewBox="0 0 120 32" fill="none" xmlns="http://www.w3.org/2000/svg">
            <text x="0" y="26" fontFamily="'Space Grotesk', sans-serif" fontSize="28" fontWeight="600" fill="currentColor">buildo</text>
          </svg>
        </div>
        <div className="header-meta">
          <span className="doc-type">Whitepaper</span>
          <span className="doc-date">2026</span>
        </div>
      </header>

      <main className="whitepaper-content">
        <ReactMarkdown
          remarkPlugins={[remarkGfm]}
          rehypePlugins={[rehypeRaw]}
          components={{
            h1: ({children}) => <h1 className="title">{children}</h1>,
            h2: ({children}) => <h2 className="section-title">{children}</h2>,
            h3: ({children}) => <h3 className="subsection-title">{children}</h3>,
            h4: ({children}) => <h4 className="minor-title">{children}</h4>,
            blockquote: ({children}) => <blockquote className="callout">{children}</blockquote>,
            table: ({children}) => <div className="table-wrapper"><table>{children}</table></div>,
            hr: () => <div className="section-break" />,
            a: ({href, children}) => <a href={href} target="_blank" rel="noopener noreferrer">{children}</a>,
            div: ({node, ...props}) => {
              const propsRecord = props as Record<string, unknown>
              const illustrationId = propsRecord['data-illustration'] as string | undefined
              const isPagebreak = propsRecord['data-pagebreak'] === 'true'

              if (isPagebreak) {
                return <div className="page-break" aria-hidden="true" />
              }

              if (illustrationId && illustrations[illustrationId]) {
                const { component, caption } = illustrations[illustrationId]
                return (
                  <div className={`illustration-container ${illustrationId === 'flow' ? 'full-width' : ''}`}>
                    {component}
                    {caption && <p className="illustration-caption">{caption}</p>}
                  </div>
                )
              }
              return <div {...props} />
            }
          }}
        >
          {processedContent}
        </ReactMarkdown>
      </main>

      <footer className="whitepaper-footer">
        <div className="footer-content">
          <span>© 2026 Buildo</span>
          <span className="separator">·</span>
          <span>buildo.com</span>
        </div>
      </footer>
    </div>
  )
}
