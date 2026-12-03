import Link from "next/link";

export default function Labs() {
  return (
    <div id="wd-labs">
      <h1>Labs</h1>
      <h3 id="wd-name">Christoph Dittrich</h3>

      <a id="wd-github" href="https://github.com/cdittrich0816/webdev-client">
        GitHub repository
      </a>
      <br />
      <a id="wd-server-github" href="https://github.com/cdittrich0816/webdev-server">
        Node server GitHub repository
      </a>
      <br />
      <a id="wd-server-url" href={process.env.NEXT_PUBLIC_HTTP_SERVER}>
        Node server (Render)
      </a>
      <ul>
        <li>
          <Link href="/labs/lab1">Lab 1: HTML Examples</Link>
        </li>
        <li>
          <Link href="/labs/lab2">Lab 2: CSS Basics</Link>
        </li>
        <li>
          <Link href="/labs/lab3">Lab 3: JavaScript Fundamentals</Link>
        </li>
        <li>
          <Link href="/labs/lab4" id="wd-lab4-link">
            Lab 4
          </Link>
        </li>
        <li>
          <Link href="/labs/lab5" id="wd-lab5-link">
            Lab 5
          </Link>
        </li>
        <li>
          <Link href="/labs/lab6" id="wd-lab6-link">
            Lab 6
          </Link>
        </li>
        <li>
          <Link href="/" id="wd-kambaz-link">
            Kambaz
          </Link>
        </li>
      </ul>
    </div>
  );
}
