import { useState, useRef, useEffect } from "react"
import ReactMarkdown from "react-markdown"
import remarkGfm from "remark-gfm"
import { Prism as SyntaxHighlighter } from "react-syntax-highlighter"
import { vscDarkPlus } from "react-syntax-highlighter/dist/esm/styles/prism"

type Props = {
  back: () => void
}

type Message = {
  role: "user" | "ai"
  text: string
}

export default function ChatView({ back }: Props) {
  const [messages, setMessages] = useState<Message[]>([])
  const [input, setInput] = useState("")
  const [loading, setLoading] = useState(false)
  
  const scrollRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    scrollRef.current?.scrollIntoView({ behavior: "smooth" })
  }, [messages, loading])

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter' && !loading) sendMessage()
  }

  const sendMessage = async () => {
    if (!input.trim() || loading) return

    const userMsg: Message = { role: "user", text: input }
    setMessages(prev => [...prev, userMsg])
    setInput("")
    setLoading(true)

    try {
      const res = await fetch("http://localhost:8000/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ question: userMsg.text })
      })

      const data = await res.json()
      setMessages(prev => [...prev, { role: "ai", text: data.answer }])
    } catch {
      setMessages(prev => [...prev, { role: "ai", text: "Connection error. Please check your network." }])
    }

    setLoading(false)
  }

  // Custom component to handle code blocks with a Copy button
  const CodeBlock = ({ node, inline, className, children, ...props }: any) => {
    const match = /language-(\w+)/.exec(className || '')
    const [copied, setCopied] = useState(false)
    const codeString = String(children).replace(/\n$/, '')

    const handleCopy = () => {
      navigator.clipboard.writeText(codeString)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    }

    if (!inline && match) {
      return (
        <div className="code-block-wrapper">
          <div className="code-block-header">
            <span className="code-language">{match[1]}</span>
            <button className="copy-btn" onClick={handleCopy}>
              {copied ? "Copied!" : "Copy Code"}
            </button>
          </div>
          <SyntaxHighlighter
            {...props}
            style={vscDarkPlus}
            language={match[1]}
            PreTag="div"
            customStyle={{
              margin: 0,
              borderTopLeftRadius: 0,
              borderTopRightRadius: 0,
              borderBottomLeftRadius: '8px',
              borderBottomRightRadius: '8px',
              fontSize: '14px',
              padding: '16px'
            }}
          >
            {codeString}
          </SyntaxHighlighter>
        </div>
      )
    }
    return <code className={className} {...props}>{children}</code>
  }

  return (
    <div className="chat-container fade-in">
      <div className="chat-header">
        <button className="back-btn" onClick={back} title="Back to Dashboard">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="m15 18-6-6 6-6"/></svg>
        </button>
        <div className="header-info">
          <h3>AI Study Tutor</h3>
          <span className="online-status">● Active Session</span>
        </div>
      </div>

      <div className="chat-log">
        {messages.length === 0 && (
          <div className="chat-empty">
            <div className="empty-icon">👋</div>
            <p>Hi there! What are we studying today?</p>
          </div>
        )}

        {messages.map((m, i) => (
          <div key={i} className={`msg-row ${m.role}`}>
            <div className="msg-bubble">
              <ReactMarkdown 
                remarkPlugins={[remarkGfm]}
                components={{ code: CodeBlock }}
              >
                {m.text}
              </ReactMarkdown>
            </div>
          </div>
        ))}

        {loading && (
          <div className="msg-row ai">
            <div className="msg-bubble typing">
              <span className="dot"></span><span className="dot"></span><span className="dot"></span>
            </div>
          </div>
        )}
        <div ref={scrollRef} />
      </div>

      <div className="chat-input-area">
        <div className="input-wrapper">
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Ask a question or request an explanation..."
            disabled={loading}
            autoFocus
          />
          <button className="send-btn" onClick={sendMessage} disabled={!input.trim() || loading}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="m22 2-7 20-4-9-9-4Z"/><path d="M22 2 11 13"/></svg>
          </button>
        </div>
      </div>
    </div>
  )
}