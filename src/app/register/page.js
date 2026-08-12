"use client";

import { createClient } from "@/utils/supabase/client";
import { useState, useEffect } from "react";
import { useRouter } from 'next/navigation'

export default function Register() {
   const router = useRouter();
    const supabase = createClient();


     const [authForm, setAuthForm] = useState({
    email: "",
    password: "",
  });

const handleAuthChange = e => {
            const {name, value} = e.target;

            setAuthForm(prev=>({ ...prev, [name]: value }));
                
        };

const handleSignUp = async (e) => {
    e.preventDefault();
    const { data, error } = await supabase.auth.signUp(authForm);
    if(error) {
      alert('회원가입 실패:' + error.message);
    } else {
      alert('회원가입 성공');
      setUser(data.user);
      router.push('/');
    }
  };


         return (
     <div className="about_content shadow ">
         <h2>회원가입</h2>
         <div className="contact_form">
          <form onSubmit={handleSignUp}>
            <p className="field">
              <label htmlFor="email">이메일</label>
              <input 
              type="email" 
              id="email" 
              name="email" 
              placeholder="email" 
              required
              value={authForm.email}
              onChange={handleAuthChange} />
            </p>
             <p className="field">
              <label htmlFor="password">비밀번호</label>
              <input
                type="password"
                id="password"
                name="password"
                placeholder="비밀번호"
                required
                value={authForm.password}
                onChange={handleAuthChange}
              />
            </p>
              <p className="submit">
              <input type="submit" className="primary-btn" value="회원가입" />
            </p>

          </form>
        </div>
      </div>
    );
  }