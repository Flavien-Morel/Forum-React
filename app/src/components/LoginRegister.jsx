// src/components/Auth.jsx
import { useEffect, useState } from "react";
import { login, logout, onAuthChange } from "../Backend/Auth/Auth";

export default function LoginRegister() {
  const [user, setUser] = useState(null);

  useEffect(() => {
    const unsubscribe = onAuthChange(setUser);
    return () => unsubscribe();
  }, []);

  return (
    <div>
      {user ? (
        <>
          <a onClick={logout}
            className="cursor-pointer inline-block px-1 py-0 bg-[#C2C2C2] border-4 border-black rounded-lg transition hover:bg-[#C2C2C2]"
          >
            {user.displayName}
          </a>
        </>
      ) : (
        <>
          <a onClick={async () => {
            try {
              const user = await login();
              setUser(user);
            } catch (err) {
              console.error("Erreur de connexion :", err);
            }
          }}
            className="cursor-pointer inline-block px-1 py-0 bg-[#C2C2C2] border-4 border-black rounded-lg transition hover:bg-[#C2C2C2]"
          >
            Connexion avec Google
          </a>
        </>
      )}
    </div>
  );
}
