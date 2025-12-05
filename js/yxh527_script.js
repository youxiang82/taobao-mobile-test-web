// 渲染函数
function renderHome(data) {
  const container = document.getElementById('yxh527-home-list');
  if (!container) return;
  let html = '';
  data.forEach(item => {
    html += `
            <div class="yxh527-prod-item">
                <div class="yxh527-prod-img"><img src="${item.img}"></div>
                <div class="yxh527-prod-info">
                    <div class="yxh527-prod-title">${item.title}</div>
                    <div style="display:flex;align-items:baseline;">
                        <div class="yxh527-prod-price">¥${item.price}</div>
                        <div class="yxh527-prod-sales">${item.sales}</div>
                    </div>
                </div>
            </div>`;
  });
  container.innerHTML = html;
}

function renderMsg(data) {
  const container = document.getElementById('yxh527-msg-list-container');
  if (!container) return;
  let html = '';
  data.forEach(item => {
    // 点击第一项跳转聊天
    const link = item.id === 1 ? 'href="chat.html"' : 'href="#"';
    html += `
            <a ${link} class="yxh527-msg-item">
                <div class="yxh527-msg-avt"><img src="${item.avatar}"></div>
                <div class="yxh527-msg-content">
                    <div class="yxh527-msg-row1">
                        <span class="yxh527-msg-name">${item.name}</span>
                        <span class="yxh527-msg-time">${item.time}</span>
                    </div>
                    <div class="yxh527-msg-desc">${item.desc}</div>
                </div>
            </a>`;
  });
  container.innerHTML = html;
}

function renderChat(data) {
  const container = document.getElementById('yxh527-chat-body');
  if (!container) return;
  let html = '<div style="text-align:center;color:#ccc;font-size:12px;margin:10px 0;">2025年08月25日 11:33</div>';
  data.forEach(chat => {
    const isMe = chat.type === 'me' ? 'me' : '';
    const avatar = chat.type === 'me'
      ? 'https://placehold.co/100x100/000/fff?text=Me'
      : 'https://placehold.co/100x100/000/ffc300?text=QY';
    html += `
            <div class="yxh527-bubble-row ${isMe}">
                <div class="yxh527-bubble-avt"><img src="${avatar}"></div>
                <div class="yxh527-bubble-text">${chat.text}</div>
            </div>`;
  });
  container.innerHTML = html;
}

// 发送消息逻辑
function sendMessage() {
  const input = document.getElementById('yxh527-input');
  const val = input.value.trim();
  if (!val) return;
  const container = document.getElementById('yxh527-chat-body');
  container.innerHTML += `
        <div class="yxh527-bubble-row me">
            <div class="yxh527-bubble-avt"><img src="https://placehold.co/100x100/000/fff?text=Me"></div>
            <div class="yxh527-bubble-text">${val}</div>
        </div>`;
  input.value = '';
  container.scrollTop = container.scrollHeight;
}

// 购物车全选逻辑
function toggleSelectAll() {
  const allBtn = document.getElementById('yxh527-select-all');
  allBtn.classList.toggle('checked');
  const isChecked = allBtn.classList.contains('checked');
  document.querySelectorAll('.yxh527-cart-item .yxh527-radio').forEach(r => {
    if (isChecked) r.classList.add('checked');
    else r.classList.remove('checked');
  });
}

// 页面加载器
document.addEventListener('DOMContentLoaded', () => {
  // 根据当前页面ID加载对应数据
  const bodyId = document.body.id;

  if (bodyId === 'page-home' || bodyId === 'page-search') {
    fetch('data/yxh527_home.json')
      .then(r => r.json())
      .then(data => renderHome(data));
  }

  if (bodyId === 'page-msg') {
    fetch('data/yxh527_msg.json')
      .then(r => r.json())
      .then(data => renderMsg(data));
  }

  if (bodyId === 'page-chat') {
    fetch('data/yxh527_chat.json')
      .then(r => r.json())
      .then(data => renderChat(data));

    document.getElementById('send-btn').addEventListener('click', sendMessage);
  }

  if (bodyId === 'page-cart') {
    document.getElementById('yxh527-select-all').addEventListener('click', toggleSelectAll);
    document.querySelectorAll('.yxh527-radio').forEach(r => {
      r.addEventListener('click', function () { this.classList.toggle('checked') });
    });
  }
});