"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { signIn } from "next-auth/react"; // ✅ 1. signIn 임포트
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

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("일반 로그인 시도:", loginData);
    router.push("/main"); 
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

          {/* ✅ 2. 카카오 로그인 버튼 추가 */}
          <div className={styles.divider}>
            <span>또는</span>
          </div>

          <button 
            onClick={() => signIn("kakao")} 
            className={styles.kakaoBtn}
            type="button" // form 제출 방지
          >
            카카오로 시작하기
          </button>

          <div className={styles.footer}>
            관리자 계정이 없으신가요? <Link href="/register">회원가입</Link>
          </div>
        </div>
      </div>
    </>
  );
}