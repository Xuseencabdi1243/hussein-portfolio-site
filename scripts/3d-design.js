(() => {
  const buttons = [...document.querySelectorAll('.pass-btn')];
  const image = document.getElementById('material-img');
  const title = document.getElementById('pass-title');
  const description = document.getElementById('pass-desc');
  const views = {
    beauty:['none','Material color view','An illustrative comparison of metal, glass and composite surfaces.'],
    rim:['contrast(1.35) brightness(.85) saturate(1.4)','Contrast effect','This preview increases contrast and saturation to emphasize the edges.'],
    clay:['grayscale(1) contrast(1.15) brightness(1.05)','Grayscale effect','This preview removes color to emphasize the shapes and tonal values.']
  };
  buttons.forEach(button=>button.addEventListener('click',()=>{
    const [filter,heading,copy] = views[button.dataset.pass];
    image.style.filter=filter;
    title.textContent=heading;
    description.textContent=copy;
    buttons.forEach(b=>{
      b.className='pass-btn rounded-full bg-surface-container border border-outline-variant/50 text-on-surface-variant px-3.5 py-1.5 font-label text-label-sm hover:text-pure-white';
      b.setAttribute('aria-pressed',String(b===button));
    });
    button.className='pass-btn rounded-full bg-primary-container text-on-primary-container px-3.5 py-1.5 font-label text-label-sm';
  }));
})();
