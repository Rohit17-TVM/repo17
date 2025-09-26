
const form = document.getElementById('login-form');
const loginInfo = document.getElementById('login-info');

form.addEventListener('submit', (e) => {
    e.preventDefault();

    const username = form.username.value;
    const password = form.password.value;

    loginInfo.innerHTML = `
        <h3>Login Information:</h3>
        <p><strong>Username:</strong> ${username}</p>
        <p><strong>Password:</strong> ${password}</p>
    `;
});
