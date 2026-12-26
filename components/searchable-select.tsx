
"use client";

import { useEffect, useRef, useState } from "react";
import { Check, ChevronDown, Search } from "lucide-react";
import styles from "./searchable-select.module.css";

export type SelectOption = {
  value: string;
  label: string;
  searchText?: string;
};

type Props = {
  value: string;
  onChange: (value: string) => void;
  options: SelectOption[];
  placeholder?: string;
  searchPlaceholder?: string;
};

export function SearchableSelect({
  value,
  onChange,
  options,
  placeholder = "Select an option",
  searchPlaceholder = "Search...",
}: Props) {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");

  const wrapperRef = useRef<HTMLDivElement>(null);
  const searchRef = useRef<HTMLInputElement>(null);

  const selected = options.find(option => option.value === value);

  const filtered = options.filter(option =>
    `${option.label} ${option.searchText ?? ""}`
      .toLowerCase()
      .includes(query.toLowerCase())
  );

  useEffect(() => {
    if (open) {
      searchRef.current?.focus();
    }
  }, [open]);

  useEffect(() => {
    function handleOutsideClick(event: MouseEvent) {
      if (
        wrapperRef.current &&
        !wrapperRef.current.contains(event.target as Node)
      ) {
        setOpen(false);
        setQuery("");
      }
    }

    document.addEventListener("mousedown", handleOutsideClick);

    return () => {
      document.removeEventListener("mousedown", handleOutsideClick);
    };
  }, []);

  function handleSelect(option: SelectOption) {
    onChange(option.value);
    setOpen(false);
    setQuery("");
  }

  return (
    <div className={styles.wrapper} ref={wrapperRef}>
      <button
        type="button"
        className={styles.trigger}
        onClick={() => setOpen(prev => !prev)}
        aria-haspopup="listbox"
        aria-expanded={open}
      >
        <span>{selected?.label ?? placeholder}</span>

        <ChevronDown
          size={15}
          className={open ? styles.rotated : ""}
        />
      </button>

      {open && (
        <div className={styles.dropdown}>
          <div className={styles.searchBox}>
            <Search size={14} />

            <input
              ref={searchRef}
              type="text"
              value={query}
              onChange={e => setQuery(e.target.value)}
              onKeyDown={e => {
                if (e.key === "Escape") {
                  setOpen(false);
                  setQuery("");
                }
              }}
              placeholder={searchPlaceholder}
            />
          </div>

          <div className={styles.options} role="listbox">
            {filtered.length > 0 ? (
              filtered.map(option => (
                <button
                  type="button"
                  key={option.value}
                  role="option"
                  aria-selected={value === option.value}
                  className={`${styles.option} ${
                    value === option.value ? styles.selected : ""
                  }`}
                  onClick={() => handleSelect(option)}
                >
                  <span>{option.label}</span>

                  {value === option.value && (
                    <Check size={14} />
                  )}
                </button>
              ))
            ) : (
              <div className={styles.empty}>
                No matching options
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
