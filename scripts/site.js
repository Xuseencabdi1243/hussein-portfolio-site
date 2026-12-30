(() => {
  'use strict';
  const menu = document.querySelector('.mobile-menu');
  if (menu) {
    document.addEventListener('click', e => {
      if (!menu.contains(e.target) || e.target.closest('a')) menu.open = false;
    });
    document.addEventListener('keydown', e => {
      if (e.key === 'Escape' && menu.open) {
        menu.open = false;
        menu.querySelector('summary').focus();
      }
    });
    matchMedia('(min-width: 1280px)').addEventListener('change', e => { if (e.matches) menu.open = false; });
  }
  let filter = 'all';
  const search = document.getElementById('project-search');
  function updateProjects() {
      const query = search?.value.trim().toLowerCase() || '';
      let count = 0;
      document.querySelectorAll('[data-project-category]').forEach(card => {
        const visible = (filter === 'all' || card.dataset.projectCategory === filter) && card.textContent.toLowerCase().includes(query);
        card.hidden = !visible;
        if (visible) count++;
      });
      const status = document.getElementById('filter-status');
      if (status) status.textContent = count + (count === 1 ? ' project shown' : ' projects shown');
      const empty = document.getElementById('empty-projects');
      if (empty) empty.hidden = count !== 0;
  }
  document.querySelectorAll('[data-filter]').forEach(button => {
    button.addEventListener('click', () => {
      filter = button.dataset.filter;
      document.querySelectorAll('[data-filter]').forEach(b => b.setAttribute('aria-pressed', String(b === button)));
      updateProjects();
    });
  });
  search?.addEventListener('input', updateProjects);
  const components = {
    campus:['System overview','Campus network','The campus network connects the environment’s computing and infrastructure components.','Shared connectivity'],
    servers:['Infrastructure component','Servers','Servers provide shared computing services and resources for the campus environment.','Shared services'],
    workstations:['Infrastructure component','Workstations','Workstations and wireless devices support day-to-day access to digital resources.','User computing'],
    cameras:['Infrastructure component','IP cameras','IP cameras provide video feeds to a recording system within the infrastructure overview.','Video capture and recording']
  };
  document.querySelectorAll('[data-component]').forEach(button => button.addEventListener('click', () => {
    const data = components[button.dataset.component];
    if (!data) return;
    ['component-tag','component-title','component-description','component-role'].forEach((id,i) => {
      document.getElementById(id).textContent = (i === 3 ? 'Role · ' : '') + data[i];
    });
    document.querySelectorAll('[data-component]').forEach(b => b.setAttribute('aria-pressed', String(b === button)));
  }));
  const groups = ['.cv-tab','.pass-btn','.timeline-clip'];
  groups.forEach(selector => {
    const buttons = [...document.querySelectorAll(selector)];
    if (!buttons.length) return;
    const initial = buttons.find(b => b.className.includes('bg-primary-container ') && !b.className.includes('bg-primary-container/')) || buttons[0];
    buttons.forEach(b => {
      b.setAttribute('aria-pressed', String(b === initial));
      b.addEventListener('click', () => buttons.forEach(x => x.setAttribute('aria-pressed', String(x === b))));
    });
  });
  [['btn-grid-view','btn-surface-view'],['btn-grade-final','btn-grade-log']].forEach(ids => {
    const buttons = ids.map(id => document.getElementById(id));
    if (buttons.some(b => !b)) return;
    buttons.forEach((b,i) => {
      b.setAttribute('aria-pressed',String(i === 0));
      b.addEventListener('click', () => buttons.forEach(x => x.setAttribute('aria-pressed',String(x === b))));
    });
  });
  const media = document.getElementById('media-dialog');
  let gallery = [], position = 0;
  function showMedia() {
    const item = gallery[position];
    if (!media || !item) return;
    document.getElementById('media-image').src = item.src;
    document.getElementById('media-image').alt = item.alt;
    document.getElementById('media-title').textContent = item.alt;
    document.getElementById('media-count').textContent = (position + 1) + ' / ' + gallery.length;
    document.getElementById('media-prev').disabled = gallery.length < 2;
    document.getElementById('media-next').disabled = gallery.length < 2;
  }
  document.querySelectorAll('[data-gallery-index]').forEach(button => button.addEventListener('click', () => {
    gallery = [...document.querySelectorAll('[data-gallery-index]')].map(b => ({src:b.dataset.gallerySrc,alt:b.dataset.galleryAlt}));
    position = Number(button.dataset.galleryIndex);
    showMedia();
    media.showModal();
  }));
  document.getElementById('media-prev')?.addEventListener('click', () => {position = (position + gallery.length - 1) % gallery.length;showMedia();});
  document.getElementById('media-next')?.addEventListener('click', () => {position = (position + 1) % gallery.length;showMedia();});
  const quick = document.getElementById('quick-dialog');
  const quickLinks = {'Acoustic Hardware 3D Concept':'case-acoustic.html','Kinetic Identity & Reel System':'case-motion.html','Enterprise Campus Network Blueprint':'case-network.html'};
  document.querySelectorAll('.preview-trigger').forEach(button => button.addEventListener('click', () => {
    const title = button.dataset.previewTitle;
    document.getElementById('quick-title').textContent = title;
    document.getElementById('quick-category').textContent = button.dataset.previewCat;
    document.getElementById('quick-description').textContent = button.dataset.previewDesc;
    document.getElementById('quick-image').src = button.dataset.previewImg;
    document.getElementById('quick-image').alt = title;
    document.getElementById('quick-link').href = quickLinks[title] || 'projects.html';
    quick.showModal();
  }));
  document.querySelectorAll('dialog').forEach(dialog => {
    dialog.querySelector('[data-close-dialog]')?.addEventListener('click', () => dialog.close());
    dialog.addEventListener('click', e => {if (e.target === dialog) dialog.close();});
  });
  document.querySelectorAll('#contact-form').forEach(form => {
    const name = form.querySelector('#contact-name');
    const email = form.querySelector('#contact-email');
    const message = form.querySelector('#contact-message');
    const draftBody = () => {
      const fields = new FormData(form);
      return 'Name: ' + name.value.trim() + '\nEmail: ' + email.value.trim() +
        '\nService: ' + (fields.get('service') || 'Not specified') +
        '\nTimeline: ' + (fields.get('timeline') || 'Not specified') +
        '\n\nProject details:\n' + message.value.trim();
    };
    form.addEventListener('input', e => {
      if (e.target.setCustomValidity) e.target.setCustomValidity('');
      form.querySelector('#contact-status').hidden = true;
      form.querySelector('[data-copy-status]').textContent = '';
    });
    form.addEventListener('submit', e => {
      e.preventDefault();
      for (const field of [name,email,message]) {
        if (!field.value.trim()) field.setCustomValidity('Please complete this field.');
      }
      if (!form.reportValidity()) return;
      const subject = 'Portfolio inquiry from ' + name.value.trim().replace(/[\r\n]/g,' ');
      const body = draftBody();
      const draft = form.querySelector('#contact-draft');
      draft.href = 'mailto:xuseencabdixakiin1243@gmail.com?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body);
      form.querySelector('#contact-status').hidden = false;
      draft.focus();
    });
    form.querySelector('[data-copy-message]')?.addEventListener('click', async () => {
      if (!form.reportValidity()) return;
      const status = form.querySelector('[data-copy-status]');
      try {
        await navigator.clipboard.writeText(draftBody());
        status.textContent = 'Message copied.';
      } catch {
        status.textContent = 'Copy is unavailable in this browser. Prepare an email draft or select the message text.';
      }
    });
  });
  document.querySelectorAll('[data-print-profile]').forEach(button => button.addEventListener('click', () => window.print()));
})();
