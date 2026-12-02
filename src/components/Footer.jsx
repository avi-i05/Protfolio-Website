export function Footer() {
  return (
    <footer className="signature-footer" aria-label="Footer">
      <div className="signature-footer__frame">
        <h2 className="signature-footer__name">
          <span className="signature-footer__name-face">
            <span>Avi</span> <span className="signature-footer__surname">Sharma</span>
          </span>
        </h2>
        <svg className="signature-footer__swoosh" viewBox="0 0 600 80" aria-hidden="true">
          <path d="M12 48C126 77 224 31 319 42c104 12 139 45 269-23" />
        </svg>
      </div>
    </footer>
  );
}
