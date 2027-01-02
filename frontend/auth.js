(function () {
  const client = window.supabaseClient;

  if (!client) {
    console.error("Supabase client is not initialized.");
    return;
  }

  const topActions = document.querySelector(".top-actions");
  if (!topActions) {
    console.error("Account button location not found.");
    return;
  }

  const accountBtn = document.createElement("button");
  accountBtn.id = "account-btn";
  accountBtn.textContent = "Login";
  topActions.prepend(accountBtn);

  const modal = document.createElement("div");
  modal.id = "account-modal";
  modal.innerHTML = `
    <div class="account-card">
      <button type="button" id="close-account">✕</button>
      <h2>JENCHE AI MULTI STUDIO</h2>
      <p id="auth-status">Sign in or create your account.</p>

      <form id="auth-form">
        <input id="auth-email" type="email"
          placeholder="Email address" required />

        <input id="auth-password" type="password"
          placeholder="Password (minimum 6 characters)"
          minlength="6" required />

        <button type="submit" id="login-btn">Login</button>
        <button type="button" id="signup-btn">Create Account</button>
      </form>

      <button type="button" id="logout-btn" hidden>Logout</button>
    </div>
  `;

  document.body.appendChild(modal);

  const style = document.createElement("style");
  style.textContent = `
    #account-btn {
      background: #d9b45b;
      color: #071426;
      border: 0;
      border-radius: 8px;
      padding: 9px 15px;
      font-weight: bold;
      cursor: pointer;
    }

    #account-modal {
      display: none;
      position: fixed;
      inset: 0;
      z-index: 9999;
      background: rgba(0,0,0,.75);
      align-items: center;
      justify-content: center;
      padding: 18px;
    }

    #account-modal.open {
      display: flex;
    }

    .account-card {
      width: 100%;
      max-width: 430px;
      background: #09182b;
      color: white;
      border: 1px solid #d9b45b;
      border-radius: 16px;
      padding: 24px;
      position: relative;
      box-sizing: border-box;
    }

    .account-card h2 {
      color: #e4c46a;
      font-size: 19px;
      padding-right: 25px;
    }

    .account-card input {
      display: block;
      width: 100%;
      box-sizing: border-box;
      padding: 13px;
      margin: 12px 0;
      border-radius: 7px;
      border: 1px solid #aaa;
    }

    .account-card button {
      padding: 11px 15px;
      margin: 5px 4px 5px 0;
      border: 0;
      border-radius: 7px;
      background: #d9b45b;
      color: #071426;
      font-weight: bold;
      cursor: pointer;
    }

    .account-card [hidden] {
      display: none !important;
    }

    #close-account {
      position: absolute;
      top: 12px;
      right: 12px;
      padding: 6px 10px;
    }

    #auth-status {
      color: #aebed0;
      overflow-wrap: anywhere;
    }
  `;
  document.head.appendChild(style);

  const status = document.getElementById("auth-status");
  const email = document.getElementById("auth-email");
  const password = document.getElementById("auth-password");
  const form = document.getElementById("auth-form");
  const signupBtn = document.getElementById("signup-btn");
  const logoutBtn = document.getElementById("logout-btn");

  accountBtn.addEventListener("click", () => {
    modal.classList.add("open");
  });

  document.getElementById("close-account").onclick = () => {
    modal.classList.remove("open");
  };

  modal.addEventListener("click", event => {
    if (event.target === modal) {
      modal.classList.remove("open");
    }
  });

  function showSession(session) {
    if (session?.user) {
      accountBtn.textContent = "My Account";
      status.textContent = "Logged in as " + session.user.email;
      email.hidden = true;
      password.hidden = true;
      form.querySelector("#login-btn").hidden = true;
      signupBtn.hidden = true;
      logoutBtn.hidden = false;
    } else {
      accountBtn.textContent = "Login";
      status.textContent = "Sign in or create your account.";
      email.hidden = false;
      password.hidden = false;
      form.querySelector("#login-btn").hidden = false;
      signupBtn.hidden = false;
      logoutBtn.hidden = true;
      email.value = "";
      password.value = "";
    }
  }

  form.addEventListener("submit", async event => {
    event.preventDefault();
    status.textContent = "Signing in...";

    const { data, error } = await client.auth.signInWithPassword({
      email: email.value.trim(),
      password: password.value
    });

    if (error) {
      status.textContent = error.message;
      return;
    }

    showSession(data.session);
  });

  signupBtn.addEventListener("click", async () => {
    status.textContent = "Creating your account...";

    const { data, error } = await client.auth.signUp({
      email: email.value.trim(),
      password: password.value
    });

    if (error) {
      status.textContent = error.message;
      return;
    }

    if (data.session) {
      showSession(data.session);
    } else {
      status.textContent =
        "Account created. Check your email to confirm your address.";
    }
  });

  logoutBtn.addEventListener("click", async () => {
    status.textContent = "Logging out...";

    const { error } = await client.auth.signOut();

    if (error) {
      status.textContent = error.message;
      return;
    }

    showSession(null);
    modal.classList.remove("open");
  });

  client.auth.getSession().then(({ data, error }) => {
    if (error) {
      status.textContent = error.message;
      return;
    }
    showSession(data.session);
  });

  client.auth.onAuthStateChange((_event, session) => {
    showSession(session);
  });
})();
