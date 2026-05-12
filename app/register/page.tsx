"use client";

import React, { useState } from "react";
import Link from "next/link";
import Header from "@/components/Header";
import styles from "./register.module.css";

export default function RegisterPage() {
  const [formData, setFormData] = useState({
    userId: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("회원가입 데이터:", formData);
  };

  return (
    <>
      <Header />{" "}
      {/* 👈 헤더를 여기에 추가해야 메인 페이지와 통일감이 유지됩니다 */}
      <div className={styles.wrapper}>
        <div className={styles.registerCard}>
          {/* 로그인 페이지의 .header 구조와 통일 */}
          <div className={styles.header}>
            {" "}
            {/* styles.title 대신 styles.header 사용 */}
            <Link href="/" className="logo">
              ROAD <span className="red">A</span> EYE
            </Link>
            <p className={styles.subtitle}>관리자 계정 생성</p>
          </div>

          <form onSubmit={handleSubmit} className={styles.form}>
            <div className={styles.inputBox}>
              <label>아이디</label>
              <input
                name="userId"
                type="text"
                onChange={handleChange}
                placeholder="아이디를 입력하세요"
                required
              />
            </div>

            <div className={styles.inputBox}>
              <label>이메일</label>
              <input
                name="email"
                type="email"
                onChange={handleChange}
                placeholder="example@road-a-eye.com"
                required
              />
            </div>

            <div className={styles.inputBox}>
              <label>비밀번호</label>
              <input
                name="password"
                type="password"
                onChange={handleChange}
                placeholder="8자 이상의 비밀번호"
                required
              />
            </div>

            {/* 비밀번호 확인 필드도 추가하는 것이 로직상 좋습니다 */}
            <div className={styles.inputBox}>
              <label>비밀번호 확인</label>
              <input
                name="confirmPassword"
                type="password"
                onChange={handleChange}
                placeholder="비밀번호를 다시 입력하세요"
                required
              />
            </div>

            <button type="submit" className={styles.submitBtn}>
              가입하기
            </button>
          </form>

          <div className={styles.loginLink}>
            이미 계정이 있으신가요? <Link href="/login">로그인</Link>
          </div>
        </div>
      </div>
    </>
  );
}
