/* AutoMarket - interacciones del prototipo académico.
   IMPORTANTE: localStorage y contraseñas en texto plano NO son seguros para producción. */
document.addEventListener('DOMContentLoaded', () => {
  document.querySelectorAll('.current-year').forEach(el => el.textContent = new Date().getFullYear());

  const readUsers = () => {
    try { return JSON.parse(localStorage.getItem('automarketUsers') || '[]'); }
    catch { return []; }
  };
  const feedback = (id, message, type='danger') => {
    const el = document.getElementById(id);
    if (el) { el.className = `small mt-2 text-${type}`; el.textContent = message; }
  };

  const registerForm = document.getElementById('registerForm');
  if (registerForm) {
    registerForm.addEventListener('submit', event => {
      event.preventDefault();
      if (!registerForm.checkValidity()) { registerForm.reportValidity(); return; }
      const fullName = document.getElementById('fullName').value.trim();
      const documentId = document.getElementById('documentId').value.trim();
      const email = document.getElementById('registerEmail').value.trim().toLowerCase();
      const username = document.getElementById('registerUser').value.trim();
      const password = document.getElementById('registerPassword').value;
      const confirmation = document.getElementById('confirmPassword').value;
      if (password !== confirmation) { feedback('registerFeedback','Las contraseñas no coinciden.'); return; }
      const users = readUsers();
      if (users.some(u => u.username.toLowerCase() === username.toLowerCase() || u.email === email)) {
        feedback('registerFeedback','El usuario o correo ya está registrado.'); return;
      }
      users.push({fullName, documentId, email, username, password});
      localStorage.setItem('automarketUsers', JSON.stringify(users));
      feedback('registerFeedback','Registro de demostración exitoso. Ya puedes iniciar sesión.','success');
      registerForm.reset();
    });
  }

  const loginForm = document.getElementById('loginForm');
  if (loginForm) {
    loginForm.addEventListener('submit', event => {
      event.preventDefault();
      if (!loginForm.checkValidity()) { loginForm.reportValidity(); return; }
      const identity = document.getElementById('loginUser').value.trim().toLowerCase();
      const password = document.getElementById('loginPassword').value;
      const user = readUsers().find(u => (u.username.toLowerCase() === identity || u.email === identity) && u.password === password);
      if (!user) { feedback('loginFeedback','No se encontró una cuenta con esos datos. Regístrate primero.'); return; }
      sessionStorage.setItem('automarketSession', JSON.stringify({name:user.fullName, username:user.username}));
      window.location.href = 'panel.html';
    });
  }

  const panelName = document.getElementById('welcomeUser');
  if (panelName) {
    const session = sessionStorage.getItem('automarketSession');
    if (!session) { window.location.href = 'index.html'; return; }
    try { panelName.textContent = JSON.parse(session).name; } catch { panelName.textContent = 'usuario'; }
  }
  const logout = document.getElementById('logoutButton');
  if (logout) logout.addEventListener('click', () => {
    sessionStorage.removeItem('automarketSession');
    window.location.href = 'index.html';
  });

  const contactForm = document.getElementById('contactForm');
  if (contactForm) contactForm.addEventListener('submit', event => {
    event.preventDefault();
    if (!contactForm.checkValidity()) { contactForm.reportValidity(); return; }
    feedback('contactFeedback','¡Gracias! El formulario se validó correctamente. En esta versión no se envía a un servidor.','success');
    contactForm.reset();
  });

  const filter = document.getElementById('vehicleFilter');
  if (filter) filter.addEventListener('change', () => {
    document.querySelectorAll('.vehicle-item').forEach(item => {
      item.classList.toggle('d-none', filter.value !== 'todos' && item.dataset.condition !== filter.value);
    });
  });
});
