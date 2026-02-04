import { Controller, Get, Res } from '@nestjs/common';
import { Response } from 'express';

@Controller()
export class AppController {
  @Get()
  getUi(@Res() res: Response) {
    res.type('html').send(`<!doctype html>
<html lang="de">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>Users UI</title>
    <style>
      :root {
        --bg: #f6f2ea;
        --ink: #1f1b16;
        --accent: #d05f2e;
        --panel: #fff8ee;
      }
      * { box-sizing: border-box; }
      body {
        margin: 0;
        font-family: "Georgia", "Times New Roman", serif;
        background: radial-gradient(900px 400px at 10% -10%, #fff3d7, transparent),
                    radial-gradient(700px 300px at 90% 0%, #ffe3c6, transparent),
                    var(--bg);
        color: var(--ink);
      }
      .wrap {
        max-width: 760px;
        margin: 48px auto;
        padding: 24px;
      }
      header h1 {
        margin: 0 0 8px;
        font-size: 36px;
        letter-spacing: 0.5px;
      }
      header p {
        margin: 0 0 24px;
      }
      .card {
        background: var(--panel);
        border: 2px solid var(--ink);
        border-radius: 14px;
        padding: 20px;
        box-shadow: 6px 6px 0 var(--ink);
      }
      form {
        display: grid;
        gap: 12px;
        margin-bottom: 16px;
      }
      label {
        display: grid;
        gap: 6px;
        font-size: 14px;
        text-transform: uppercase;
        letter-spacing: 0.08em;
      }
      input {
        padding: 10px 12px;
        border: 2px solid var(--ink);
        border-radius: 8px;
        background: #fff;
        font-size: 16px;
      }
      button {
        padding: 10px 14px;
        border: 2px solid var(--ink);
        border-radius: 8px;
        background: var(--accent);
        color: #fff;
        font-weight: 700;
        letter-spacing: 0.05em;
        cursor: pointer;
      }
      ul { margin: 0; padding: 0; list-style: none; }
      li {
        padding: 10px 0;
        border-bottom: 1px dashed #c7b59a;
      }
      .muted { opacity: 0.7; font-size: 13px; }
      .error { color: #9a1c1c; margin: 8px 0 0; }
    </style>
  </head>
  <body>
    <div class="wrap">
      <header>
        <h1>Users</h1>
        <p>Ein kleines UI für die ORM‑App (TypeORM Data Mapper).</p>
      </header>
      <div class="card">
        <form id="user-form">
          <label>
            Name
            <input name="name" required maxlength="100" />
          </label>
          <label>
            E‑Mail
            <input name="email" required type="email" />
          </label>
          <button type="submit">Anlegen</button>
        </form>
        <div id="error" class="error" hidden></div>
        <ul id="list"></ul>
        <p class="muted">Daten werden in SQLite gespeichert.</p>
      </div>
    </div>
    <script>
      const list = document.getElementById('list');
      const form = document.getElementById('user-form');
      const errorBox = document.getElementById('error');

      async function loadUsers() {
        const res = await fetch('/users');
        const data = await res.json();
        list.innerHTML = data.map(u => 
          '<li><strong>' + u.name + '</strong><div class="muted">' + u.email + '</div></li>'
        ).join('');
      }

      form.addEventListener('submit', async (e) => {
        e.preventDefault();
        errorBox.hidden = true;
        const formData = new FormData(form);
        const payload = Object.fromEntries(formData.entries());
        const res = await fetch('/users', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload),
        });
        if (!res.ok) {
          errorBox.textContent = 'Konnte User nicht anlegen.';
          errorBox.hidden = false;
          return;
        }
        form.reset();
        await loadUsers();
      });

      loadUsers();
    </script>
  </body>
</html>`);
  }
}
