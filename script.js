const header = document.querySelector('.site-header');
const menu = document.querySelector('.menu-toggle');
menu?.addEventListener('click', () => {
  const open = header.classList.toggle('menu-open');
  menu.setAttribute('aria-expanded', String(open));
  menu.setAttribute('aria-label', open ? '关闭导航' : '打开导航');
});
document.querySelectorAll('.nav a').forEach(link => link.addEventListener('click', () => header.classList.remove('menu-open')));

document.querySelectorAll('.course-trigger').forEach(trigger => {
  trigger.addEventListener('click', () => {
    const item = trigger.closest('.course-item');
    const open = item.classList.contains('active');
    document.querySelectorAll('.course-item').forEach(other => {
      other.classList.remove('active');
      other.querySelector('.course-trigger').setAttribute('aria-expanded', 'false');
    });
    if (!open) { item.classList.add('active'); trigger.setAttribute('aria-expanded', 'true'); }
  });
});

const plans = {
  8: { type:'体验版', title:'跑出第一个 AI 工作流', desc:'适合公开课、企业内训和招生引流。帮助学员在一天内完成方向、产品雏形和第一个智能体工作流。', list:['一个一人公司方向','一个产品雏形','一个智能体工作流'] },
  16:{ type:'实战版', title:'搭好产品、内容与成交雏形', desc:'适合小班训练营。加入 AI 生图、视频与多岗位智能体实操，把核心经营动作真正做出来。', list:['产品与内容系统','三个智能体工作流','私域与成交 SOP'] },
  24:{ type:'完整版', title:'跑通最小商业闭环', desc:'适合系统课程和高客单训练营。从定位到复购，全程完成属于自己的 AI 一人公司经营系统。', list:['完整商业模式画布','标准交付与复购设计','90 天行动路线图'] }
};
const title = document.querySelector('[data-plan-title]'); const desc = document.querySelector('[data-plan-desc]'); const type = document.querySelector('.plan-type'); const list = document.querySelector('[data-plan-list]');
document.querySelectorAll('[data-plan]').forEach(tab => tab.addEventListener('click', () => {
  const plan = plans[tab.dataset.plan];
  document.querySelectorAll('[data-plan]').forEach(x => { x.classList.remove('selected'); x.setAttribute('aria-selected','false'); });
  tab.classList.add('selected'); tab.setAttribute('aria-selected','true');
  type.textContent = plan.type; title.textContent = plan.title; desc.textContent = plan.desc;
  list.innerHTML = plan.list.map(item => `<li>${item}</li>`).join('');
}));

const reveal = new IntersectionObserver(entries => entries.forEach(entry => { if(entry.isIntersecting){entry.target.classList.add('is-visible');reveal.unobserve(entry.target)} }),{threshold:.14});
document.querySelectorAll('.reveal,.reveal-delay').forEach(el => reveal.observe(el));
document.querySelector('.theme-toggle')?.addEventListener('click', () => document.documentElement.classList.toggle('force-light'));

const qrModal = document.querySelector('[data-qr-modal]');
const closeQr = () => { qrModal?.classList.remove('open'); qrModal?.setAttribute('aria-hidden', 'true'); };
document.querySelector('[data-qr-open]')?.addEventListener('click', () => { qrModal?.classList.add('open'); qrModal?.setAttribute('aria-hidden', 'false'); });
document.querySelectorAll('[data-qr-close]').forEach(item => item.addEventListener('click', closeQr));
document.addEventListener('keydown', event => { if (event.key === 'Escape') closeQr(); });
