"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import Header from "@/components/Header";
import styles from "./register.module.css";

export default function RegisterPage() {
  const router = useRouter();
  const API_BASE = "http://192.168.0.248:8000/auth";

  const [formData, setFormData] = useState({
    login_id: "",
    password: "",
    confirmPassword: "",
    email: "",
    name: "",
    birth_date: "",
    phone: "",
  });

  // 이메일 분리 관리를 위한 추가 상태
  const [emailId, setEmailId] = useState("");
  const [emailDomain, setEmailDomain] = useState("naver.com");
  const [isDirectInput, setIsDirectInput] = useState(false); // 직접 입력 모드 여부

  const [isCodeSent, setIsCodeSent] = useState(false);
  const [isEmailVerified, setIsEmailVerified] = useState(false);
  const [verificationCode, setVerificationCode] = useState("");
  const [isIdChecked, setIsIdChecked] = useState(false);

  // 1. 도메인 선택 핸들러 수정
  const onDomainSelect = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const value = e.target.value;
    if (value === "direct") {
      setIsDirectInput(true);
      setEmailDomain(""); // 직접 입력을 위해 기존 도메인 비움
    } else {
      setIsDirectInput(false);
      setEmailDomain(value);
    }
  };

  // 이메일 아이디나 도메인이 바뀔 때마다 formData.email 업데이트
  useEffect(() => {
    setFormData((prev) => ({
      ...prev,
      email: emailId ? `${emailId}@${emailDomain}` : "",
    }));
    // 이메일 정보 수정 시 인증 상태 초기화
    setIsCodeSent(false);
    setIsEmailVerified(false);
  }, [emailId, emailDomain]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    if (e.target.name === "login_id") setIsIdChecked(false);
  };

  // --- 기존 함수들 (checkIdDup, sendEmailCode, verifyEmailCode, handleSubmit)은 주소와 로직 그대로 유지 ---
  const checkIdDup = async () => { /* ... 기존과 동일 ... */ };
  const sendEmailCode = async () => { /* ... 기존과 동일 ... */ };
  const verifyEmailCode = async () => { /* ... 기존과 동일 ... */ };
  const handleSubmit = async (e: React.FormEvent) => { /* ... 기존과 동일 ... */ };

  return (
    <>
      <Header />
      <div className={styles.wrapper}>
        <div className={styles.registerCard}>
          <div className={styles.header}>
            <Link href="/" className="logo">ROAD <span className="red">A</span> EYE</Link>
            <p className={styles.subtitle}>관리자 계정 생성</p>
          </div>

          <form onSubmit={handleSubmit} className={styles.form}>
            {/* 이름 / 생년월일 */}
            <div className={styles.inputBox}>
              <label>이름</label>
              <input name="name" type="text" onChange={handleChange} required />
            </div>
            <div className={styles.inputBox}>
              <label>생년월일</label>
              <input name="birth_date" type="date" onChange={handleChange} required />
            </div>

            {/* 아이디 */}
            <div className={`${styles.inputBox} ${styles.fullWidth}`}>
              <label>아이디</label>
              <div className={styles.inputGroup}>
                <input name="login_id" type="text" placeholder="4~50자 미만" onChange={handleChange} required />
                <button type="button" onClick={checkIdDup} className={styles.sideBtn}>중복확인</button>
              </div>
            </div>

            {/* 이메일 (아이디 + @ + 선택창) */}
            <div className={`${styles.inputBox} ${styles.fullWidth}`}>
              <label>이메일</label>
              <div className={styles.emailGroup}>
                {/* 이메일 아이디 입력란 */}
                <input
                  type="text"
                  placeholder="아이디"
                  value={emailId}
                  onChange={(e) => setEmailId(e.target.value)}
                  disabled={isEmailVerified}
                  className={styles.emailIdInput}
                />
                <span className={styles.atSymbol}>@</span>

                {/* 직접 입력 선택 시에만 나타나는 입력창 */}
                {isDirectInput && (
                  <input
                    type="text"
                    placeholder="도메인 입력"
                    value={emailDomain}
                    onChange={(e) => setEmailDomain(e.target.value)}
                    disabled={isEmailVerified}
                    className={styles.domainInput}
                  />
                )}

                {/* 도메인 선택 박스 (화살표가 항상 보임) */}
                <select
                  className={styles.domainSelect}
                  value={isDirectInput ? "direct" : emailDomain}
                  onChange={onDomainSelect}
                  disabled={isEmailVerified}
                >
                  <option value="naver.com">naver.com</option>
                  <option value="gmail.com">gmail.com</option>
                  <option value="daum.net">daum.net</option>
                  <option value="direct">직접 입력</option>
                </select>

                {/* 인증 요청 버튼 */}
                <button
                  type="button"
                  onClick={sendEmailCode}
                  disabled={isEmailVerified || !emailId || !emailDomain}
                  className={styles.sideBtn}
                >
                  {isCodeSent ? "재발송" : "인증요청"}
                </button>
              </div>
              {/* 인증 코드 입력 영역 */}
              {isCodeSent && !isEmailVerified && (
                <div className={styles.inputGroup} style={{ marginTop: "8px" }}>
                  <input placeholder="코드 6자리" onChange={(e) => setVerificationCode(e.target.value)} />
                  <button type="button" onClick={verifyEmailCode} className={styles.sideBtn}>확인</button>
                </div>
              )}
            </div>

            {/* 휴대폰 번호 */}
            <div className={`${styles.inputBox} ${styles.fullWidth}`}>
              <label>휴대폰 번호</label>
              <input name="phone" type="tel" placeholder="010-1234-5678" onChange={handleChange} required />
            </div>

            {/* 비밀번호 세트 (2단) */}
            <div className={styles.inputBox}>
              <label>비밀번호</label>
              <input name="password" placeholder="8자 이상, 영문·숫자·특수문자 포함" type="password" onChange={handleChange} required />
            </div>
            <div className={styles.inputBox}>
              <label>비밀번호 확인</label>
              <input name="confirmPassword" placeholder="비밀번호를 다시 입력해 주세요" type="password" onChange={handleChange} required />
            </div>

            <button
              type="submit"
              className={styles.submitBtn}
              style={{ opacity: (isIdChecked && isEmailVerified) ? 1 : 0.6 }}
            >
              가입하기
            </button>
          </form>
        </div>
      </div>
    </>
  );
}