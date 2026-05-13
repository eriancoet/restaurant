export function WhatsAppButton() {
  return (
    <a
      className="whatsapp-float"
      href="https://wa.me/27827901039"
      target="_blank"
      rel="noreferrer"
      aria-label="Chat with Le Petit Zest Café on WhatsApp"
    >
      <span className="whatsapp-tooltip" role="tooltip">
        Chat with us
      </span>
      <svg viewBox="0 0 32 32" aria-hidden="true" focusable="false">
        <path d="M16 3.2A12.6 12.6 0 0 0 5.2 22.3L3.8 28.8l6.7-1.6A12.6 12.6 0 1 0 16 3.2Zm0 22.9c-1.9 0-3.7-.5-5.3-1.5l-.4-.2-3.7.9.8-3.6-.2-.4A10.1 10.1 0 1 1 16 26.1Zm5.7-7.5c-.3-.2-1.9-.9-2.2-1s-.5-.2-.7.2-.8 1-.9 1.2-.3.2-.6.1a8.3 8.3 0 0 1-2.5-1.5 9.6 9.6 0 0 1-1.7-2.1c-.2-.3 0-.5.1-.6l.5-.6c.2-.2.2-.3.3-.5.1-.2.1-.4 0-.5l-1-2.3c-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.5.1-.8.4-.3.3-1.1 1.1-1.1 2.6s1.1 3 1.3 3.2c.2.2 2.2 3.4 5.3 4.7.7.3 1.3.5 1.8.6.7.2 1.4.2 1.9.1.6-.1 1.9-.8 2.1-1.5.3-.7.3-1.4.2-1.5-.1-.2-.3-.3-.7-.5Z" />
      </svg>
    </a>
  )
}
