"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { PageLayout } from '@/components/PageLayout';
import { Card } from '@/components/Card';
import { Input } from '@/components/Input';
import { Button } from '@/components/Button';
import Link from 'next/link';
import styles from './login.module.css';
import { supabase } from "@/lib/supabaseClient";

export default function LoginPage() {
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errorMsg, setErrorMsg] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault(); // ✅ prevent form reload
    setErrorMsg("");
    setIsLoading(true);

    const { error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    if (error) {
      setErrorMsg(error.message);
      setIsLoading(false);
      return;
    }

    setIsLoading(false);

    // ✅ redirect after successful login
    router.push("/dashboard");
  };

  return (
    <PageLayout>
      <div className={styles.container}>
        <Card className={styles.loginCard}>
          <div className={styles.header}>
            <h2>Welcome Back</h2>
            <p className="text-muted">
              Enter your details to access your dashboard
            </p>
          </div>

          {/* ✅ attach onSubmit */}
          <form className={styles.form} onSubmit={handleLogin}>
            <Input
              label="Email Address"
              type="email"
              placeholder="you@example.com"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />

            <Input
              label="Password"
              type="password"
              placeholder="••••••••"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />

            <div className={styles.forgotPassword}>
              <Link href="#">Forgot password?</Link>
            </div>

            {errorMsg && (
              <p
                style={{
                  color: "#ef4444",
                  fontSize: "0.875rem",
                  marginBottom: "1rem",
                  textAlign: "center",
                }}
              >
                {errorMsg}
              </p>
            )}

            <Button
              type="submit"  // ✅ submit instead of type button
              fullWidth
              variant="primary"
              className={styles.submitBtn}
              disabled={isLoading}
            >
              {isLoading ? "Logging in..." : "Log In"}
            </Button>
          </form>

          <div className={styles.footer}>
            <p>
              Don't have an account?{" "}
              <Link href="/signup" className={styles.link}>
                Sign up
              </Link>
            </p>
          </div>
        </Card>
      </div>
    </PageLayout>
  );
}