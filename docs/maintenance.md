# Maintenance notes

- Change colours and type in `css/tokens.css`. Everything else uses those variables.
- Copy lives in `index.html`. The contact address is in `js/config.js`.
- Before publishing a change: check contrast, alt text, links, and that any number has its source next to it.
- Deploy: push to `main`; GitHub Pages publishes it. For a real host I'd use a staging branch first and keep the previous build so a rollback is quick.
- Backups: the repository is the backup of the code. Images are in the same repository.
