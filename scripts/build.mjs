import { cp, mkdir, rm } from "node:fs/promises"

const output = new URL("../out/", import.meta.url)

await rm(output, { recursive: true, force: true })
await mkdir(output, { recursive: true })
await cp(new URL("../index.html", import.meta.url), new URL("index.html", output))
await cp(new URL("../styles.css", import.meta.url), new URL("styles.css", output))
await cp(new URL("../public/images", import.meta.url), new URL("images", output), { recursive: true })

await cp(new URL("../_redirects", import.meta.url), new URL("_redirects", output))
console.log("Static gateway built in out/")
