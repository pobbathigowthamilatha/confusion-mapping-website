"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { PageLayout } from '@/components/PageLayout';
import { Card } from '@/components/Card';
import { Input } from '@/components/Input';
import { Button } from '@/components/Button';
import Link from 'next/link';
import styles from './signup.module.css';
import { supabase } from "@/lib/supabaseClient";

export default function SignupPage() {
  const router = useRouter();

  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errorMsg, setErrorMsg] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleSignup = async () => {
    setErrorMsg("");
    setIsLoading(true);
    const { data, error } = await supabase.auth.signUp({
      email,
      password,
    });

    if (error) {
      setErrorMsg(error.message);
      setIsLoading(false);
      return;
    }

    console.log("Signup successful:", data);

    // redirect after signup
    router.push("/profile-setup");
  };

  return (
    <PageLayout>
      <div className={styles.container}>
        <Card className={styles.signupCard}>
          <div className={styles.header}>
            <h2>Create an Account</h2>
            <p className="text-muted">Join us to start mapping your path</p>
          </div>

          <form className={styles.form}>
            <Input
              label="Full Name"
              type="text"
              placeholder="John Doe"
              required
              onChange={(e) => setFullName(e.target.value)}
            />

            <Input
              label="Email Address"
              type="email"
              placeholder="you@example.com"
              required
              onChange={(e) => setEmail(e.target.value)}
            />

            <Input
              label="Password"
              type="password"
              placeholder="••••••••"
              required
              onChange={(e) => setPassword(e.target.value)}
            />

            {errorMsg && <p style={{color: '#ef4444', fontSize: '0.875rem', marginBottom: '1rem', marginTop: '0.5rem', textAlign: 'center'}}>{errorMsg}</p>}

            <Button
              type="button"
              fullWidth
              variant="primary"
              className={styles.submitBtn}
              onClick={handleSignup}
              disabled={isLoading}
            >
              {isLoading ? 'Signing up...' : 'Sign Up'}
            </Button>
          </form>

          <div className={styles.footer}>
            <p>
              Already have an account?{" "}
              <Link href="/login" className={styles.link}>
                Log in
              </Link>
            </p>
          </div>
        </Card>
      </div>
    </PageLayout>
  );
}