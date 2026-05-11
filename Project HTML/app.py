from flask import Flask, render_template, session, redirect, url_for, request

app = Flask(__name__)

# 세션을 사용하기 위한 비밀키 설정 (보안을 위해 실제 서비스에선 복잡하게 설정해야 함)
app.secret_key = 'road_a_eye_secret_key'

@app.route('/')
def index():
    # index.html을 렌더링합니다.
    return render_template('index.html')

@app.route('/login')
def login():
    # 테스트를 위해 로그인 버튼을 누르면 바로 'admin'이라는 이름으로 세션을 생성합니다.
    session['user_name'] = '관리자'
    return redirect(url_for('index'))

@app.route('/logout')
def logout():
    # 세션에서 사용자 정보를 삭제하여 로그아웃 처리합니다.
    session.pop('user_name', None)
    return redirect(url_for('index'))

@app.route('/monitor')
def monitor():
    # 로그인 상태가 아니면 접근할 수 없도록 방어 로직 추가
    if 'user_name' not in session:
        return "<script>alert('로그인이 필요합니다.'); location.href='/login';</script>"
    return "<h1>실시간 모니터링 화면입니다. (준비 중)</h1><a href='/'>홈으로 가기</a>"

@app.route('/join')
def join():
    return "<h1>회원가입 페이지입니다.</h1><a href='/'>홈으로 가기</a>"

if __name__ == '__main__':
    # debug=True로 설정하면 코드를 수정할 때마다 서버가 자동으로 재시작됩니다.
    app.run(debug=True, port=5000)