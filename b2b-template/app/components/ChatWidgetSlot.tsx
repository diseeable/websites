"use client";

export default function ChatWidgetSlot() {
  // TODO: replace with Intercom/Drift/Crisp widget
  return (
    <button
      className="chat-widget-slot"
      aria-label="Open chat"
      onClick={() => {
        // TODO: open chat widget
      }}
    >
      <svg width="22" height="22" viewBox="0 0 22 22" fill="none" aria-hidden="true">
        <path
          d="M11 2C6.03 2 2 5.806 2 10.5c0 2.04.75 3.913 1.99 5.376L2.5 19.5l4.153-1.326A9.13 9.13 0 0011 19c4.97 0 9-3.806 9-8.5S15.97 2 11 2z"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinejoin="round"
        />
      </svg>
    </button>
  );
}
