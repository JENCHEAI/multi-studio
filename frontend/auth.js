(function () {
  const client = window.supabaseClient;

  if (!client) {
    console.error("Supabase client is not initialized.");
    return;
  }

  const panel = document.createElement("section");
  panel.id = "jenche-auth";
  panel.innerHTML = `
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
      <button type="button" id="logout-btn" hidden>Logout</button>
    </form>
  `;

  document.body.prepend(panel);

  const status = document.getElementById("auth-status");
  const email = document.getElementById("auth-email");
  const password = document.getElementById("auth-password");
  const loginBtn = document.getElementById("login-btn");
  const signupBtn = document.getElementById("signup-btn");
  const logoutBtn = document.getElementById("logout-btn");

  const style = document.createElement("style");
  style.textContent = `
    #jenche-auth {
      background: #07172f;
      color: #fff;
      padding: 22px;
      margin: 15px auto;
      max-width: 500px;
      border: 1px solid #c9a64b;
      border-radius: 14px;
      font-family: Arial, sans-serif;
    }
    #jenche-auth h2 { color: #e4c46a; }
    #jenche-auth input {
      display: block;
      width: 100%;
      box-sizing: border-box;
      padding: 13px;
      margin: 12px 0;
      border-radius: 7px;
      border: 1px solid #aaa;
    }
    #jenche-auth button {
      padding: 12px 16px;
      margin: 5px 4px 5px 0;
      border: 0;
      border-radius: 7px;
      background: #d5ad4e;
      color: #07172f;
      font-weight: bold;
    }
  `;
  document.head.appendChild(style);

  function showSession(session) {
    if (session?.user) {
      status.textContent = "Logged in as " + session.user.email;
      email.hidden = true;
      password.hidden = true;
      loginBtn.hidden = true;
      signupBtn.hidden = true;
      logoutBtn.hidden = false;
    } else {
      status.textContent = "Sign in or create your account.";
      email.hidden = false;
      password.hidden = false;
      loginBtn.hidden = false;
      signupBtn.hidden = false;
      logoutBtn.hidden = true;
    }
  }

  loginBtn.addEventListener("click", async function (event) {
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

  signupBtn.addEventListener("click", async function () {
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
        "Account created. Check your email to confirm your address, then log in.";
    }
  });

  logoutBtn.addEventListener("click", async function () {
    const { error } = await client.auth.signOut();

    status.textContent = error
      ? error.message
      : "You have logged out.";

    if (!error) showSession(null);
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
