const menuButton = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav');

menuButton.addEventListener('click', () => {
  const isOpen = nav.classList.toggle('open');
  menuButton.setAttribute('aria-expanded', String(isOpen));
  menuButton.setAttribute('aria-label', isOpen ? 'Close navigation' : 'Open navigation');
});

nav.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    nav.classList.remove('open');
    menuButton.setAttribute('aria-expanded', 'false');
    menuButton.setAttribute('aria-label', 'Open navigation');
  });
});

document.getElementById('year').textContent = new Date().getFullYear();

// Reveal sections gently as visitors scroll.
const revealItems = document.querySelectorAll('.reveal');
if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver((entries, obs) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        obs.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  revealItems.forEach(item => observer.observe(item));
} else {
  revealItems.forEach(item => item.classList.add('visible'));
}

// The form prepares a WhatsApp message; the visitor reviews and sends it.
document.getElementById('inquiry-form').addEventListener('submit', event => {
  event.preventDefault();
  const form = event.currentTarget;
  if (!form.reportValidity()) return;

  const data = new FormData(form);
  const fields = [
    'Hello Decorstems Events Africa! I would like to make an event enquiry.',
    '',
    `Name: ${data.get('name')}`,
    `Phone: ${data.get('phone')}`,
    `Event: ${data.get('event')}`,
    `Event date: ${data.get('date') || 'Not decided yet'}`,
    `Details: ${data.get('message') || 'I would like to discuss my event.'}`
  ];
  const whatsappUrl = `https://wa.me/256758877829?text=${encodeURIComponent(fields.join('\n'))}`;
  window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
});

// Continuous gallery ticker with scroll-responsive speed
const galleryTrack = document.querySelector('.gallery-track');

if (
    galleryTrack &&
    !window.matchMedia('(prefers-reduced-motion: reduce)').matches
) {
    const originalItems = Array.from(galleryTrack.children);

    // Duplicate the images to create a seamless loop
    originalItems.forEach(item => {
        const clone = item.cloneNode(true);

        clone.classList.remove('reveal', 'visible');
        clone.setAttribute('aria-hidden', 'true');

        galleryTrack.appendChild(clone);
    });

    let position = 0;
    let loopWidth = 0;

    let previousTime = 0;
    let previousScrollY = window.scrollY;

    let currentSpeed = 35;
    let targetSpeed = 35;

    function measureGallery() {
        loopWidth = galleryTrack.scrollWidth / 2;
    }

    function animateGallery(time) {
        if (!previousTime) previousTime = time;

        const deltaTime = Math.min((time - previousTime) / 1000, 0.05);
        previousTime = time;

        // Measure how quickly the visitor is scrolling
        const currentScrollY = window.scrollY;
        const scrollDistance = Math.abs(currentScrollY - previousScrollY);

        const scrollSpeed = deltaTime > 0
            ? scrollDistance / deltaTime
            : 0;

        previousScrollY = currentScrollY;

        // Normal movement continues even when the visitor stops scrolling.
        // Scrolling increases the ticker speed.
        targetSpeed = 35 + Math.min(scrollSpeed * 0.15, 180);

        // Smoothly accelerate and slow down
        currentSpeed += (targetSpeed - currentSpeed) * 0.08;

        // Move the gallery continuously from right to left
        position += currentSpeed * deltaTime;

        if (loopWidth > 0) {
            position %= loopWidth;
            galleryTrack.style.transform =
                `translate3d(${-position}px, 0, 0)`;
        }

        requestAnimationFrame(animateGallery);
    }

    measureGallery();

    window.addEventListener('resize', measureGallery);

    requestAnimationFrame(animateGallery);
}

// Send client feedback to Decorstems through WhatsApp.
const feedbackForm = document.getElementById('feedback-form');

if (feedbackForm) {
  feedbackForm.addEventListener('submit', event => {
    event.preventDefault();

    if (!feedbackForm.reportValidity()) {
      return;
    }

    const feedback = new FormData(feedbackForm);
    const rating = Number(feedback.get('rating'));
    const stars = '★'.repeat(rating);

    const message = [
      'Hello Decorstems Events Africa! I would like to share feedback about my event.',
      '',
      `Name: ${feedback.get('name')}`,
      `Event: ${feedback.get('event')}`,
      `Rating: ${stars} (${rating}/5)`,
      `Comment: ${feedback.get('comment')}`,
      `Permission to share my comment and first name publicly: ${
        feedback.get('permission') ? 'Yes' : 'No'
      }`
    ].join('\n');

    const whatsappUrl =
      `https://wa.me/256758877829?text=${encodeURIComponent(message)}`;

    window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
  });
}