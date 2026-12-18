export const title = "Bunseki - Telemetry Dashboard";

interface LayoutProps {
  title: string;
  children: unknown;
}

export default function Layout({ title, children }: LayoutProps) {
  return (
    <html lang="jp">
      <head>
        <meta charset="UTF-8" />
        <meta
          name="viewport"
          content="width=device-width, initial-scale=1.0, interactive-widget=resizes-content"
        />
        <title>{title}</title>
        <link href="/styles/styles.css" rel="stylesheet" />
        <link
          rel="icon"
          href="data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><text y='75' font-size='75'>📊</text></svg>"
        />
      </head>
      <body>
        <div class="navbar bg-base-100 shadow-lg">
          <div class="flex-1">
            <a href="/" class="btn btn-ghost text-xl">📊 Bunseki</a>
          </div>
          <div class="flex-none">
            <ul class="menu menu-horizontal px-1">
              <li>
                <a href="/">Services</a>
              </li>
            </ul>
          </div>
        </div>
        <main class="container mx-auto p-4">
          {children}
        </main>
        <footer class="footer footer-center p-4 bg-base-300 text-base-content mt-16">
          <div>
            <p>
              Built with <a href="https://github.com/kuboon/bunseki">Bunseki</a>
              - OTLP Telemetry Dashboard
            </p>
          </div>
        </footer>
      </body>
    </html>
  );
}
