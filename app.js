const cities = [{
  id: 'gz',
  name: '广州',
  emoji: '🏙️',
  image: 'https://images.unsplash.com/photo-1523731407965-2430cd12f5e4?auto=format&fit=crop&w=900&q=82',
  desc: '早茶 · 骑楼 · 博物馆',
  tag: '周末首选',
  spots: [{
    day: 1,
    time: '09:00',
    title: '永庆坊 · 西关慢行',
    desc: '骑楼街拍和传统手信，适合早起出发',
    categories: ['城市漫游', '拍照出片', '人文历史'],
    tags: ['步行可达', '免费']
  }, {
    day: 1,
    time: '12:00',
    title: '上下九午餐',
    desc: '学生友好粤菜，人均 ¥35 起',
    categories: ['美食'],
    tags: ['学生折扣']
  }, {
    day: 2,
    time: '09:30',
    title: '广东省博物馆',
    desc: '提前预约，探索海洋与自然展厅',
    categories: ['人文历史', '自然风光'],
    tags: ['需预约', '免费']
  }, {
    day: 2,
    time: '19:00',
    title: '珠江夜游（自选）',
    desc: '用学生票看一场广州夜景',
    categories: ['拍照出片', '城市漫游'],
    tags: ['¥45 起', '可选']
  }, {
    day: 3,
    time: '10:00',
    title: '沙面岛晨拍',
    desc: '沿江散步，打卡欧陆风格老建筑',
    categories: ['拍照出片', '城市漫游'],
    tags: ['免费']
  }, {
    day: 4,
    time: '14:00',
    title: '荔枝湾涌慢游',
    desc: '水岸绿道和岭南园林，节奏轻松',
    categories: ['自然风光', '人文历史'],
    tags: ['免费', '慢游']
  }, {
    day: 5,
    time: '09:00',
    title: '大学城骑行',
    desc: '租一辆共享单车，逛校园与江边',
    categories: ['自然风光', '城市漫游'],
    tags: ['骑行', '低成本']
  }]
}, {
  id: 'sz',
  name: '深圳',
  emoji: '🌆',
  image: 'https://images.unsplash.com/photo-1519501025264-65ba15a82390?auto=format&fit=crop&w=900&q=82',
  desc: '海岸线 · 艺术 · 夜生活',
  tag: '城市漫游',
  spots: [{
    day: 1,
    time: '09:30',
    title: '莲花山公园',
    desc: '俯瞰福田城市天际线，地铁直达',
    categories: ['自然风光', '拍照出片'],
    tags: ['免费', '地铁直达']
  }, {
    day: 1,
    time: '12:30',
    title: '华侨城创意园',
    desc: '独立咖啡店和展览，拍照友好',
    categories: ['城市漫游', '拍照出片'],
    tags: ['文艺', '人均 ¥30']
  }, {
    day: 2,
    time: '16:00',
    title: '深圳湾公园',
    desc: '骑行看落日，租车约 ¥20/小时',
    categories: ['自然风光', '拍照出片'],
    tags: ['落日必去']
  }, {
    day: 2,
    time: '19:30',
    title: '海上世界',
    desc: '沿海散步，晚餐选择丰富',
    categories: ['美食', '城市漫游'],
    tags: ['夜生活']
  }, {
    day: 3,
    time: '10:00',
    title: '大鹏所城',
    desc: '古城墙和海风，一次完成历史与海边',
    categories: ['人文历史', '自然风光'],
    tags: ['学生票 ¥10']
  }, {
    day: 4,
    time: '14:00',
    title: '南头古城',
    desc: '老城街巷里找平价小吃和独立店铺',
    categories: ['人文历史', '美食'],
    tags: ['Citywalk']
  }, {
    day: 5,
    time: '09:00',
    title: '梧桐山轻徒步',
    desc: '选择半程路线，带水和防晒即可',
    categories: ['自然风光'],
    tags: ['免费', '量力而行']
  }]
}, {
  id: 'zh',
  name: '珠海',
  emoji: '🌊',
  image: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=900&q=82',
  desc: '海岛 · 情侣路 · 轻度假',
  tag: '松弛感',
  spots: [{
    day: 1,
    time: '09:00',
    title: '情侣路骑行',
    desc: '沿海骑行 8km，日落前最舒服',
    categories: ['自然风光', '拍照出片'],
    tags: ['租车 ¥25', '海景']
  }, {
    day: 1,
    time: '12:00',
    title: '湾仔海鲜街',
    desc: '多人分摊更划算，海鲜现点现做',
    categories: ['美食'],
    tags: ['人均 ¥55']
  }, {
    day: 2,
    time: '15:00',
    title: '爱情邮局',
    desc: '打卡城市地标，寄一张明信片',
    categories: ['拍照出片', '城市漫游'],
    tags: ['拍照']
  }, {
    day: 2,
    time: '19:00',
    title: '日月贝歌剧院',
    desc: '华灯初上后沿海散步',
    categories: ['城市漫游', '拍照出片'],
    tags: ['免费']
  }, {
    day: 3,
    time: '09:30',
    title: '东澳岛慢徒步',
    desc: '乘船上岛，走一段海岸线再回程',
    categories: ['自然风光'],
    tags: ['船票另计']
  }, {
    day: 4,
    time: '15:00',
    title: '北山大院',
    desc: '老建筑里喝咖啡、看小展览',
    categories: ['人文历史', '城市漫游'],
    tags: ['人均 ¥30']
  }, {
    day: 5,
    time: '10:00',
    title: '唐家湾古镇',
    desc: '逛古街和小店，体验珠海慢生活',
    categories: ['人文历史', '美食'],
    tags: ['免费']
  }]
}, {
  id: 'fs',
  name: '佛山',
  emoji: '🥋',
  image: 'https://images.unsplash.com/photo-1533929736458-ca588d08c8be?auto=format&fit=crop&w=900&q=82',
  desc: '岭南 · 武术 · 美食',
  tag: '人文宝藏',
  spots: [{
    day: 1,
    time: '09:30',
    title: '祖庙博物馆',
    desc: '醒狮与武术的岭南文化地标',
    categories: ['人文历史'],
    tags: ['学生票 ¥10']
  }, {
    day: 1,
    time: '12:00',
    title: '岭南天地',
    desc: '老建筑里的平价广府小吃',
    categories: ['美食', '人文历史'],
    tags: ['人均 ¥30']
  }, {
    day: 2,
    time: '15:00',
    title: '南风古灶',
    desc: '看陶艺、逛古灶，适合慢慢走',
    categories: ['人文历史', '拍照出片'],
    tags: ['学生票 ¥12']
  }, {
    day: 2,
    time: '19:00',
    title: '创意产业园晚餐',
    desc: '夜游老厂房改造街区',
    categories: ['美食', '城市漫游'],
    tags: ['拍照']
  }, {
    day: 3,
    time: '10:00',
    title: '顺德清晖园',
    desc: '岭南园林一日小游，地铁加公交可达',
    categories: ['自然风光', '人文历史'],
    tags: ['学生票 ¥15']
  }, {
    day: 4,
    time: '11:00',
    title: '逢简水乡',
    desc: '水乡小桥和摇橹船，适合慢慢拍',
    categories: ['自然风光', '拍照出片'],
    tags: ['免费']
  }, {
    day: 5,
    time: '09:00',
    title: '顺德早茶路线',
    desc: '四人分摊一桌点心，吃得更丰富',
    categories: ['美食'],
    tags: ['多人分摊']
  }]
}, {
  id: 'hz',
  name: '惠州',
  emoji: '🏝️',
  image: 'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=900&q=82',
  desc: '双月湾 · 海鲜 · 露营',
  tag: '海边出逃',
  spots: [{
    day: 1,
    time: '08:30',
    title: '双月湾观景台',
    desc: '看两湾交汇，早晨人少景好',
    categories: ['自然风光', '拍照出片'],
    tags: ['免费', '早起']
  }, {
    day: 1,
    time: '11:00',
    title: '海龟湾自然保护区',
    desc: '预约入园，沿海岸线散步',
    categories: ['自然风光', '人文历史'],
    tags: ['学生票 ¥15']
  }, {
    day: 2,
    time: '15:30',
    title: '小星山浮潜（自选）',
    desc: '拼船出海，4 人同行更划算',
    categories: ['自然风光'],
    tags: ['拼团 ¥99 起']
  }, {
    day: 2,
    time: '19:00',
    title: '港口海鲜市场',
    desc: '买海鲜到店加工，人均约 ¥60',
    categories: ['美食'],
    tags: ['多人分摊']
  }, {
    day: 3,
    time: '09:00',
    title: '巽寮湾沙滩日出',
    desc: '带上早餐，在海边看一天开始',
    categories: ['自然风光', '拍照出片'],
    tags: ['免费']
  }, {
    day: 4,
    time: '14:00',
    title: '惠州西湖漫步',
    desc: '城市里的低成本半日自然路线',
    categories: ['自然风光', '城市漫游'],
    tags: ['免费']
  }, {
    day: 5,
    time: '10:00',
    title: '海边露营体验',
    desc: '多人拼装备和营位，先确认天气',
    categories: ['自然风光', '城市漫游'],
    tags: ['拼团价', '需预约']
  }]
}, {
  id: 'st',
  name: '汕头',
  emoji: '🍵',
  image: 'https://images.unsplash.com/photo-1518005020951-eccb494ad742?auto=format&fit=crop&w=900&q=82',
  desc: '潮汕 · 骑楼 · 工夫茶',
  tag: '吃货出发',
  spots: [{
    day: 1,
    time: '09:30',
    title: '小公园骑楼群',
    desc: '一边逛老城，一边吃潮汕小食',
    categories: ['人文历史', '城市漫游', '美食'],
    tags: ['免费', 'Citywalk']
  }, {
    day: 1,
    time: '12:00',
    title: '福合埕牛肉丸',
    desc: '现打牛肉丸，人均 ¥40 左右',
    categories: ['美食'],
    tags: ['必吃']
  }, {
    day: 2,
    time: '15:00',
    title: '礐石风景区',
    desc: '登高看海，缆车学生票更优惠',
    categories: ['自然风光', '拍照出片'],
    tags: ['学生票 ¥18']
  }, {
    day: 2,
    time: '19:00',
    title: '广场轮渡看夜景',
    desc: '一块钱的海上日落体验',
    categories: ['拍照出片', '自然风光'],
    tags: ['船票 ¥1']
  }, {
    day: 3,
    time: '10:00',
    title: '汕头老妈宫戏台',
    desc: '看潮剧和老城建筑，感受地方文化',
    categories: ['人文历史'],
    tags: ['免费']
  }, {
    day: 4,
    time: '11:00',
    title: '潮州古城一日往返',
    desc: '顺路看牌坊街和广济桥',
    categories: ['人文历史', '拍照出片'],
    tags: ['交通另计']
  }, {
    day: 5,
    time: '08:00',
    title: '潮汕工夫茶体验',
    desc: '跟着本地茶馆学一套冲泡礼法',
    categories: ['美食', '人文历史'],
    tags: ['人均 ¥25']
  }]
}];

const interests = ['美食', '自然风光', '城市漫游', '人文历史', '拍照出片'];
const limits = {
  days: {
    min: 1,
    max: 5
  },
  people: {
    min: 1,
    max: 8
  }
};
const defaults = {
  origin: 'gz',
  destId: 'gz',
  budget: 800,
  days: 2,
  people: 2,
  interest: '美食',
  activeDay: 1
};
const $ = selector => document.querySelector(selector);
const $$ = selector => [...document.querySelectorAll(selector)];
const cityById = id => cities.find(city => city.id === id) || cities[0];
const currentDestination = state => cityById(state.destId);

function escapeHtml(value) {
  return String(value ?? '').replace(/[&<>'"]/g, character => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    "'": '&#39;',
    '"': '&quot;'
  } [character]));
}

function isValidCity(id) {
  return cities.some(city => city.id === id);
}

function isValidInterest(value) {
  return interests.includes(value);
}

function loadSaved() {
  try {
    const raw = JSON.parse(localStorage.getItem('yueyouji-saved') || '[]');
    if (!Array.isArray(raw)) return [];
    return raw.filter(item => item && typeof item === 'object' && isValidCity(item.destId) && isValidCity(item.origin)).map(item => ({
      id: typeof item.id === 'string' ? item.id : window.crypto?.randomUUID?.() || `${Date.now()}-${Math.random()}`,
      origin: item.origin,
      destId: item.destId,
      budget: Number.isFinite(Number(item.budget)) ? Math.min(2000, Math.max(300, Math.round(Number(item.budget) / 50) * 50)) : defaults.budget,
      days: Number.isFinite(Number(item.days)) ? Math.min(limits.days.max, Math.max(limits.days.min, Math.round(Number(item.days)))) : defaults.days,
      people: Number.isFinite(Number(item.people)) ? Math.min(limits.people.max, Math.max(limits.people.min, Math.round(Number(item.people)))) : defaults.people,
      interest: isValidInterest(item.interest) ? item.interest : defaults.interest,
      createdAt: Number.isFinite(Number(item.createdAt)) ? Number(item.createdAt) : Date.now()
    }));
  } catch {
    return [];
  }
}

const state = {
  ...defaults,
  saved: loadSaved()
};

function showToast(message) {
  const toast = $('#toast');
  toast.textContent = message;
  toast.classList.add('show');
  clearTimeout(showToast.timer);
  showToast.timer = setTimeout(() => toast.classList.remove('show'), Math.max(2200, Math.min(5000, message.length * 70)));
}

function persistSaved() {
  try {
    localStorage.setItem('yueyouji-saved', JSON.stringify(state.saved));
    return true;
  } catch {
    showToast('本地保存失败，本次修改已生效');
    return false;
  }
}

function formatSavedTime(timestamp) {
  const date = new Date(timestamp);
  return Number.isNaN(date.getTime()) ? '已保存' : `${new Intl.DateTimeFormat('zh-CN', { month: 'numeric', day: 'numeric' }).format(date)} 保存`;
}

function sameRoute(a, b) {
  return a.origin === b.origin && a.destId === b.destId && a.budget === b.budget && a.days === b.days && a.people === b.people && a.interest === b.interest;
}

function buildShareUrl() {
  const url = new URL(window.location.href);
  url.search = '';
  url.hash = 'route';
  url.searchParams.set('origin', state.origin);
  url.searchParams.set('dest', state.destId);
  url.searchParams.set('days', String(state.days));
  url.searchParams.set('budget', String(state.budget));
  url.searchParams.set('people', String(state.people));
  url.searchParams.set('interest', state.interest);
  return url.toString();
}

function applySharedState() {
  const params = new URLSearchParams(window.location.search);
  if (isValidCity(params.get('origin'))) state.origin = params.get('origin');
  if (isValidCity(params.get('dest'))) state.destId = params.get('dest');
  const budget = Number(params.get('budget'));
  const days = Number(params.get('days'));
  const people = Number(params.get('people'));
  if (Number.isFinite(budget) && budget >= 300 && budget <= 2000) state.budget = Math.round(budget / 50) * 50;
  if (Number.isFinite(days)) state.days = Math.min(limits.days.max, Math.max(limits.days.min, Math.round(days)));
  if (Number.isFinite(people)) state.people = Math.min(limits.people.max, Math.max(limits.people.min, Math.round(people)));
  if (isValidInterest(params.get('interest'))) state.interest = params.get('interest');
}

function copyText(value) {
  return navigator.clipboard && window.isSecureContext ? navigator.clipboard.writeText(value) : Promise.reject(new Error('clipboard-unavailable'));
}

function openCopyFallback(value, title = '复制分享链接') {
  $('#copyDialogTitle').textContent = title;
  $('#copyField').value = value;
  $('#copyDialog').hidden = false;
  $('#copyField').focus();
  $('#copyField').select();
}

function closeCopyFallback() {
  $('#copyDialog').hidden = true;
}

function renderCitySelector() {
  const origin = cities.map(city => `<span class="city-option"><input type="radio" name="origin" id="origin-${city.id}" value="${city.id}" ${city.id === state.origin ? 'checked' : ''}><label for="origin-${city.id}">${escapeHtml(city.name)}</label></span>`).join('');
  const destination = cities.map(city => `<span class="city-option"><input type="radio" name="destination" id="destination-${city.id}" value="${city.id}" ${city.id === state.destId ? 'checked' : ''}><label for="destination-${city.id}">${escapeHtml(city.name)}</label></span>`).join('');
  $('#originSelector').innerHTML = origin;
  $('#destinationSelector').innerHTML = destination;
  $('#originSelector').onchange = event => {
    state.origin = event.target.value;
    renderInsight();
    renderRoute();
    syncSaveButton();
  };
  $('#destinationSelector').onchange = event => {
    state.destId = event.target.value;
    state.activeDay = 1;
    renderCities();
    renderInsight();
    renderRoute();
    syncSaveButton();
  };
}

function renderInterests() {
  $('#interestChips').innerHTML = interests.map((interest, index) => `<span class="interest-option"><input type="radio" name="interest" id="interest-${index}" value="${escapeHtml(interest)}" ${state.interest === interest ? 'checked' : ''}><label for="interest-${index}">${escapeHtml(interest)}</label></span>`).join('');
  $('#interestChips').onchange = event => {
    state.interest = event.target.value;
    state.activeDay = 1;
    renderRoute();
    syncSaveButton();
  };
}

function renderCities() {
  $('#cityCards').innerHTML = cities.map(city => `<button type="button" class="city-card ${city.id === state.destId ? 'active' : ''}" data-city="${city.id}" aria-pressed="${city.id === state.destId}"><img class="city-photo" src="${city.image}" alt="${escapeHtml(city.name)}实景照片" loading="lazy" decoding="async"><span class="city-card-shade" aria-hidden="true"></span><span class="city-emoji" aria-hidden="true">${city.emoji}</span><span class="city-temp" title="温度为演示数据">实景</span><h3>${escapeHtml(city.name)}</h3><p>${escapeHtml(city.desc)}</p><span class="city-tag">${escapeHtml(city.tag)}</span></button>`).join('');
  $$('#cityCards .city-photo').forEach(photo => photo.addEventListener('error', () => { photo.style.display = 'none'; }, { once: true }));
  $('#cityCards').onclick = event => {
    const card = event.target.closest('[data-city]');
    if (!card) return;
    state.destId = card.dataset.city;
    state.activeDay = 1;
    const destinationRadio = document.getElementById(`destination-${state.destId}`);
    if (destinationRadio) destinationRadio.checked = true;
    $$('.city-card').forEach(button => {
      const active = button.dataset.city === state.destId;
      button.classList.toggle('active', active);
      button.setAttribute('aria-pressed', String(active));
    });
    renderInsight();
    renderRoute();
    syncSaveButton();
    document.querySelector('.route-section').scrollIntoView({
      behavior: 'smooth',
      block: 'start'
    });
    showToast(`已切换到${cityById(state.destId).name}路线`);
  };
}

function renderInsight() {
  const origin = cityById(state.origin).name;
  const destination = currentDestination(state);
  $('#tipCopy').textContent = `${origin}出发到${destination.name}，优先选择早班交通，学生票和错峰出发通常更省预算。`;
  $('#tipOrigin').textContent = origin;
  $('#tipDestination').textContent = destination.name;
  $('#heroPhoto').style.display = '';
  $('#heroPhoto').src = destination.image;
  $('#heroPhoto').alt = `${destination.name}实景照片示例`;
}

function budgetBreakdown() {
  const nights = Math.max(state.days - 1, 0);
  const rooms = Math.ceil(state.people / 2);
  const target = Math.max(300, state.budget) * state.people;
  const raw = {
    transport: 120 + Math.max(state.days - 1, 0) * 25,
    stay: nights * rooms * 180,
    food: state.days * state.people * 65,
    tickets: state.days * state.people * 40
  };
  const scale = target / Object.values(raw).reduce((sum, value) => sum + value, 0);
  const parts = Object.fromEntries(Object.entries(raw).map(([key, value]) => [key, Math.round(value * scale)]));
  parts.total = Object.values(parts).reduce((sum, value) => sum + value, 0);
  parts.nights = nights;
  parts.rooms = rooms;
  return parts;
}

function spotsForDay(city, day) {
  return [...city.spots.filter(spot => spot.day === day)].sort((a, b) => Number(b.categories.includes(state.interest)) - Number(a.categories.includes(state.interest)));
}

function renderRoute() {
  const destination = currentDestination(state);
  state.activeDay = Math.min(state.activeDay, state.days);
  const spots = spotsForDay(destination, state.activeDay);
  const originName = cityById(state.origin).name;
  $('#routeTitle').textContent = `为你拼好的一条${state.days === 1 ? '一日' : `${state.days}日`}路线`;
  const routeMeta = `${originName} → ${destination.name} · ${state.people} 人 · ${state.days} 天${state.days > 1 ? ` ${state.days - 1} 晚` : ''} · ${state.interest}偏好`;
  const dayTabs = Array.from({
    length: state.days
  }, (_, index) => `<button class="day-tab" type="button" role="tab" aria-selected="${state.activeDay === index + 1}" aria-controls="day-panel" data-day="${index + 1}">Day ${index + 1}</button>`).join('');
  const plan = spots.length ? spots.map(spot => `<div class="day-plan"><span class="plan-time">${escapeHtml(spot.time)}</span><span class="plan-line" aria-hidden="true"><i class="plan-dot"></i></span><div class="plan-content"><h4>${escapeHtml(spot.title)}</h4><p>${escapeHtml(spot.desc)}</p><div class="plan-tags">${spot.tags.map((tag, index) => `<span class="plan-tag ${index === 1 ? 'orange' : ''}">${escapeHtml(tag)}</span>`).join('')}</div></div></div>`).join('') : '<div class="empty-day"><strong>这一天还没有安排</strong><span>可以切换兴趣，或把它留作自由探索日。</span></div>';
  $('#timelineCard').innerHTML = `<div class="route-summary"><div class="summary-copy"><span class="route-badge" aria-hidden="true">${destination.emoji}</span><div><h3>${escapeHtml(originName)} → ${escapeHtml(destination.name)} · ${escapeHtml(state.interest)}主题游</h3><p>${escapeHtml(routeMeta)}</p></div></div><div class="summary-stats"><strong>¥${state.budget}</strong><small>人均总预算</small></div></div><div class="day-tabs" role="tablist" aria-label="选择行程日">${dayTabs}</div><div id="day-panel" role="tabpanel" aria-label="Day ${state.activeDay}">${plan}</div>`;
  $$('#timelineCard .day-tab').forEach(button => button.addEventListener('click', () => {
    state.activeDay = Number(button.dataset.day);
    renderRoute();
    $('#timelineCard .day-tab')[state.activeDay - 1]?.focus();
  }));
  $$('#timelineCard .day-tab').forEach(button => button.addEventListener('keydown', event => {
    if (!['ArrowLeft', 'ArrowRight'].includes(event.key)) return;
    event.preventDefault();
    const next = event.key === 'ArrowRight' ? Math.min(state.days, state.activeDay + 1) : Math.max(1, state.activeDay - 1);
    state.activeDay = next;
    renderRoute();
    $('#timelineCard .day-tab')[next - 1]?.focus();
  }));
  renderBudget();
}

function renderBudget() {
  const parts = budgetBreakdown();
  const labels = [
    ['交通', parts.transport],
    ['住宿', parts.stay],
    ['餐饮', parts.food],
    ['门票/体验', parts.tickets]
  ];
  const maxAmount = Math.max(...labels.map(([, amount]) => amount), 1);
  const stayNote = parts.nights === 0 ? '一日游不计住宿' : `${parts.nights} 晚 · ${parts.rooms} 间房`;
  const savingNote = state.people >= 4 ? '多人拼房与分摊' : '两人拼住或选择青旅床位';
  $('#budgetCard').innerHTML = `<div class="budget-head"><h3>预算拆分</h3><span>${state.people} 人合计</span></div><div class="budget-total"><strong>¥${parts.total.toLocaleString()}</strong><span>约 ¥${state.budget.toLocaleString()} / 人 · ${state.days} 天</span></div><div class="budget-bars">${labels.map(([label, amount]) => `<div class="budget-line"><span>${label}</span><div class="budget-bar"><i style="width:${Math.max(amount ? 12 : 0, amount / maxAmount * 100)}%"></i></div><b>¥${amount}</b><small>${Math.round(amount / parts.total * 100)}%</small></div>`).join('')}</div><div class="budget-tip">💡 ${escapeHtml(stayNote)}。选择学生票和${escapeHtml(savingNote)}，可以把预算留给更想去的地方。</div>`;
}

function renderSaved() {
  $('#savedCount').textContent = String(state.saved.length);
  $('#mobileSavedCount').textContent = String(state.saved.length);
  $('#savedList').innerHTML = state.saved.length ? state.saved.map(item => {
    const origin = cityById(item.origin);
    const destination = cityById(item.destId);
    return `<article class="saved-item" data-saved-id="${escapeHtml(item.id)}" tabindex="0" role="button" aria-label="还原${escapeHtml(origin.name)}到${escapeHtml(destination.name)}的路线"><span class="saved-symbol" aria-hidden="true">${destination.emoji}</span><div><h4>${escapeHtml(origin.name)} → ${escapeHtml(destination.name)} · ${escapeHtml(item.interest)}路线</h4><p>${item.people} 人 · ${item.days} 天 · 人均 ¥${item.budget} · ${formatSavedTime(item.createdAt)}</p></div><button class="remove-saved" type="button" data-remove-id="${escapeHtml(item.id)}" aria-label="删除${escapeHtml(origin.name)}到${escapeHtml(destination.name)}的路线">×</button></article>`;
  }).join('') : '<div class="empty-saved"><div><strong>还没有收藏路线</strong>生成一条路线，把它留给下次出发。</div></div>';
}

function syncSaveButton() {
  const exists = state.saved.some(item => sameRoute(item, state));
  const button = $('#saveButton');
  button.classList.toggle('saved', exists);
  button.innerHTML = exists ? '<span aria-hidden="true">✓</span> <span>已收藏路线</span>' : '<span aria-hidden="true">♡</span> <span>收藏路线</span>';
}

function syncForm() {
  $('#budget').value = String(state.budget);
  $('#budgetOutput').textContent = `¥${state.budget}`;
  $('#daysOutput').textContent = `${state.days} 天`;
  $('#peopleOutput').textContent = `${state.people} 人`;
  $$('[data-step="days"][data-dir="-1"]').forEach(button => {
    button.disabled = state.days <= limits.days.min;
  });
  $$('[data-step="days"][data-dir="1"]').forEach(button => {
    button.disabled = state.days >= limits.days.max;
  });
  $$('[data-step="people"][data-dir="-1"]').forEach(button => {
    button.disabled = state.people <= limits.people.min;
  });
  $$('[data-step="people"][data-dir="1"]').forEach(button => {
    button.disabled = state.people >= limits.people.max;
  });
}

function renderAll() {
  renderCitySelector();
  renderInterests();
  renderCities();
  renderInsight();
  renderRoute();
  renderSaved();
  syncSaveButton();
  syncForm();
}

$('#preferenceForm').addEventListener('click', event => {
  const button = event.target.closest('[data-step]');
  if (!button) return;
  const key = button.dataset.step;
  state[key] = Math.min(limits[key].max, Math.max(limits[key].min, state[key] + Number(button.dataset.dir)));
  state.activeDay = Math.min(state.activeDay, state.days);
  renderRoute();
  syncForm();
  syncSaveButton();
});
$('#budget').addEventListener('input', event => {
  state.budget = Number(event.target.value);
  $('#budgetOutput').textContent = `¥${state.budget}`;
  renderRoute();
  syncSaveButton();
});
$('#preferenceForm').addEventListener('submit', event => {
  event.preventDefault();
  renderRoute();
  document.querySelector('.route-section').scrollIntoView({
    behavior: 'smooth',
    block: 'start'
  });
  showToast('路线已更新，祝你玩得开心！');
});
$('#resetButton').addEventListener('click', () => {
  Object.assign(state, defaults);
  renderAll();
  showToast('偏好已重置');
});
$('#saveButton').addEventListener('click', () => {
  if (state.saved.some(item => sameRoute(item, state))) {
    showToast('这条路线已经收藏过啦');
    return;
  }
  state.saved.unshift({
    id: window.crypto?.randomUUID?.() || `${Date.now()}-${Math.random()}`,
    origin: state.origin,
    destId: state.destId,
    budget: state.budget,
    days: state.days,
    people: state.people,
    interest: state.interest,
    createdAt: Date.now()
  });
  if (persistSaved()) {
    renderSaved();
    syncSaveButton();
    showToast('已收藏，可在下方查看');
  }
});
$('#savedList').addEventListener('click', event => {
  const remove = event.target.closest('[data-remove-id]');
  if (remove) {
    state.saved = state.saved.filter(item => item.id !== remove.dataset.removeId);
    const savedOk = persistSaved();
    renderSaved();
    syncSaveButton();
    showToast(savedOk ? '已移除收藏' : '本地保存失败，本次删除只在当前页面生效');
    return;
  }
  const item = event.target.closest('[data-saved-id]');
  if (!item) return;
  const saved = state.saved.find(route => route.id === item.dataset.savedId);
  if (!saved) return;
  Object.assign(state, {
    origin: saved.origin,
    destId: saved.destId,
    budget: saved.budget,
    days: saved.days,
    people: saved.people,
    interest: saved.interest,
    activeDay: 1
  });
  renderAll();
  document.querySelector('.route-section').scrollIntoView({
    behavior: 'smooth',
    block: 'start'
  });
  showToast('已还原这条收藏路线');
});
$('#savedList').addEventListener('keydown', event => {
  if (event.target.closest('[data-remove-id]')) return;
  const item = event.target.closest('[data-saved-id]');
  if (item && (event.key === 'Enter' || event.key === ' ')) {
    event.preventDefault();
    item.click();
  }
});
$('#shareButton').addEventListener('click', () => {
  const url = buildShareUrl();
  copyText(url).then(() => showToast('分享链接已复制，打开即可还原路线')).catch(() => openCopyFallback(url));
});
$('#inviteButton').addEventListener('click', () => {
  const url = buildShareUrl();
  copyText(url).then(() => showToast('路线链接已复制，可发给同行者')).catch(() => openCopyFallback(url, '复制路线链接'));
});
$('#closeCopy').addEventListener('click', closeCopyFallback);
$('#manualCopy').addEventListener('click', () => {
  $('#copyField').focus();
  $('#copyField').select();
  showToast('已选中文本，请手动复制');
});
$('#copyDialog').addEventListener('click', event => {
  if (event.target === $('#copyDialog')) closeCopyFallback();
});
$('#shortcutHint').textContent = /Mac|iPhone|iPad/.test(navigator.platform) ? '⌘ ↵' : 'Ctrl ↵';
document.addEventListener('keydown', event => {
  if ((event.ctrlKey || event.metaKey) && event.key === 'Enter') {
    event.preventDefault();
    $('#preferenceForm').requestSubmit();
  }
  if (event.key === 'Escape' && !$('#copyDialog').hidden) closeCopyFallback();
});

function updateNav(activeId) {
  const navId = activeId === 'route' ? 'planner' : activeId;
  $$('.main-nav a, .mobile-tabs a').forEach(link => {
    const active = link.getAttribute('href') === `#${navId}`;
    link.classList.toggle('active', active);
    if (active) link.setAttribute('aria-current', 'page');
    else link.removeAttribute('aria-current');
  });
}
function initScrollEffects() {
  const revealItems = $$('.reveal');
  if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) {
    revealItems.forEach(item => item.classList.add('is-visible'));
    return;
  }
  if ('IntersectionObserver' in window) {
    const revealObserver = new IntersectionObserver(entries => entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        revealObserver.unobserve(entry.target);
      }
    }), { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });
    revealItems.forEach(item => revealObserver.observe(item));
  } else {
    revealItems.forEach(item => item.classList.add('is-visible'));
  }
  let ticking = false;
  window.addEventListener('scroll', () => {
    if (ticking) return;
    ticking = true;
    window.requestAnimationFrame?.(() => {
      const photo = $('#heroPhoto');
      if (photo) photo.style.transform = `scale(1.06) translateY(${Math.min(window.scrollY * 0.045, 28)}px)`;
      ticking = false;
    }) || (ticking = false);
  }, { passive: true });
}
const observedSections = ['planner', 'discover', 'route', 'saved'].map(id => document.getElementById(id));
if ('IntersectionObserver' in window) {
  const navObserver = new IntersectionObserver(entries => entries.forEach(entry => {
    if (entry.isIntersecting) updateNav(entry.target.id);
  }), {
    rootMargin: '-35% 0px -55% 0px'
  });
  observedSections.forEach(section => navObserver.observe(section));
}
$('#heroPhoto').addEventListener('error', () => { $('#heroPhoto').style.display = 'none'; });
applySharedState();
renderAll();
initScrollEffects();
