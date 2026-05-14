"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { signIn } from "next-auth/react"; // NextAuth 사용
import Header from "@/components/Header";
import styles from "./login.module.css";



export default function LoginPage() {
  const router = useRouter();
  const [loginData, setLoginData] = useState({
    userId: "",
    password: "",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setLoginData({ ...loginData, [e.target.name]: e.target.value });
  };

  // 일반 로그인 처리
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("일반 로그인 시도:", loginData);
    router.push("/main");
  };

  // ✅ [수정] 구글/카카오 로그인 로직 통일
  // 이제 복잡한 URL 생성 로직이 필요 없습니다. 에러도 자연스럽게 사라집니다.
  const handleSocialLogin = (provider: "google" | "kakao" | "naver") => {
    signIn(provider, {
      callbackUrl: "/main", // 로그인 성공 후 이동할 페이지
      redirect: true
    });
  };

  return (
    <>
      <Header />
      <div className={styles.wrapper}>
        <div className={styles.loginCard}>
          <div className={styles.header}>
            <Link href="/" className="logo">
              ROAD {" "}<span className="red">A</span>{" "} EYE
            </Link>
            <p className={styles.subtitle}>고속도로 안전 관제 시스템 로그인</p>
          </div>

          <form onSubmit={handleSubmit} className={styles.form}>
            {/* ... 기존 아이디/비번 입력 필드 ... */}
            <div className={styles.inputGroup}>
              <label htmlFor="userId">아이디</label>
              <input id="userId" name="userId" type="text" placeholder="아이디를 입력하세요" onChange={handleChange} required />
            </div>
            <div className={styles.inputGroup}>
              <label htmlFor="password">비밀번호</label>
              <input id="password" name="password" type="password" placeholder="비밀번호를 입력하세요" onChange={handleChange} required />
            </div>

            <div className={styles.options}>
              <label className={styles.rememberMe}><input type="checkbox" /> 아이디 저장</label>
              <Link href="/find-password" className={styles.findLink}>비밀번호 찾기</Link>
            </div>

            <button type="submit" className={styles.loginBtn}>로그인</button>
          </form>

          <div className={styles.divider}><span>또는</span></div>

          <div className={styles.socialIcons}>
            {/* 카카오 아이콘 버튼 */}
            <button
              onClick={() => handleSocialLogin("kakao")}
              className={styles.iconBtn}
              type="button"
              aria-label="카카오 로그인"
            >
              <img src="/kakao-icon.png" alt="Kakao" />
            </button>

            {/* 네이버 추가 */}
            <button 
            onClick={() => handleSocialLogin("naver")} 
            className={styles.iconBtn}
            type="button"
            aria-label="네이버 로그인">
              <img src="/naver-icon.jpg" alt="Naver" />
            </button>

            {/* 구글 아이콘 버튼 */}
            <button
              onClick={() => handleSocialLogin("google")}
              className={styles.iconBtn}
              type="button"
              aria-label="구글 로그인"
            >
              <img src="/google-icon.png" alt="Google" />
            </button>
          </div>

          <div className={styles.footer}>
            관리자 계정이 없으신가요? <Link href="/register">회원가입</Link>
          </div>
        </div>
      </div>
    </>
  );
}