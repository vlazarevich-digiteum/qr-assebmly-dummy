import { useState } from 'react';

// Whatever you typed, appended verbatim — no validation, no normalizing.
function buildTarget(url, query) {
  const q = query.trim().replace(/^[?&]+/, '');
  if (!q) return url.trim();
  return `${url.trim()}${url.includes('?') ? '&' : '?'}${q}`;
}

export default function App() {
  const params = Array.from(new URLSearchParams(window.location.search).entries());

  const [redirectUrl, setRedirectUrl] = useState('');
  const [redirectQuery, setRedirectQuery] = useState('');
  const target = buildTarget(redirectUrl, redirectQuery);

  const handleSubmit = (event) => {
    event.preventDefault();
    // Top-level navigation: this is what the host webview intercepts.
    window.location.assign(target);
  };

  return (
    <main className="page">
      <header className="header">
        <h1>Webview integration probe</h1>
        <p className="subtitle">A dummy page to test redirects and parameters passing.</p>
      </header>

      <section className="card">
        <h2>Incoming query string</h2>
        <dl className="meta">
          <dt>URL</dt>
          <dd className="mono break">{window.location.href}</dd>
          <dt>Raw query</dt>
          <dd className="mono break">{window.location.search || '(none)'}</dd>
          <dt>Hash</dt>
          <dd className="mono break">{window.location.hash || '(none)'}</dd>
        </dl>

        {params.length === 0 ? (
          <p className="empty">
            No query parameters. Try <code>?utm_source=app&amp;deviceId=42</code>.
          </p>
        ) : (
          <table className="params">
            <thead>
              <tr>
                <th>Key</th>
                <th>Value</th>
              </tr>
            </thead>
            <tbody>
              {params.map(([key, value], index) => (
                <tr key={`${index}:${key}`}>
                  <td className="mono break">{key}</td>
                  <td className="mono break">{value === '' ? '(empty)' : value}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </section>

      <section className="card">
        <h2>Redirect</h2>
        <form onSubmit={handleSubmit}>
          <label htmlFor="url">Redirect URL</label>
          <input
            id="url"
            className="mono"
            value={redirectUrl}
            onChange={(event) => setRedirectUrl(event.target.value)}
            placeholder="https://example.com/next  ·  myapp://scan  ·  /local-path"
            autoComplete="off"
            autoCapitalize="none"
            spellCheck="false"
            inputMode="url"
          />

          <label htmlFor="query">Query string</label>
          <input
            id="query"
            className="mono"
            value={redirectQuery}
            onChange={(event) => setRedirectQuery(event.target.value)}
            placeholder="status=ok&orderId=123"
            autoComplete="off"
            autoCapitalize="none"
            spellCheck="false"
          />

          <p className="hint">
            Leading <code>?</code> optional. Appended as-is to the URL above.
          </p>

          {target && (
            <p className="preview mono break">
              <span className="preview-label">Target</span>
              {target}
            </p>
          )}

          <button type="submit" disabled={!target}>
            Redirect
          </button>
        </form>
      </section>
    </main>
  );
}
