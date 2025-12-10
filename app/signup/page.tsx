"use client";
import Link from "next/link";
import React from "react";
import { useRouter } from "next/navigation";
import axios from "axios";
import { resumeAndPrerenderToNodeStream } from "react-dom/static";

export default function SignupPage() {
  const [user, setUser] = React.useState({
    email: "",
    password: "",
    username: "",
  });

  const onSignup = async () => {};

  return (
    <div className="flex flex-col items-center justify-center min-h-screen py-2">
      <h1>SignUp</h1>
      <hr />
      <label htmlFor="username">username</label>
      <input
      className="p-4 border border-gray-300 rounded-lg mb-4 focus:outline-none focus:broder-gray-600"
        type="text"
        id="username"
        value={user.username}
        onChange={(e) => setUser({ ...user, username: e.target.value })}
        placeholder="username"
      />
      <label htmlFor="email">email</label>
      <input 
      className="p-4 border border-gray-300 rounded-lg mb-4 focus:outline-none focus:broder-gray-600"
      type="text"
      placeholder="email"
      id="email"
      value={user.email}
      onChange={(e) => setUser({...user,email:e.target.value})}
       />
       <label htmlFor="password">password</label>
        <input type="text"
        placeholder="passwrod"
        className="p-4 border border-gray-300 rounded-lg mb-4 focus:outline-none focus:broder-gray-600"
        value={user.password}
        onChange={(e) => setUser({...user,password:e.target.value})}
         />
         <button
         className="p-2 border border-gray-300 rounded-lg mb-4 focus:outline-none focus:border-gray-600"
         onClick={onSignup}
         >
            SignUp here
         </button>
         <Link href="/login">Visit LoginPage </Link>
    </div>
  );
}
