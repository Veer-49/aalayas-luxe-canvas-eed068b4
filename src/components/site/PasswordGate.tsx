import { useState, useEffect } from "react";

const CORRECT_PASSWORD = "AID@123";

export function PasswordGate({ children }: { children: React.ReactNode }) {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    const auth = localStorage.getItem("aalayas_auth");
    if (auth === CORRECT_PASSWORD) {
      setIsAuthenticated(true);
    }
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (password === CORRECT_PASSWORD) {
      setIsAuthenticated(true);
      localStorage.setItem("aalayas_auth", CORRECT_PASSWORD);
      setError("");
    } else {
      setError("Incorrect password");
    }
  };

  if (isAuthenticated) {
    return <>{children}</>;
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-ink">
      <div className="w-full max-w-md px-6">
        <div className="text-center">
          <p className="text-xs uppercase tracking-[0.4em] text-accent">Aalayas</p>
          <h1 className="mt-6 font-display text-4xl text-bone">Protected Access</h1>
          <p className="mt-4 text-sm text-bone/70">
            Please enter the password to access this website.
          </p>
        </div>
        <form onSubmit={handleSubmit} className="mt-8">
          <div>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter password"
              className="w-full rounded-lg border border-bone/20 bg-ink/50 px-4 py-3 text-bone placeholder-bone/30 focus:border-accent focus:outline-none"
            />
            {error && (
              <p className="mt-2 text-xs text-red-400">{error}</p>
            )}
          </div>
          <button
            type="submit"
            className="mt-4 w-full rounded-full bg-accent px-6 py-3 text-xs uppercase tracking-[0.3em] text-ink transition hover:bg-bone"
          >
            Enter
          </button>
        </form>
      </div>
    </div>
  );
}
