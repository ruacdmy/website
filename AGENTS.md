## Development

When starting the dev server, use background mode:

```
astro dev --background
```

Manage the background server with `astro dev stop`, `astro dev status`, and `astro dev logs`.

Check `astro dev status` before starting a server. If you start one, record its PID.
After verification, even if a check fails, confirm the PID still matches, run
`astro dev stop`, and verify shutdown with `astro dev status` before ending the task.
Do not stop a server you did not start or leave yours running unless the user explicitly requests it.

## Documentation

Full documentation: https://docs.astro.build

Consult these guides before working on related tasks:

- [Adding pages, dynamic routes, or middleware](https://docs.astro.build/en/guides/routing/)
- [Working with Astro components](https://docs.astro.build/en/basics/astro-components/)
- [Using React, Vue, Svelte, or other framework components](https://docs.astro.build/en/guides/framework-components/)
- [Adding or managing content](https://docs.astro.build/en/guides/content-collections/)
- [Adding styles or using Tailwind](https://docs.astro.build/en/guides/styling/)
- [Supporting multiple languages](https://docs.astro.build/en/guides/internationalization/)

## Writing project documentation

- Write the README and files under `docs/` in Japanese for developers working in a terminal.
- Keep agent-specific execution instructions in AGENTS.md. Do not turn them into developer requirements unless the user explicitly requests it.
- Document `bun run dev` for interactive development. Explain how to open the displayed URL and stop the server with Ctrl+C before reusing the terminal.
- Verify commands against `package.json` and examples against the current project. Label examples clearly and distinguish them from project rules.
- When a workflow changes, update all affected guides and check their links and formatting.
