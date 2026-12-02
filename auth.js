(function () {
  const SUPABASE_URL = 'https://YOUR-PROJECT.supabase.co';
  const SUPABASE_KEY = 'sb_publishable_4yM6W7tfXN_aoNT9lmWIiw_wd1JNuMx';

  const dialog = document.querySelector('#login-dialog');
  const form = document.querySelector('#login-form');
  const emailInput = document.querySelector('#auth-email');
  const passwordInput = document.querySelector('#auth-password');
  const msg = document.querySelector('#login-msg');
  const openBtn = document.querySelector('#open-login');
  const closeBtn = document.querySelector('#close-login');
  const signupBtn = document.querySelector('#signup-btn');
  const logoutBtn = document.querySelector('#logout-btn');
  const userEmail = document.querySelector('#user-email');

  if (!dialog || !form || !openBtn || !closeBtn || !signupBtn || !logoutBtn || !userEmail) {
    console.error("auth.js : un élément de index.html est introuvable. Vérifiez les id.");
    return;
  }

  let sb = null;
  try {
    if (typeof supabase === 'undefined') {
      throw new Error('La bibliothèque