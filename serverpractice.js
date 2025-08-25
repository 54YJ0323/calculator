const express = require('express');
const bodyParser = require('body-parser');
const path = require('path');
const app = express();
const port = 3000;
app.use(express.static(path.join(__dirname,'rescource')))
app.use(bodyParser.urlencoded({extended: true}));
app.get('/', (req, res) => {
    res.redirect('/login.html');
});
app.post('/login',(req,res) => {
    const{username,password}=req.body;
    const validUsername = 'admin';
    const validPassword = '123456';
    if(username === validUsername && password ===validPassword){
        res.redirect('/calculator.html');
    }else{
        res.send(`<script type="text/javascript">
        alert('用户名或密码错误，请重新输入！');
        window.location.href = '/login.html';
        </script>` );
    }
});
app.listen(port,()=> {
    console.log(`动态服务器已成功启动！`);
    console.log(`访问登录页：http://localhost:${port}`);
    console.log(`直接访问登录页：http://localhost:${port}/login.html`);
    console.log(`直接访问计算器页：http://localhost:${port}/calculator.html`);
});
