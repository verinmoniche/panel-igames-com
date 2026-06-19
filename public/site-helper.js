// public/site-helper.js
(function () {
  'use strict';

  // 配置数据
  const CONFIG = {
    siteUrl: 'https://panel-igames.com',
    brandName: '爱游戏',
    cardColor: '#4a90d9',
    badgeColor: '#f0ad4e'
  };

  // 模拟数据：关键词列表
  const keywords = ['爱游戏', '游戏平台', 'H5游戏', '休闲娱乐', '免费试玩'];

  // 提示卡片列表
  const tips = [
    '点击右上角“开始游戏”立即体验',
    '无需下载，打开浏览器即可畅玩',
    '每日签到可领取游戏积分',
    '遇到问题可点击右下角客服图标',
    '爱游戏平台支持社交分享功能'
  ];

  // 创建并注入样式
  function injectStyles() {
    const style = document.createElement('style');
    style.textContent = `
      .site-helper-card {
        background: #ffffff;
        border: 1px solid #e0e0e0;
        border-radius: 8px;
        box-shadow: 0 2px 8px rgba(0,0,0,0.08);
        padding: 16px 20px;
        margin: 12px 0;
        font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
        color: #333;
        line-height: 1.5;
      }
      .site-helper-card h4 {
        margin: 0 0 8px 0;
        font-size: 16px;
        color: ${CONFIG.cardColor};
        border-left: 4px solid ${CONFIG.cardColor};
        padding-left: 10px;
      }
      .site-helper-card p {
        margin: 6px 0;
        font-size: 14px;
      }
      .site-helper-card .badge {
        display: inline-block;
        background: ${CONFIG.badgeColor};
        color: #fff;
        border-radius: 12px;
        padding: 2px 10px;
        font-size: 12px;
        margin: 2px 4px 2px 0;
      }
      .site-helper-card .badge-secondary {
        background: #6c757d;
      }
      .site-helper-visit-note {
        background: #f8f9fa;
        border-left: 3px solid ${CONFIG.cardColor};
        padding: 8px 12px;
        border-radius: 4px;
        font-size: 13px;
        color: #555;
        margin-top: 10px;
      }
      .site-helper-visit-note a {
        color: ${CONFIG.cardColor};
        text-decoration: none;
        font-weight: 500;
      }
      .site-helper-visit-note a:hover {
        text-decoration: underline;
      }
    `;
    document.head.appendChild(style);
  }

  // 生成提示卡片
  function createTipCard() {
    const card = document.createElement('div');
    card.className = 'site-helper-card';
    const title = document.createElement('h4');
    title.textContent = `💡 ${CONFIG.brandName} 使用提示`;
    card.appendChild(title);

    const list = document.createElement('div');
    tips.forEach(tip => {
      const p = document.createElement('p');
      p.textContent = `• ${tip}`;
      list.appendChild(p);
    });
    card.appendChild(list);

    // 关键词徽章区
    const badgeContainer = document.createElement('div');
    badgeContainer.style.marginTop = '10px';
    const badgeLabel = document.createElement('span');
    badgeLabel.textContent = '热门关键词：';
    badgeLabel.style.fontWeight = '600';
    badgeLabel.style.fontSize = '13px';
    badgeContainer.appendChild(badgeLabel);

    keywords.forEach(kw => {
      const badge = document.createElement('span');
      badge.className = 'badge';
      badge.textContent = kw;
      badgeContainer.appendChild(badge);
    });
    card.appendChild(badgeContainer);

    // 访问说明
    const visitNote = document.createElement('div');
    visitNote.className = 'site-helper-visit-note';
    visitNote.innerHTML = `🔗 访问说明：请前往 <a href="${CONFIG.siteUrl}" target="_blank" rel="noopener noreferrer">${CONFIG.siteUrl}</a> 开始体验，推荐使用 Chrome 或 Edge 浏览器。`;
    card.appendChild(visitNote);

    return card;
  }

  // 初始化
  function init() {
    injectStyles();
    const container = document.querySelector('.site-helper-container');
    if (container) {
      container.appendChild(createTipCard());
    } else {
      // 若不存在容器，则追加到 body 前部
      const body = document.body;
      if (body) {
        const wrapper = document.createElement('div');
        wrapper.className = 'site-helper-container';
        wrapper.appendChild(createTipCard());
        body.insertBefore(wrapper, body.firstChild);
      }
    }
  }

  // 确保 DOM 加载完成
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();