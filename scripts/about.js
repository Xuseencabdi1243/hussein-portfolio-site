(function () {
      const tabs = document.querySelectorAll('.cv-tab');
      const cards = document.querySelectorAll('.cv-card');
      tabs.forEach(tab => {
        tab.addEventListener('click', () => {
          const target = tab.dataset.cvTab;
          tabs.forEach(t => {
            t.classList.remove('bg-primary-container', 'text-on-primary-container');
            t.classList.add('bg-surface-container', 'border', 'border-outline-variant/50', 'text-on-surface-variant');
          });
          tab.classList.remove('bg-surface-container', 'border', 'border-outline-variant/50', 'text-on-surface-variant');
          tab.classList.add('bg-primary-container', 'text-on-primary-container');
          cards.forEach(c => {
            if (target === 'all' || c.dataset.cvCat === target) {
              c.removeAttribute('hidden');
            } else {
              c.setAttribute('hidden', '');
            }
          });
        });
      });
    })();
