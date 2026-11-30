# Triple i website

Redesign of [tripleibd.com](https://www.tripleibd.com): software products for Bangladeshi businesses (POS, HRM, Accounts, ERP, CRM, Inventory, School, Hospital, Projects, LLM) and custom engineering for companies worldwide.

## Prototype

An interactive, high-fidelity prototype of every page lives in [`prototype/`](prototype/).

- **Live:** https://triplei.mdrahim.com/ (opens the prototype; add `#products`, `#services`, `#product-pos-tiles` etc. to jump to a page)
- **Offline:** download [`prototype/dist/triple-i-website.html`](prototype/dist/triple-i-website.html) and open it in Chrome, or serve the folder:
  ```
  python -m http.server 5180 --directory prototype
  ```
  then open http://localhost:5180
- **How it is built, and what still needs confirming:** see [`prototype/README.md`](prototype/README.md).

The production website (front end plus admin panel) will be built separately in this repository.
