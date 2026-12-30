(function () {
      const btnFinal = document.getElementById('btn-grade-final');
      const btnLog = document.getElementById('btn-grade-log');
      const img = document.getElementById('grade-preview-img');
      const desc = document.getElementById('grade-desc');

      btnFinal.addEventListener('click', () => {
        img.style.filter = 'none';
        desc.textContent = 'A color preview of the illustrative scene, with blue and cyan accents.';
        btnFinal.className = 'rounded-full bg-primary-container text-on-primary-container px-3.5 py-1.5 font-label text-label-sm';
        btnLog.className = 'rounded-full bg-surface-container border border-outline-variant/50 text-on-surface-variant px-3.5 py-1.5 font-label text-label-sm hover:text-pure-white';
      });
      btnLog.addEventListener('click', () => {
        img.style.filter = 'saturate(0.35) contrast(0.75) brightness(1.08)';
        desc.textContent = 'A muted preview of the same illustration, using reduced saturation and contrast.';
        btnLog.className = 'rounded-full bg-primary-container text-on-primary-container px-3.5 py-1.5 font-label text-label-sm';
        btnFinal.className = 'rounded-full bg-surface-container border border-outline-variant/50 text-on-surface-variant px-3.5 py-1.5 font-label text-label-sm hover:text-pure-white';
      });

      const clips = document.querySelectorAll('.timeline-clip');
      const beatLabel = document.getElementById('timeline-beat');
      clips.forEach(c => {
        c.addEventListener('click', () => {
          beatLabel.textContent = c.dataset.beat;
          clips.forEach(x => {
            x.className = 'timeline-clip rounded-sm bg-primary-container/30 border border-primary/50 px-3 py-2 text-left font-label text-label-sm text-pure-white hover:bg-primary-container/50';
          });
          c.className = 'timeline-clip rounded-sm bg-primary-container border border-secondary px-3 py-2 text-left font-label text-label-sm text-on-primary-container';
        });
      });

      const toggleKinetic = document.getElementById('toggle-kinetic');
      const word = document.getElementById('kinetic-word');
      let playing = true;
      toggleKinetic.addEventListener('click', () => {
        playing = !playing;
        word.style.animationPlayState = playing ? 'running' : 'paused';
        toggleKinetic.textContent = playing ? 'Pause Kinetic Loop' : 'Resume Kinetic Loop';
      });
    })();
