async function login() {
    // Тестовий локальний логін
    if(this.username === '35-07 Ярослав Красій' && this.password === '1234') {
        this.accessToken = 'token123';
        this.userId = '@krasii_slavik123:matrix.org';
        this.error = '';
        return;
    }

    // Локальний/серверний логін через Matrix API (опційно)
    try {
        const res = await fetch('https://matrix.org/_matrix/client/r0/login', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ type: 'm.login.password', user: this.username, password: this.password })
        });
        const data = await res.json();
        if(data.access_token) {
            this.accessToken = data.access_token;
            this.userId = data.user_id;
        } else {
            this.error = 'Невірне ім’я користувача або пароль';
        }
    } catch(e) {
        this.error = 'Помилка при логіні';
        console.error(e);
    }
}
