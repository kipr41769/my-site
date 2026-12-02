(function () {
  // Адрес проекта и ПУБЛИЧНЫЙ ключ. Секретные ключи сюда класть нельзя.
  const SUPABASE_URL = "https://npttcxqegsntozyliqqp.supabase.co";
  const SUPABASE_KEY = "sb_publishable_4yM6W7tfXN_aoNT9lmWIiw_wd1JNuMx";

  const dialog = document.querySelector("#login-dialog");
  const form = document.querySelector("#login-form");
  const emailInput = document.querySelector("#auth-email");
  const passwordInput = document.querySelector("#auth-password");
  const msg = document.querySelector("#login-msg");
  const openBtn = document.querySelector("#open-login");
  const closeBtn = document.querySelector("#close-login");
  const signupBtn = document.querySelector("#signup-btn");
  const logoutBtn = document.querySelector("#logout-btn");
  const userEmail = document.querySelector("#user-email");

  let sb = null;
  let problem = "";

  if (typeof supabase === "undefined") {
    problem = "Bibliothèque Supabase non chargée.";
  } else {
    sb = supabase.createClient(SUPABASE_URL, SUPABASE_KEY);
  }

  function errorText(error) {
    const t = (error.message || "").toLowerCase();
    if (t.includes("invalid login")) return "E-mail ou mot de passe incorrect.";
    if (t.includes("already registered")) return "Adresse déjà utilisée.";
    if (t.includes("not confirmed")) return "Confirmez d'abord votre e-mail.";
    if (t.includes("rate limit")) return "Trop de tentatives, réessayez plus tard.";
    return "Une erreur est survenue. Réessayez.";
  }

  function updateUI(session) {
    const user = session ? session.user : null;
    userEmail.hidden = !user;
    logoutBtn.hidden = !user;
    openBtn.hidden = !!user;
    userEmail.textContent = user ? user.email : "";
  }

  openBtn.addEventListener("click", function () {
    msg.textContent = problem;
    dialog.showModal();
  });

  closeBtn.addEventListener("click", function () {
    dialog.close();
  });

  form.addEventListener("submit", async function (event) {
    event.preventDefault();
    if (!sb) return;
    msg.textContent = "Connexion…";
    const result = await sb.auth.signInWithPassword({
      email: emailInput.value.trim(),
      password: passwordInput.value
    });
    if (result.error) {
      msg.textContent = errorText(result.error);
      return;
    }
    form.reset();
    msg.textContent = "";
    dialog.close();
  });

  signupBtn.addEventListener("click", async function () {
    if (!sb) return;
    if (!form.reportValidity()) return;
    msg.textContent = "Création du compte…";
    const result = await sb.auth.signUp({
      email: emailInput.value.trim(),
      password: passwordInput.value,
      options: { emailRedirectTo: window.location.origin }
    });
    if (result.error) {
      msg.textContent = errorText(result.error);
      return;
    }
    form.reset();
    if (result.data.session) {
      msg.textContent = "";
      dialog.close();
    } else {
      msg.textContent = "Compte créé. Vérifiez votre e-mail pour confirmer.";
    }
  });

  logoutBtn.addEventListener("click", function () {
    if (sb) sb.auth.signOut();
  });

  if (sb) {
    sb.auth.getSession().then(function (result) {
      updateUI(result.data.session);
    });
    sb.auth.onAuthStateChange(function (_event, session) {
      updateUI(session);
    });
  }
})();
