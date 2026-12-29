// 导航切换页面
const navBtns = document.querySelectorAll('.nav-item');
const pages = document.querySelectorAll('.page');

navBtns.forEach(btn => {
    btn.onclick = function(){
        const targetId = this.dataset.target;
        if(!targetId) return;
        // 清除激活
        navBtns.forEach(b=>b.classList.remove('active'));
        this.classList.add('active');
        pages.forEach(p=>p.classList.remove('show'));
        document.getElementById(targetId).classList.add('show');
    }
})

// 留言提交
const form = document.getElementById('msgForm');
if(form){
    form.onsubmit = function(e){
        e.preventDefault();
        alert("留言提交成功！");
        form.reset();
    }
}
