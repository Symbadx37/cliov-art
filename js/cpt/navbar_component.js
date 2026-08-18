class Header extends HTMLElement {
  constructor() {
    super();
  }
  connectedCallback() {
    this.innerHTML = `
    <header>
        <nav class="navbar">
            <a href="https://cliov.jsym.dev">Home</a>
            <div class="dropdown">
                <button class="dropdown-button">Media</button>
                <div class="dropdown-content">
                    <a href="">Art</a>
                    <a href="">Webtoon</a>
                    <a href="">Graphic Novel</a>
                </div>
            </div>
            <a href="https://cliov.jsym.dev/pgs/about.html">About</a>
            <a href="https://cliov.jsym.dev/pgs/contact.html">Contact</a>
            <a href="">Donate</a>
        </nav>
    </header>
    `;
  }
}
customElements.define('navbar-component', Header);