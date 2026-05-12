"use client"; // 클릭 이벤트 등을 위해 클라이언트 컴포넌트로 지정

import { useState, } from "react";

export default function ChatBot() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    { role: "bot", text: "안녕하세요! 도로 안전 관제에 대해 궁금한 점을 물어보세요.", time: "" }
  ]);
  const [input, setInput] = useState("");

  // 현재 시간 구하기 (기존 getCurrentTime 로직)
  const getCurrentTime = () => {
    const now = new Date();
    return now.toLocaleTimeString("ko-KR", { hour: "2-digit", minute: "2-digit" });
  };

  const handleSend = () => {
    if (!input.trim()) return;
    const time = getCurrentTime();
    
    // 사용자 메시지 추가
    setMessages([...messages, { role: "user", text: input, time }]);
    setInput("");

    // 봇 응답 시뮬레이션
    setTimeout(() => {
      setMessages(prev => [...prev, { role: "bot", text: "현재 도로 상황을 분석 중입니다.", time: getCurrentTime() }]);
    }, 1000);
  };

  return (
    <>
      <div 
        id="chat-bubble" 
        onClick={() => setIsOpen(true)}
        style={{ 
            position: 'fixed', 
            bottom: '30px', 
            right: '30px', 
            zIndex: 9999, // 매우 높게 설정
            cursor: 'pointer' // 마우스 커서가 손가락 모양으로 변해야 함
        }}
        >
  <span className="chat-icon">💬</span>
  <span className="chat-text">AI에게 물어보기</span>
</div>

      {isOpen && (
      <div id="chat-window" style={{ 
        background: 'var(--chat-window-bg)', // 변수 사용
        color: 'var(--text)', 
        border: '1px solid var(--chat-border)' 
      }}>
        <div className="chat-header">
          <strong>AI Assistant</strong>
          <button onClick={() => setIsOpen(false)}>×</button>
        </div>
        
<div id="chat-messages">
  {messages.map((msg, idx) => (
    <div key={idx} className={`msg-wrapper ${msg.role}`}>
      {/* 사용자 메시지일 때 시간을 왼쪽에 표시 */}
      {msg.role === "user" && <span className="chat-time" style={{ fontSize: '10px', marginRight: '5px', alignSelf: 'flex-end', color: 'var(--text-muted)' }}>{msg.time}</span>}
      
      <div className={`${msg.role}-msg`} style={{
        background: msg.role === 'bot' ? 'var(--chat-msg-bot)' : 'var(--chat-msg-user)',
        color: 'var(--text)',
        padding: '10px',
        borderRadius: '10px',
        maxWidth: '70%'
      }}>
        {msg.text}
      </div>

            {/* 봇 메시지일 때 시간을 오른쪽에 표시 */}
            {msg.role === "bot" && <span className="chat-time" style={{ fontSize: '10px', marginLeft: '5px', alignSelf: 'flex-end', color: 'var(--text-muted)' }}>{msg.time}</span>}
          </div>
        ))}
      </div>

      <div className="chat-input-area" style={{ background: 'var(--chat-border)' }}>
        <input 
          // 1. 상태(State)와 연결
          value={input} 
          // 2. 입력 시 상태 업데이트
          onChange={(e) => setInput(e.target.value)}
          // 3. 엔터키 전송 지원 (선택사항이지만 필수적인 UX)
          onKeyDown={(e) => {
            if (e.key === "Enter") handleSend();
          }}
          style={{ background: 'var(--chat-input-bg)', color: 'var(--text)' }}
          placeholder="메시지를 입력하세요..." 
        />
        <button onClick={handleSend}>전송</button>
      </div>
    </div>
      )}
    </>
  );
}