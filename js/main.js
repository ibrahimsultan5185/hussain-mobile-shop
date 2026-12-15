const nav = document.querySelector('nav'), dd = document.querySelector('.dd');
document.querySelector('.burger').onclick = () => nav.classList.toggle('open');
dd.querySelector('.car').onclick = e => { if (innerWidth <= 768) { e.preventDefault(); dd.classList.toggle('open') } };
document.querySelectorAll('.chips').forEach(g => g.onclick = e => {
    const b = e.target.closest('.chip'); if (!b) return;
    g.querySelectorAll('.chip').forEach(c => c.classList.remove('on')); b.classList.add('on');
    document.querySelectorAll('[data-b]').forEach(p => p.style.display = (b.dataset.f === 'all' || p.dataset.b === b.dataset.f) ? '' : 'none')
});
const f = document.getElementById('cf'); if (f) f.onsubmit = e => {
    e.preventDefault(); const d = new FormData(f);
    open('https://wa.me/923000000000?text=' + encodeURIComponent(`Hi Hussain Mobile Shop, I'm ${d.get('n')} (${d.get('p')}). ${d.get('s')}: ${d.get('m')}`), '_blank')
};
