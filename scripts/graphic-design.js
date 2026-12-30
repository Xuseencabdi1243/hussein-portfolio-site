(function () {
      const btnGrid = document.getElementById('btn-grid-view');
      const btnSurf = document.getElementById('btn-surface-view');
      const panelGrid = document.getElementById('panel-grid-view');
      const panelSurf = document.getElementById('panel-surface-view');

      btnGrid.addEventListener('click', () => {
        panelGrid.removeAttribute('hidden');
        panelSurf.setAttribute('hidden', '');
        btnGrid.className = 'rounded-full bg-primary-container text-on-primary-container px-4 py-2 font-label text-label-sm';
        btnSurf.className = 'rounded-full bg-surface-container border border-outline-variant/50 text-on-surface-variant px-4 py-2 font-label text-label-sm hover:text-pure-white';
      });
      btnSurf.addEventListener('click', () => {
        panelSurf.removeAttribute('hidden');
        panelGrid.setAttribute('hidden', '');
        btnSurf.className = 'rounded-full bg-primary-container text-on-primary-container px-4 py-2 font-label text-label-sm';
        btnGrid.className = 'rounded-full bg-surface-container border border-outline-variant/50 text-on-surface-variant px-4 py-2 font-label text-label-sm hover:text-pure-white';
      });

      const slider = document.getElementById('ba-slider');
      const before = document.getElementById('ba-before');
      const label = document.getElementById('ba-label');
      slider.addEventListener('input', (e) => {
        const val = e.target.value;
        before.style.clipPath = `inset(0 ${100 - val}% 0 0)`;
        label.textContent = `${val}% Split`;
      });
    })();
