<p align="center">
  <img src="src/assets/goose.png" height="200px" width="200px"/>
  <br/>
  <h3 align="center">aminbeigi.com</h3>
</p>
<br />

<p align="center">
  <a href="../../issues"><img src="https://img.shields.io/github/issues/aminbeigi/aminbeigi.com.svg?style=flat-square" /></a>
  <a href="../../pulls"><img src="https://img.shields.io/github/issues-pr/aminbeigi/aminbeigi.com.svg?style=flat-square" /></a>
  <img src="https://img.shields.io/github/license/aminbeigi/aminbeigi.com?style=flat-square">
</p>

## Description

This repository hosts the source code for my personal website and blog https://aminbeigi.com.

## Getting Started

These instructions will get you a copy of the project up and running on your local machine for development and testing purposes. See [Deployment](#deployment) for notes on how to deploy the project on a live system.

## ️Requirements

- Node.js (v20.19+)
- npm (v11.6.2+)
- Git - for version control and precommit hooks

## Installation and Setup

1. Clone the repository:

```
git clone https://github.com/aminbeigi/aminbeigi.com
cd aminbeigi.com
```

2. Install dependencies:

```
npm install
```

3. Start the development server:

```
npm run dev
```

Your app should now be running at `http://localhost:5173`.

## Running the Tests

```
npm run test
```

## Lint and Format

Lint with ESLint:

```
npm run lint
npm run lint:fix
```

Format with Prettier:

```
npm run format
npm run format:check
```

`lint:fix` and `format` apply changes locally. `format:check` and `lint` (without `:fix`) only report issues—the same checks run in CI.

## Branch Naming

Branch off `dev` using `<type>/<short-description>`, in lowercase kebab-case:

| Type       | Use for                              | Example                      |
| ---------- | ------------------------------------ | ---------------------------- |
| `feat`     | New features                         | `feat/dark-mode`             |
| `fix`      | Bug fixes                            | `fix/mobile-navbar`          |
| `content`  | Blog posts and site copy             | `content/python-walrus-post` |
| `refactor` | Code changes with no behavior change | `refactor/blog-loader`       |
| `docs`     | README and other documentation       | `docs/setup-steps`           |
| `chore`    | Dependencies, tooling, tests, and CI | `chore/update-packages`      |

## Workflow

1. Branch off `dev` and open a pull request into `dev`. CI runs the checks, but nothing deploys.
2. To release, open a pull request from `dev` into `main` and merge it with a merge commit, not a squash. This deploys the site.

For urgent fixes, branch off `main`, open a pull request into `main`, then merge `main` back into `dev`.

## Deployment

On pushes to `main`, the [CI pipeline](.github/workflows/pipeline.yml) builds the site and deploys it with the [deploy-to-s3](https://github.com/aminbeigi/deploy-to-s3) GitHub Action (`aminbeigi/deploy-to-s3@main`). The action uploads `dist/` to S3 and invalidates the CloudFront distribution.

Configure these repository secrets (Settings → Secrets and variables → Actions):

- `AWS_ACCESS_KEY_ID`
- `AWS_SECRET_ACCESS_KEY`
- `AWS_REGION`
- `AWS_S3_BUCKET_NAME`
- `CLOUDFRONT_DISTRIBUTION_ID`

For local deploys and action development, see the [deploy-to-s3](https://github.com/aminbeigi/deploy-to-s3) repository.

## Built With

- [React](https://reactjs.org/)
- [TypeScript](https://www.typescriptlang.org/)
- [Tailwind CSS](https://tailwindcss.com/)
- [Vite](https://vitejs.dev/)

## Contributions

Contributions are always welcome!  
Just make a [pull request](../../pulls) using this project's [PR template](.github/pull_request_template.md).

## Authors

- Amin Beigi

## License

MIT License.
