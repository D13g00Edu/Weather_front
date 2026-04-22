"use client";

import { useState } from "react";
import styles from "./SearchBar.module.css";

export default function SearchBar({ onSearch, loading }) {
  const [value, setValue] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (value.trim()) {
      onSearch(value.trim());
    }
  };

  return (
    <form onSubmit={handleSubmit} className={styles.wrapper}>
      <input
        id="city-input"
        type="text"
        className={styles.input}
        placeholder="Busca una ciudad... (ej: Madrid, Tokyo)"
        value={value}
        onChange={(e) => setValue(e.target.value)}
        disabled={loading}
        autoComplete="off"
        aria-label="Ciudad a buscar"
      />
      <button
        id="search-button"
        type="submit"
        className={styles.button}
        disabled={loading || !value.trim()}
        aria-label="Buscar clima"
      >
        {loading ? "⏳" : "🔍"} {loading ? "Buscando..." : "Buscar"}
      </button>
    </form>
  );
}
