
import { useState, useRef, useEffect } from 'react'
export default function Chatbot(){ 
  const API = process.env.NEXT_PUBLIC_API_URL || ''
  const [open, setOpen] = useState(false)
  const [messages, setMessages] = useState([])
  const [input, setInput] = useState('')
  const boxRef = useRef(null)
  useEffect(()=>{ if(boxRef.current) boxRef.current.scrollTop = boxRef.current.scrollHeight },[messages])
  async function send(){
    if(!input.trim()) return
    const userMsg = input
    setMessages(prev => [...prev, {type:'user', text: userMsg}])
    setInput('')
    try{
      const resp = await fetch(`${API}/api/chat`, { method:'POST', headers:{'Content-Type':'application/json'}, body: JSON.stringify({ message: userMsg }) })
      const data = await resp.json()
      const reply = data.reply || data.message || 'No response'
      setMessages(prev => [...prev, {type:'bot', text: reply}])
    }catch(e){
      setMessages(prev => [...prev, {type:'bot', text: 'Chat service unavailable'}])
    }
  }
  return (
    <div>
      {!open && (<button className="chat-fab btn-gradient px-4 py-3 rounded-full" onClick={()=>setOpen(true)} aria-label="Open chat">Chat</button>)}
      {open && (
        <div className="chat-panel card">
          <div className="chat-window">
            <div className="p-4 flex items-center justify-between border-b" style={{borderColor:'rgba(0,0,0,0.06)'}}>
              <div className="font-semibold">PMIS Assistant</div>
              <button onClick={()=>setOpen(false)} className="px-3 py-1 rounded border">Close</button>
            </div>
            <div className="chat-messages" ref={boxRef}>
              {messages.map((m,i)=>( m.type==='user' ? <div key={i} className="user-msg">{m.text}</div> : <div key={i} className="bot-msg">{m.text}</div> ))}
            </div>
            <div className="chat-input">
              <input value={input} onChange={e=>setInput(e.target.value)} onKeyDown={e=> e.key==='Enter' && send()} className="w-full p-2 rounded border" placeholder="Ask about internships, eligibility..." />
              <button onClick={send} className="px-4 py-2 btn-gradient rounded">Send</button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
