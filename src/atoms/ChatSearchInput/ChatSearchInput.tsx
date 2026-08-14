import React, { useEffect, useRef } from "react";
import { ChatSearchInputProps } from "./ChatSearchInput.types";
import styles from "./ChatSearchInput.module.css";

export default function ChatSearchInput({
  placeholder = "Search or start a new chat",
  value,
  onChange,
  onKeyPress,
  className,
  onFocus,
  autoFocus,
}: ChatSearchInputProps): JSX.Element {
  const inputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    if (autoFocus && inputRef.current) {
      inputRef.current.focus();
    }
  }, [autoFocus]);

  return (
    <input
      type="text"
      placeholder={placeholder}
      value={value}
      onChange={onChange}
      onKeyPress={onKeyPress}
      onFocus={onFocus}
      ref={inputRef}
      className={className ?? styles.style1}
      data-cy="chat-search-input"
    />
  );
}
