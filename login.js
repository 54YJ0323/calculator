document.addEventListener('DOMContentLoaded', function() {
    // 获取DOM元素
    const loginSection = document.getElementById('loginSection');
    const registerSection = document.getElementById('registerSection');
    const loginForm = document.getElementById('loginForm');
    const registerForm = document.getElementById('registerForm');
    const loginErrorMessage = document.getElementById('loginErrorMessage');
    const registerErrorMessage = document.getElementById('registerErrorMessage');
    const showRegisterLink = document.getElementById('showRegisterLink');
    const showLoginLink = document.getElementById('showLoginLink');

    // 从localStorage获取用户数据，如果没有则初始化空对象
    function getUsers() {
        const usersData = localStorage.getItem('users');
        return usersData ? JSON.parse(usersData) : {};
    }

    // 保存用户数据到localStorage
    function saveUsers(users) {
        localStorage.setItem('users', JSON.stringify(users));
    }

    // 检查用户是否已登录
    const currentUser = localStorage.getItem('currentUser');
    if (currentUser) {
        window.location.href = 'calculator.html';
    }

    // 切换到注册表单
    showRegisterLink.addEventListener('click', function(e) {
        e.preventDefault();// 阻止链接默认跳转行为
        loginSection.style.display = 'none';// 隐藏登录区域
        registerSection.style.display = 'block';// 显示注册区域
        loginErrorMessage.textContent = '';// 清空登录错误提示
    });

    // 切换到登录表单
    showLoginLink.addEventListener('click', function(e) {
        e.preventDefault();
        registerSection.style.display = 'none';
        loginSection.style.display = 'block';
        registerErrorMessage.textContent = '';
    });

    // 登录功能
    loginForm.addEventListener('submit', function(e) {
        e.preventDefault();// 阻止表单默认提交行为

        const username = document.getElementById('loginUsername').value;
        const password = document.getElementById('loginPassword').value;
        const users = getUsers();//获取所有用户数据

        // 验证用户
        if (users[username] && users[username] === password) {
            // 登录成功
            localStorage.setItem('currentUser', username);
            window.location.href = 'calculator.html';
        } else {
            // 登录失败
            loginErrorMessage.textContent = '用户名或密码错误';
            setTimeout(() => {
                loginErrorMessage.textContent = '';
            }, 3000);
        }
    });

    // 注册功能
    registerForm.addEventListener('submit', function(e) {
        e.preventDefault();

        const username = document.getElementById('registerUsername').value;
        const password = document.getElementById('registerPassword').value;
        const confirmPassword = document.getElementById('confirmPassword').value;
        const users = getUsers();

        // 验证用户名
        if (username.length < 3) {
            registerErrorMessage.textContent = '用户名长度至少为3个字符';
            setTimeout(() => {
                registerErrorMessage.textContent = '';
            }, 3000);
            return;
        }

        // 验证密码
        if (password.length < 6) {
            registerErrorMessage.textContent = '密码长度至少为6个字符';
            setTimeout(() => {
                registerErrorMessage.textContent = '';
            }, 3000);
            return;
        }

        // 验证两次密码是否一致
        if (password !== confirmPassword) {
            registerErrorMessage.textContent = '两次输入的密码不一致';
            setTimeout(() => {
                registerErrorMessage.textContent = '';
            }, 3000);
            return;
        }

        // 检查用户名是否已存在
        if (users[username]) {
            registerErrorMessage.textContent = '用户名已存在';
            setTimeout(() => {
                registerErrorMessage.textContent = '';
            }, 3000);
            return;
        }

        // 注册成功，保存用户数据
        users[username] = password;
        saveUsers(users);

        // 自动登录新注册的用户
        localStorage.setItem('currentUser', username);// 保存当前登录用户
        window.location.href = 'calculator.html';
    });
});