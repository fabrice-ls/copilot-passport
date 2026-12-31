<div align="center">

# 🛂 Copilot Passport

[![Joke Action](https://github.com/fabrice-ls/copilot-passport/actions/workflows/joke-action.yml/badge.svg)](https://github.com/fabrice-ls/copilot-passport/actions/workflows/joke-action.yml)
[![Latest release](https://img.shields.io/github/v/release/fabrice-ls/copilot-passport)](https://github.com/fabrice-ls/copilot-passport/releases/latest)

<img src=".github/images/copilot-passport.png" alt="A cheerful robot traveler holding up an approved passport at passport control" width="600" />

**Papers, please! 🧳**
A tiny GitHub Action that checks whether Copilot has its travel documents,
then sends it off with a dad joke. ✈️😂

</div>

---

## 🤔 What does it do?

Every repository is a new country, and Copilot needs a passport to get in.
In this case, the passport is a file called **`.github/copilot-instructions.md`**.

When the action runs, it:

1. 🔍 **Checks the passport:** is `.github/copilot-instructions.md` a file in your repo?
   - Yes → "✅ Copilot has its passport!"
   - No → "🧳 Copilot needs a passport—add repository instructions."
2. 😂 **Tells a dad joke** fetched from [icanhazdadjoke.com](https://icanhazdadjoke.com),
   because every trip needs a little turbulence.

## 🚀 Quick start

Add this to any workflow. Check out your code **first**, so the action can see
your files:

```yaml
steps:
  - uses: actions/checkout@v4

  - name: Show me your passport
    id: passport
    uses: fabrice-ls/copilot-passport@v1.0.1

  - name: Print the results
    shell: bash
    env:
      HAS_PASSPORT: ${{ steps.passport.outputs.has-passport }}
      JOKE: ${{ steps.passport.outputs.joke }}
    run: |
      echo "Passport found? $HAS_PASSPORT"
      echo "Joke of the day: $JOKE"
```

> 💡 Pass the joke through `env:` like above instead of writing
> `${{ steps.passport.outputs.joke }}` straight into `run:`. Jokes can contain
> quotes and other characters that would confuse your shell.

## 📤 Outputs

| Output | What you get |
|---|---|
| `has-passport` | `true` if `.github/copilot-instructions.md` is a file, otherwise `false` |
| `joke` | A fresh dad joke 🥁 |

## 🎬 See it in action

The [copilot-passport-demo](https://github.com/fabrice-ls/copilot-passport-demo)
repository runs this action twice: once **with** a passport and once **without**.
Open its **Actions** tab to watch it in action.

## 🔄 Moving from the old name

This action used to live at `fabrice-ls/skills-write-javascript-actions`.
GitHub does **not** redirect actions after a rename, so update your workflows:

```diff
- uses: fabrice-ls/skills-write-javascript-actions@v1.0.0
+ uses: fabrice-ls/copilot-passport@v1.0.1
```

## 🛠️ For developers

The source is in `src/`, and the bundled action is in `dist/index.js`.
After changing the source, rebuild the bundle with:

```bash
npm install
npm run build
```

---

<div align="center">

Built while completing the GitHub Skills
[Write JavaScript Actions](https://github.com/skills/write-javascript-actions) exercise. 🎓

*Why did the robot get through customs so fast? It had nothing to declare except good vibes.* 🤖

</div>
