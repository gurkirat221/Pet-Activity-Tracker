import React, { useState } from 'react'

const API = 'http://localhost:4000/api';

export default function Chatbot() {
  const [sessionId] = useState(()=> (Math.random().toString(36).slice(2)));
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState([
    {role:'assistant', content:'Hi! Ask me about walks, meals, meds.'}
  ]);

  const send = async (e) => {
    e.preventDefault();
    if(!input.trim()) return;
    const me = { role:'user', content: input };
    setMessages(m=>[...m, me]);
    setInput("");
    const r = await fetch(`${API}/chat`, {
      method:'POST', headers:{'Content-Type':'application/json'},
      body: JSON.stringify({ sessionId, message: me.content })
    });
    const j = await r.json();
    if(j.reply){
      setMessages(m=>[...m, { role:'assistant', content: j.reply }]);
    }
  };

  return (
    <div className="card">
      <h2 className="title">AI Chatbot</h2>
      <div style={{display:'flex', flexDirection:'column', gap:8, maxHeight:220, overflowY:'auto', border:'1px solid #f3f4f6', borderRadius:12, padding:8}}>
        {messages.map((m,i)=>(
          <div key={i} style={{
            alignSelf:m.role==='user'?'flex-end':'flex-start',
            background:m.role==='user'?'#e5f6ff':'#f3f4f6',
            padding:'8px 10px', borderRadius:12, maxWidth:'80%'
          }}>
            <div style={{fontSize:'.8rem', color:'var(--muted)'}}>{m.role}</div>
            <div>{m.content}</div>
          </div>
        ))}
      </div>
      <form onSubmit={send} className="row" style={{marginTop:8}}>
        <input value={input} onChange={e=>setInput(e.target.value)} placeholder="Ask about today..." />
        <button>Send</button>
      </form>
    </div>
  )
}
