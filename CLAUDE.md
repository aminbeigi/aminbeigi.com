# CLAUDE.md

- When opening a pull request, fill in `.github/pull_request_template.md` and use it as the description. Keep it concise.
- Follow the "Branch Naming" and "Workflow" sections in `README.md`. Branch off `dev` and open pull requests into `dev`, not `main`, unless asked to release or make an urgent fix.
- Always write `if` statements across multiple lines with braces, even for a single statement. Don't write one-line `if` statements such as `if (!entry) return;`.
