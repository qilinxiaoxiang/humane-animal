# Humane Animal Volunteer Guide

Mobile-first volunteer website for Humane Animal Rescue wildlife rehab workflows.

## Local development

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
```

## Vercel deployment

This repo is configured as a Vite static site through [`vercel.json`](/Users/xiangzheng/code/humane-animal/vercel.json).

Expected production workflow:

1. Push this repository to GitHub.
2. In Vercel, create a new project and import `qilinxiaoxiang/humane-animal`.
3. Vercel should detect `Vite` automatically, but if it asks:
   - Build command: `npm run build`
   - Output directory: `dist`
4. Keep the production branch set to `main`.
5. After the first successful import, every push to `main` should auto-deploy.

If Vercel is not yet linked to the repo, the missing step is done in the Vercel dashboard rather than this codebase.
