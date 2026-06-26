"use client";

import LoginForm from "@/features/auth/components/LoginForm";
import { loginUser } from "@/features/auth/services/authService";
import { useRouter } from "next/navigation";
import { useState } from "react";


export default function LoginPage() {

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const router = useRouter();

  const handleLogin = async (e) => {
  e.preventDefault();

  console.log( username,password);

  try {
    const data = await loginUser({username,password})
    console.log(data)
    localStorage.setItem("token", data.accessToken)
    router.push("/dashboard/dashboard")
  } catch (error) {
    console.log(error)
  }
};

  return (
    <LoginForm
      username={username}
      password={password}
      onUsernameChange={(e) => setUsername(e.target.value)}
      onPasswordChange={(e) => setPassword(e.target.value)}
      onSubmit={handleLogin}
    />
  );
}