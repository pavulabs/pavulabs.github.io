# Pavu Labs website

Official website for Pavu Labs: [pavu.org](https://pavu.org/). This repository is a static site deployed by GitHub Pages from `main` through [`.github/workflows/pages.yml`](.github/workflows/pages.yml).

Pavu is a local-first application security project for individuals. Its macOS app is in public beta and provides network activity and in-app findings. An observe-only Linux collector prototype exists, while Linux, Windows, and Android products are not yet available to users. Public access to the product source is being prepared.

Product implementation and current platform status live in the [Pavu repository](https://github.com/pavulabs/pavu).

## Domain and deployment

- The GitHub Pages custom domain is `pavu.org`; the repository's homepage is `https://pavu.org/`.
- DNS for `pavu.org` is on Cloudflare in DNS-only mode: the apex uses GitHub Pages' four `A` records and four `AAAA` records, and `www.pavu.org` is a `CNAME` to `pavulabs.github.io`. GitHub Pages redirects the `www` host to the apex domain when its certificate is ready.
- The website and downloads use `pavu.org`. The former `pavu.cn` and `www.pavu.cn` web redirects are disabled.
- `pavu.org` is signed with DNSSEC: Cloudflare signs the zone and the matching DS record (key tag 2371, algorithm 13, digest type 2) is set at the registrar, Namecheap. Before moving the domain off Cloudflare's nameservers, turning DNSSEC off, or deleting and re-adding the zone, remove the DS record at Namecheap first and wait for it to expire from caches (about an hour); otherwise validating resolvers fail every lookup for the domain.
- Mail for `pavu.org` is iCloud+ (MX, SPF `include:icloud.com`, DKIM `sig1._domainkey`, DMARC `p=quarantine`). MTA-STS runs in `testing` mode: the policy is served at `https://mta-sts.pavu.org/.well-known/mta-sts.txt` by the Cloudflare Worker `pavu-mta-sts` and lists the iCloud MX hosts, and `_mta-sts` carries its id. TLS-RPT (`_smtp._tls`) sends reports to `wcai@pavu.org`. When the policy changes (for example to `mode: enforce`), update the Worker and change the `_mta-sts` id; when changing mail providers, update the policy's MX list before switching MX.
- GitHub Actions validates the static site, uploads it, and deploys it to the `github-pages` environment on pushes to `main`. Pull requests run the same validation without deploying.
- Run `node --check app.js && node scripts/validate-site.mjs && node --test scripts/test-app.mjs .github/tests/*.test.mjs` locally before opening a pull request. No package installation or build step is needed.
- Check the [Pages settings](https://github.com/pavulabs/pavulabs.github.io/settings/pages) for certificate status. Enable **Enforce HTTPS** once GitHub finishes issuing the custom-domain certificate; GitHub does not allow this setting while issuance is pending.

The site is published with a custom GitHub Actions workflow. GitHub Pages stores the custom domain in repository settings; a `CNAME` file is not used by this deployment mode.

Pages names uploads by run attempt and checks the uploaded ID against the artifact list before deploying. If the list is still empty after 55 seconds, the job stops. Re-run the deployment after checking GitHub status. The next attempt uses its own artifact name and leaves earlier uploads untouched.

## Beta preview

Larger visual changes are published first at `https://pavu.org/beta/` for review. The `beta/` directory holds its own `index.html`, `styles.css`, and `app.js` and reuses the root `assets/` through relative `../` paths. The preview is marked `noindex`, keeps the root canonical URL, and is not listed in the sitemap. After the preview is approved, copy its page, styles, and script to the root (restoring root-relative asset and download paths and removing the `noindex` tag) in a separate pull request. Check other pages that share the root stylesheet when promoting a redesign.

The current visual baseline uses a white canvas, centered hero, black pill actions and soft-color product/privacy panels, following the OpenAI-inspired beta redesign. Keep the security-finding illustration clearly labeled and preserve bilingual content, keyboard navigation and the existing download/resource links when extending it.

## Search discovery

`llms.txt` is the public discovery index for language-model tools. It links to `index.html.md`, a plain-Markdown English/Chinese App guide, current downloads/checksum, and public license/product pages. The homepage advertises both files with `rel="describedby"` and `rel="alternate"`; the license page also points to the discovery index. Both text files ship through the existing Pages deployment. They provide readable context for tools that consult them, without guaranteeing indexing, model training, or inclusion in model answers.

When changing the download or product capabilities, update both languages in `index.html.md` and the summary in `llms.txt`. Keep dated, version-specific acceptance limitations separate from the implemented feature set. Do not substitute signing/installation success for verified collection, expose internal device/activity data, or link private product documentation as publicly available. Site validation checks these files, their same-site link targets, and alignment with the homepage's installer URL.

`robots.txt` allows crawling and points to `https://pavu.org/sitemap.xml`. The sitemap lists the site's only canonical page, `https://pavu.org/`. The language toggle and section anchors share this URL; they are not separate sitemap entries. Add future entries only when their canonical pages exist. Do not invent `lastmod` dates for unchanged content.

After an approved merge and deployment, verify that both files return HTTP 200, then submit `https://pavu.org/sitemap.xml` in the verified Google Search Console property and inspect the homepage URL. A submitted sitemap helps discovery but does not confirm indexing.

## ReviewBot

The Ark-based ReviewBot is shared in design with the [Pavu product repository](https://github.com/pavulabs/pavu/blob/main/docs/REVIEWBOT.en.md). After Site CI completes, ReviewBot checks that the same commit still belongs to one open, non-draft pull request in this repository. It reads the diff from a trusted default-branch checkout without running PR code or consuming CI artifacts. A second check before publication discards stale results. It supports `@reviewbot review`, `@reviewbot recheck`, and `@reviewbot explain` from collaborators with write access. It produces advisory comments, never approvals or merges. Fork pull requests are skipped. Unlike the private product repository, it runs on GitHub-hosted runners: hosted minutes are free for this public repository, and no self-hosted runner is exposed to its pull requests. Temporary review input is deleted at the end of each job.

To enable it, add an **Agent Plan** API key as the repository Actions secret `ARK_API_KEY` in [Actions secrets](https://github.com/pavulabs/pavulabs.github.io/settings/secrets/actions). Optionally set repository variable `ARK_REVIEW_MODEL`; the default is `kimi-k3`. A normal pay-as-you-go Ark key is not interchangeable with the Agent Plan key. Without the secret, the automatic workflow exits with a notice and sends no code to Ark.

When enabled, the workflows send the trusted review prompts, `AGENTS.md`, PR commit IDs and diff to the Volcengine Ark Agent Plan Responses API. Explicit commands also send the command text and comment context, and `recheck` may send prior ReviewBot output. The workflows do not receive site visitor data. Review output is stored in GitHub PR reviews or comments; Ark retention follows the account's data controls and terms. Remove `ARK_API_KEY` or disable the workflows to stop future requests.

## Third-party brand assets

`assets/google-groups.png` is the Google Groups product icon from [Google’s official asset host](https://www.gstatic.com/images/branding/product/2x/groups_512dp.png). It identifies the community link; Google Groups and its icon are Google trademarks.
