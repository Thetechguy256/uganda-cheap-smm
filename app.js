
const SUPABASE_URL = 'https://gbmesasaahhgstbtebzv.supabase.co';

// Replace this with your actual sb_publishable_ key
const SUPABASE_KEY = 'sb_publishable_G4a1vjbQfmq6-jjUSNILmw_tOj1ntMY';

const db = window.supabase.createClient(
  SUPABASE_URL,
  SUPABASE_KEY
);

const tg = window.Telegram && window.Telegram.WebApp;

if (tg) {
  tg.ready();
  tg.expand();
}

document.getElementById('year').textContent =
  new Date().getFullYear();

const authMessage = document.getElementById('authMessage');
const authForms = document.getElementById('authForms');
const accountInfo = document.getElementById('accountInfo');

function showAccount(user) {
  if (user) {
    authForms.hidden = true;
    accountInfo.hidden = false;
    document.getElementById('accountEmail').textContent =
      'Logged in as ' + user.email;
    authMessage.textContent = '';
  } else {
    authForms.hidden = false;
    accountInfo.hidden = true;
  }
}

// Check existing login session
async function checkSession() {
  const { data, error } = await db.auth.getSession();

  if (error) {
    authMessage.textContent = error.message;
    return;
  }

  showAccount(data.session?.user || null);
}

checkSession();

// Customer registration
document.getElementById('signupBtn')
  .addEventListener('click', async () => {
    const fullName =
      document.getElementById('fullName').value.trim();

    const email =
      document.getElementById('email').value.trim();

    const password =
      document.getElementById('password').value;

    if (!fullName || !email || password.length < 8) {
      authMessage.textContent =
        'Enter your name, valid email and password of at least 8 characters.';
      return;
    }

    authMessage.textContent = 'Creating your account...';

    const { data, error } = await db.auth.signUp({
      email,
      password,
      options: {
        data: {
          full_name: fullName
        }
      }
    });

    if (error) {
      authMessage.textContent = error.message;
      return;
    }

    if (data.session) {
      showAccount(data.user);
      authMessage.textContent = 'Account created successfully!';
    } else {
      authMessage.textContent =
        'Registration successful! Check your email to verify your account before logging in.';
    }
  });

// Customer login
document.getElementById('loginBtn')
  .addEventListener('click', async () => {
    const email =
      document.getElementById('email').value.trim();

    const password =
      document.getElementById('password').value;

    if (!email || !password) {
      authMessage.textContent =
        'Enter your email and password.';
      return;
    }

    authMessage.textContent = 'Logging in...';

    const { data, error } =
      await db.auth.signInWithPassword({
        email,
        password
      });

    if (error) {
      authMessage.textContent = error.message;
      return;
    }

    showAccount(data.user);
  });

// Customer logout
document.getElementById('logoutBtn')
  .addEventListener('click', async () => {
    const { error } = await db.auth.signOut();

    if (error) {
      authMessage.textContent = error.message;
      return;
    }

    showAccount(null);
    authMessage.textContent = 'You have logged out successfully.';
  });

// Keep the existing starter order validation
document.getElementById('orderBtn')
  .addEventListener('click', () => {
    const service =
      document.getElementById('service').value;

    const link =
      document.getElementById('link').value.trim();

    const quantity =
      Number(document.getElementById('quantity').value);

    const message =
      document.getElementById('message');

    if (!service || !link ||
        !Number.isInteger(quantity) || quantity < 1) {
      message.textContent =
        'Please select a service, enter a valid link and quantity.';
      return;
    }

    message.textContent =
      'Your details are ready. Order submission will be enabled after the ordering and payment setup.';
  });
