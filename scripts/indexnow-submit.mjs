#!/usr/bin/env node
/**
 * IndexNow submitter — pings participating search engines that URLs changed.
 *
 * WHAT THIS IS FOR
 * IndexNow is a push protocol: instead of waiting for a crawler to rediscover a
 * changed page, you tell the engines it changed. indexnow.org's FAQ lists Bing,
 * Yandex, Naver, Seznam.cz, Yep and Amazon as participants, and says one
 * submission is shared across all of them. Bing's own webmaster blog ties
 * freshness signals to how quickly updates show in search *and* in AI-generated
 * answers, which is why this matters beyond Bing's (small) direct share: Bing
 * is one of the providers that grounds ChatGPT's search answers.
 *
 * GOOGLE DOES NOT SUPPORT INDEXNOW. It is absent from the participant list.
 * For Google, the levers remain the XML sitemap and Search Console. Nothing
 * here substitutes for either.
 *
 * PREREQUISITE — the key file must be live first.
 * `public/<KEY>.txt` is served at https://clienter.co.in/<KEY>.txt and must
 * contain exactly the key. The engines fetch it to prove you own the host, so
 * this script will fail until the site has been deployed with that file.
 *
 * USAGE
 *   node scripts/indexnow-submit.mjs            # dry run: prints, sends nothing
 *   node scripts/indexnow-submit.mjs --send     # actually submits
 *   node scripts/indexnow-submit.mjs --send --only /pricing /blog/some-post
 *
 * Submitting the whole sitemap is for a first run or a site-wide change. For a
 * routine deploy, pass --only with the handful of URLs that actually changed:
 * repeatedly pushing unchanged URLs is what gets a host's submissions ignored.
 */

const KEY = 'ee41acc9de3065daf2b75fcb15a86f2a'
const HOST = 'clienter.co.in'
const ORIGIN = `https://${HOST}`
const ENDPOINT = 'https://api.indexnow.org/IndexNow'
const BATCH = 10_000 // protocol limit per request

const args = process.argv.slice(2)
const send = args.includes('--send')
const onlyIdx = args.indexOf('--only')
const only = onlyIdx === -1 ? [] : args.slice(onlyIdx + 1).filter((a) => !a.startsWith('--'))

async function urlsFromSitemap() {
  const res = await fetch(`${ORIGIN}/sitemap.xml`)
  if (!res.ok) throw new Error(`sitemap.xml returned ${res.status}`)
  const xml = await res.text()
  return [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1].trim())
}

async function main() {
  const keyUrl = `${ORIGIN}/${KEY}.txt`
  const keyRes = await fetch(keyUrl).catch(() => null)
  const keyOk = keyRes?.ok && (await keyRes.text()).trim() === KEY
  if (!keyOk) {
    console.error(
      `Key file not verifiable at ${keyUrl}.\n` +
        `Deploy the site (public/${KEY}.txt) before submitting — engines reject\n` +
        `submissions from a host whose key file they cannot fetch.`,
    )
    if (send) process.exit(1)
  }

  const urls = only.length
    ? only.map((p) => (p.startsWith('http') ? p : `${ORIGIN}${p.startsWith('/') ? p : `/${p}`}`))
    : await urlsFromSitemap()

  console.log(`${urls.length} URL(s) ${only.length ? '(explicit)' : 'from sitemap.xml'}`)

  if (!send) {
    console.log(urls.slice(0, 10).join('\n') + (urls.length > 10 ? `\n… and ${urls.length - 10} more` : ''))
    console.log('\nDry run. Re-run with --send to submit.')
    return
  }

  for (let i = 0; i < urls.length; i += BATCH) {
    const urlList = urls.slice(i, i + BATCH)
    const res = await fetch(ENDPOINT, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json; charset=utf-8' },
      body: JSON.stringify({ host: HOST, key: KEY, keyLocation: keyUrl, urlList }),
    })
    // 200 = accepted, 202 = accepted but key still being validated.
    console.log(`batch ${i / BATCH + 1}: ${urlList.length} URLs → HTTP ${res.status}`)
    if (!res.ok && res.status !== 202) console.error(await res.text())
  }
}

main().catch((e) => {
  console.error(e.message)
  process.exit(1)
})
