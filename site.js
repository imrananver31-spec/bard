const find = selector => document.querySelector(selector)
const menu = find('header button')
menu.onclick = () => menu.setAttribute('aria-expanded',find('nav').classList.toggle('open'))
find('nav').onclick = () => {if(find('nav').classList.contains('open')) menu.click()}
const photo = find('article img')
const frames = [photo.src, ...['6105','6075'].map(id=>new URL(id+'.webp',photo.src))]
let current = 0
document.querySelectorAll('.slider button').forEach((button,index)=>{
  button.onclick = ()=>{
    current = (current + (index ? 1 : 2)) % frames.length
    photo.src = frames[current]
    find('output').value = '0'+(current+1)
    find('progress').value = current+1
    if(!matchMedia('(prefers-reduced-motion: reduce)').matches)
      photo.animate([{opacity:.3},{opacity:1}],400)
  }
})
const video = find('video')
find('#play').onclick = ()=>{
  video.scrollIntoView({block:'center'})
  video.play().catch(()=>video.focus())
}
const reveal = new IntersectionObserver(entries=>{
  for(const entry of entries) if(entry.isIntersecting){
    reveal.unobserve(entry.target)
    if(!matchMedia('(prefers-reduced-motion: reduce)').matches)
      entry.target.animate([{opacity:.2,transform:'translateY(30px)'},{opacity:1,transform:'none'}],{duration:600,easing:'ease-out'})
  }
})
document.querySelectorAll('section').forEach(section=>reveal.observe(section))
