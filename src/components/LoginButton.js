"use client";

import { signIn, signOut, useSession } from "next-auth/react";
import styles from "./LoginButton.module.css";

export default function LoginButton() {
  const { data: session, status } = useSession();

  if (status === "loading") {
    return <div className={styles.loading}>Cargando...</div>;
  }

  if (session) {
    return (
      <div className={styles.container}>
        <span className={styles.greeting}>Hola, {session.user.name}</span>
        <button onClick={() => signOut()} className={styles.buttonLogout}>
          Cerrar Sesión
        </button>
      </div>
    );
  }

  return (
    <button onClick={() => signIn()} className={styles.buttonLogin}>
      Iniciar Sesión
    </button>
  );
}
