async function login() {
  const email = document.getElementById('email').value;
  const password = document.getElementById('password').value;

  const res = await postData('/login', { email, password });

  if (res.token) {
    localStorage.setItem('token', res.token);
    alert('Login success!');
    window.location.href = 'index.html';
  } else {
    alert('Login failed');
  }
}
