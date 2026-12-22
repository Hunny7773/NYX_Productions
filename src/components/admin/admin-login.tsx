"use client";

import { useState } from "react";
import { ArrowRight, LockKeyhole, ShieldCheck, Sparkles } from "lucide-react";

export function AdminLogin({ configured }: { configured: boolean }) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setBusy(true);
    setError("");
    try {
      const response = await fetch("/api/admin/login/", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password }),
        cache: "no-store",
      });
      const result = await response.json() as { message?: string };
      if (!response.ok) throw new Error(result.message || "Could not sign in.");
      window.location.replace("/admin/");
    } catch (reason) {
      setError(reason instanceof Error ? reason.message : "Could not sign in. Try again.");
    } finally {
      setBusy(false);
    }
  }

  return <section className="admin-page admin-login-page">
    <div className="admin-login-layout">
      <div className="admin-login-art" aria-hidden="true">
        <div className="admin-art-top"><span><i className="admin-live-dot" /> NYX / CONTROL ROOM</span><span>NO. 001</span></div>
        <div className="admin-art-orbit admin-art-orbit-one" /><div className="admin-art-orbit admin-art-orbit-two" />
        <div className="admin-art-copy"><span className="eyebrow"><Sparkles size={13} /> THE WORK BEHIND THE WORK</span><h1>Make<br />good things<br /><span className="serif">happen.</span></h1><p>A considered space for the stories, services and ideas shaping NYX.</p></div>
        <div className="admin-art-bottom"><span>INDEPENDENT BY DESIGN</span><span>CREATIVE / DIGITAL / GROWTH</span></div>
      </div>
      <div className="admin-login-panel">
        <div className="admin-login-panel-head"><span className="admin-login-icon"><LockKeyhole size={17} /></span><span className="eyebrow">PRIVATE STUDIO</span></div>
        <h2>Good to have<br />you <span className="serif">back.</span></h2>
        <p className="admin-login-intro">Sign in to continue to your content studio.</p>
        <form className="admin-login-card" onSubmit={submit}>
          {!configured && <div className="admin-setup-note" role="status"><strong>Admin login needs setup.</strong><br />Set <code>ADMIN_USERNAME</code> and an <code>ADMIN_PASSWORD</code> with at least 16 characters in the server environment, then restart the app. The admin area stays locked until both are configured.</div>}
          <label className="admin-login-label" htmlFor="admin-username">Username</label>
          <input id="admin-username" name="username" type="text" autoComplete="username" required value={username} onChange={(event) => setUsername(event.target.value)} disabled={!configured || busy} placeholder="Your username" />
          <label className="admin-login-label" htmlFor="admin-password"><LockKeyhole size={14} /> Password</label>
          <input id="admin-password" name="password" type="password" autoComplete="current-password" minLength={16} required value={password} onChange={(event) => setPassword(event.target.value)} disabled={!configured || busy} placeholder="Your password" />
          {error && <p className="admin-login-error" role="alert">{error}</p>}
          <button className="admin-button admin-button-primary admin-login-submit" type="submit" disabled={!configured || busy || username.length < 3 || password.length < 16}><span>{busy ? "Verifying access…" : "Enter the studio"}</span><ArrowRight size={17} /></button>
        </form>
        <div className="admin-login-assurance"><ShieldCheck size={15} /><span>Private by design. Your password is verified on the server and never saved in this browser.</span></div>
      </div>
    </div>
  </section>;
}
