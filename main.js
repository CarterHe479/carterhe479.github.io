const $ = selector => document.querySelector(selector)
const all = selector => [...document.querySelectorAll(selector)]
const links = all('nav a')
const sections = links.map(link => $(link.hash))
const menu = $('.hamburger')
const dialog = $('dialog')
let english = false
let scene = 0
const locations = [
  ['玉龙雪山，丽江', 'Yulong, Lijiang'],
  ['曼哈顿，纽约', 'Manhattan, NYC'],
  ['中央商务区，北京', 'CBD, Beijing']
]
const scenes = all('.landscape img')

function switchScene(step) {
  scene = (scene + step + scenes.length) % scenes.length
  scenes.forEach((img, index) => img.classList.toggle('current', index === scene))
  $('#place').textContent = locations[scene][Number(english)]
  $('#number').textContent = '0' + (scene + 1)
  $('.counter').style.setProperty('--progress', (scene + 1) / scenes.length * 100 + '%')
}
$('.prev').onclick = () => switchScene(-1)
$('.next').onclick = () => switchScene(1)

const translations = all('[data-en]').map(node => [node, node.innerHTML])
const labels = [
  ['#language', 'Switch to English', '切换中文'],
  ['.hamburger', '菜单', 'Menu'], ['nav', '导航', 'Navigation'],
  ['.scenes', '风景切换', 'Landscapes'], ['.prev', '上一幅', 'Previous landscape'],
  ['.next', '下一幅', 'Next landscape'], ['.close', '关闭', 'Close']
]
function language(en) {
  english = en
  document.documentElement.lang = en ? 'en' : 'zh-CN'
  document.title = en ? 'Carter He · Portfolio' : 'Carter He 和爽 · 个人主页'
  for (const [node, zh] of translations) {
    if (en) node.textContent = node.dataset.en
    else node.innerHTML = zh
  }
  for (const [selector, zh, eng] of labels) $(selector).ariaLabel = en ? eng : zh
  $('#cv').href = en ? 'Carter-He-CV-en.pdf' : 'Carter-He-CV-zh.pdf'
  switchScene(0)
  updateNav()
}
$('#language').onclick = () => {
  language(!english)
  try {localStorage.setItem('carterLang', english ? 'en' : 'zh')} catch {}
}
function toggleMenu(open) {
  menu.setAttribute('aria-expanded', String(open))
  $('nav').classList.toggle('open', open)
}
menu.onclick = () => toggleMenu(!$('nav').classList.contains('open'))
document.addEventListener('click', event => {
  if (!menu.contains(event.target)) toggleMenu(false)
})
document.addEventListener('keydown', event => {
  if (event.key === 'Escape') toggleMenu(false)
})
function updateNav() {
  let active = sections.findLastIndex(node => node.getBoundingClientRect().top <= 120)
  if (window.scrollY + innerHeight >= document.documentElement.scrollHeight - 2) {
    const target = links.findIndex(link => link.hash === location.hash)
    active = target >= 0 && sections[target].getBoundingClientRect().top >= $('header').offsetHeight - 2
      ? target : links.length - 1
  }
  links.forEach((link, i) => {
    if (i === active) link.setAttribute('aria-current', 'location')
    else link.removeAttribute('aria-current')
  })
}
window.addEventListener('scroll', updateNav, {passive:true})
window.addEventListener('resize', updateNav)
window.addEventListener('hashchange', updateNav)
try {if (localStorage.getItem('carterLang') === 'en') language(true)} catch {}
updateNav()

all('[data-contact]').forEach(button => button.onclick = () => dialog.showModal())
$('.close').onclick = () => dialog.close()
dialog.onclick = event => {
  const box = dialog.getBoundingClientRect()
  if (event.clientX < box.left || event.clientX > box.right ||
      event.clientY < box.top || event.clientY > box.bottom) dialog.close()
}
let reset
$('#copy').onclick = async () => {
  const address = $('.email a')
  try {
    await navigator.clipboard.writeText(address.textContent)
    $('#copy').textContent = english ? 'Copied' : '已复制'
  } catch {
    const range = document.createRange()
    range.selectNodeContents(address)
    window.getSelection().removeAllRanges()
    window.getSelection().addRange(range)
    $('#copy').textContent = english ? 'Copy selection' : '请手动复制'
  }
  clearTimeout(reset)
  reset = setTimeout(() => $('#copy').textContent = english ? 'Copy' : '复制邮箱', 2200)
}
const sky = $('.sky')
for (let i = 0; i < 62; i++) {
  const dot = document.createElement('i')
  const size = 1 + Math.random() * 1.6
  dot.style.cssText = 'top:' + Math.random()*74 + '%;left:' + Math.random()*100 +
    '%;width:' + size + 'px;height:' + size + 'px;animation-delay:-' + Math.random()*10 + 's'
  sky.appendChild(dot)
}
