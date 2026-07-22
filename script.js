// ===== Page Navigation =====
const pages = {
  home: document.getElementById('page-home'),
  directory: document.getElementById('page-directory'),
  detail: document.getElementById('page-detail'),
};

function showPage(name, direction) {
  Object.keys(pages).forEach(key => {
    const p = pages[key];
    if (key === name) {
      p.classList.remove('hidden');
      p.classList.add('active');
    } else {
      p.classList.add('hidden');
      p.classList.remove('active');
    }
  });
  window.scrollTo(0, 0);
}

document.addEventListener('DOMContentLoaded', () => {
  showPage('home');
  buildItinerary();
});

// ===== Homepage: scroll hint click =====
document.querySelector('.scroll-hint')?.addEventListener('click', () => {
  showPage('directory');
});

// ===== Directory Back =====
document.getElementById('dirBack')?.addEventListener('click', () => {
  showPage('home');
});

// ===== Accordion =====
document.querySelectorAll('.accordion-item').forEach(item => {
  item.addEventListener('click', function (e) {
    const body = this.querySelector('.accordion-body');
    const subItem = e.target.closest('.sub-item');
    if (subItem) return;
    this.classList.toggle('open');
  });
});

document.querySelectorAll('.sub-item').forEach(item => {
  item.addEventListener('click', function (e) {
    e.stopPropagation();
    const city = this.dataset.city;
    if (city === '新疆') {
      showPage('detail', 'forward');
      setTimeout(() => {
        document.querySelector('.detail-content')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 400);
    }
  });
});

// ===== Detail Back =====
document.getElementById('detailBack')?.addEventListener('click', () => {
  showPage('directory');
});

// ===== Build Itinerary =====
function buildItinerary() {
  const container = document.getElementById('timelineContainer');
  if (!container) return;

  const raw = [
    { day: '7月2日', items: [
      { time: '12:20', text: '落地博乐机场' },
      { time: '15:30', text: '赛里木湖开始游玩' },
      { time: '18:30', text: '出去吃个晚饭' },
      { time: '19:30', text: '进景区' },
      { time: '22:00', text: '看日落回酒店' },
    ]},
    { day: '7月3日', items: [
      { time: '6:00', text: '看日出' },
      { time: '9:00', text: '回酒店拿行李吃早饭（车程2h）' },
      { time: '12:00', text: '伊昭公路（车程1h）' },
      { time: '13:00', text: '白石峰（车程1h）' },
      { time: '15:00', text: '野狼谷（车程30min）' },
      { time: '16:00', text: '昭苏花海（车程1h）' },
      { time: '18:00', text: '昭苏玉湖（车程1h）' },
      { time: '19:30', text: '夏塔' },
    ]},
    { day: '7月4日', items: [
      { time: '8:20', text: '到达夏塔门口' },
      { time: '13:30', text: '游玩结束门口集合' },
      { time: '14:30', text: '吃个中饭（车程3h）' },
      { time: '18:00', text: '喀拉峻' },
      { time: '21:00', text: '看完日落出发（车程30min）' },
      { time: '22:30', text: '特克斯' },
    ]},
    { day: '7月5日', items: [
      { time: '8:00', text: '特克斯出发（车程3h）' },
      { time: '12:00', text: '吃好中饭进那拉提' },
      { time: '17:00', text: '河谷草原玩好' },
      { time: '21:00', text: '空中草原下山' },
      { time: '22:00', text: '回酒店' },
    ]},
    { day: '7月6日', items: [
      { time: '9:00', text: '出发独库' },
    ]},
    { day: '7月7日', items: [
      { time: '9:30', text: '高铁到乌鲁木齐' },
      { time: '18:00', text: '市区出发机场' },
    ]},
  ];

  const icons = ['⭐', '❤️', '🌸', '✨', '🎈', '🍃', '🌻', '🦋', '🌈', '☀️'];

  raw.forEach((dayData, di) => {
    const sep = document.createElement('div');
    sep.className = 'day-separator';
    sep.textContent = `✧ ${dayData.day} ✧`;
    container.appendChild(sep);

    dayData.items.forEach((item, ii) => {
      const el = document.createElement('div');
      el.className = 'timeline-item';
      el.style.animationDelay = `${ii * 0.1}s`;
      el.innerHTML = `
        <span class="time">✎ ${item.time}</span>
        <span class="text">${item.text}</span>
        <span class="icon">${icons[(di * dayData.items.length + ii) % icons.length]}</span>
      `;
      container.appendChild(el);
    });
  });
}
