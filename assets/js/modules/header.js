export default class Header {
  constructor() {
    this.header = document.querySelector('header');
    this.menuToggles = document.querySelectorAll('[data-toggle="menu"]');
    this.menu = document.querySelector('[data-menu]');

    if (this.menu && this.menuToggles.length) {
      this.menuToggles.forEach((toggle) => {
        toggle.addEventListener('click', () => this.toggleMenu());
      });

      document.addEventListener('keydown', (event) => {
        if (event.key === 'Escape' && this.isOpen()) {
          this.toggleMenu(false);
          this.menuToggles[0].focus();
        }
      });
    }

    window.addEventListener('scroll', this.handleScroll.bind(this));
  }

  isOpen() {
    return this.menu.classList.contains('is-open');
  }

  // The hamburger is also the close button (it turns into an X), so there is
  // no separate close control inside the panel.
  toggleMenu(open = !this.isOpen()) {
    this.menu.classList.toggle('is-open', open);
    this.header?.classList.toggle('is-menu-open', open);
    document.documentElement.classList.toggle('is-menu-open', open);

    this.menuToggles.forEach((toggle) => {
      toggle.classList.toggle('is-open', open);
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
  }

  handleScroll() {
    if (!this.header) return;
    if (window.scrollY > 50) {
      this.header.classList.add('is-scrolled');
    } else {
      this.header.classList.remove('is-scrolled');
    }
  }
}
