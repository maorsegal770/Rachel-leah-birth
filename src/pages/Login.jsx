import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { supabase } from "@/lib/supabase";
import { errorMessage } from "@/lib/api";
import { Button, Input, Field, FormError } from "@/components/ui";
import AuthCard from "@/components/AuthCard";

export default function Login() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const submit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    const { error: err } = await supabase.auth.signInWithPassword({ email: email.trim().toLowerCase(), password });
    setLoading(false);
    if (err) return setError(errorMessage(err, "המייל או הסיסמה שגויים"));
    navigate("/");
  };

  return (
    <AuthCard
      title="כניסת מנהלת"
      subtitle="לעריכת תוכן האתר"
      footer={<Link to="/" className="text-primary hover:underline">חזרה לדף הבית</Link>}
    >
      <form onSubmit={submit} className="space-y-4">
        <FormError>{error}</FormError>
        <Field label="אימייל">
          <Input id="login-email" type="email" dir="ltr" autoComplete="email" autoFocus value={email} onChange={(e) => setEmail(e.target.value)} required />
        </Field>
        <Field label="סיסמה">
          <Input id="login-pass" type="password" autoComplete="current-password" value={password} onChange={(e) => setPassword(e.target.value)} required />
        </Field>
        <Button type="submit" size="lg" className="w-full" loading={loading}>כניסה</Button>
      </form>
    </AuthCard>
  );
}
