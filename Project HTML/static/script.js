function toggleChat() {
    const chatWindow = document.getElementById('chat-window');
    chatWindow.classList.toggle('hidden');
}

// 1. 함수는 여기서 끝납니다.
function getCurrentTime() {
    const now = new Date();
    let hours = now.getHours();
    const minutes = now.getMinutes().toString().padStart(2, '0');
    const ampm = hours >= 12 ? '오후' : '오전';
    
    hours = hours % 12;
    hours = hours ? hours : 12; 
    
    return `${ampm} ${hours}:${minutes}`;
} // <-- 중괄호를 여기서 꼭 닫아주세요!

// 2. 윈도우 로드 이벤트는 함수 바깥에 독립적으로 있어야 합니다.
window.onload = function() {
    const firstMsgTime = document.querySelector('.msg-wrapper.bot .chat-time');
    if (firstMsgTime) {
        firstMsgTime.textContent = getCurrentTime(); 
    }
};

function sendMessage() {
    const input = document.getElementById('user-input');
    const message = input.value.trim();
    
    if (message) {
        const chatMessages = document.getElementById('chat-messages');
        const time = getCurrentTime();

        // 사용자 메시지 구조 생성
        const msgWrapper = document.createElement('div');
        msgWrapper.className = 'msg-wrapper user';
        msgWrapper.innerHTML = `
            <span class="chat-time">${time}</span>
            <div class="user-msg">${message}</div>
        `;
        
        chatMessages.appendChild(msgWrapper);
        input.value = '';
        chatMessages.scrollTop = chatMessages.scrollHeight;

        // 봇 응답 (예시)
        setTimeout(() => {
            const botTime = getCurrentTime();
            const botWrapper = document.createElement('div');
            botWrapper.className = 'msg-wrapper bot';
            botWrapper.innerHTML = `
                <div class="bot-msg">현재 도로 상황을 분석 중입니다.</div>
                <span class="chat-time">${botTime}</span>
            `;
            chatMessages.appendChild(botWrapper);
            chatMessages.scrollTop = chatMessages.scrollHeight;
        }, 1000);
    }
}

function appendMessage(sender, text) {
  const msgDiv = document.createElement('div');
  msgDiv.className = sender === 'user' ? 'user-msg' : 'bot-msg';
  msgDiv.innerText = text;
  document.getElementById('chat-messages').appendChild(msgDiv);
  // 스크롤 하단 고정
  const container = document.getElementById('chat-messages');
  container.scrollTop = container.scrollHeight;
}

