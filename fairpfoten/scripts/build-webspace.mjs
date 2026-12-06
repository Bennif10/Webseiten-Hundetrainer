// Baut die Website für den Webspace (mit Direktversand) in den Ordner out/.
import { spawnSync } from "node:child_process";
import { cpSync, rmSync } from "node:fs";

const result = spawnSync("npx", ["next", "build"], {
  stdio: "inherit",
  shell: true,
  env: {
    ...process.env,
    NEXT_PUBLIC_SITE_URL: "https://www.steffisrat-hundetraining.de",
    NEXT_PUBLIC_FORM_ENDPOINT: "/api/anfrage.php",
    NEXT_TELEMETRY_DISABLED: "1",
  },
});
if (result.status !== 0) process.exit(result.status ?? 1);

cpSync("server/api/anfrage.php", "out/api/anfrage.php");
cpSync("server/.htaccess", "out/.htaccess");
// Nur für GitHub Pages gedacht
rmSync("out/CNAME", { force: true });
rmSync("out/.nojekyll", { force: true });
console.log("\nFertig: Inhalt von out/ (inkl. .htaccess) ins Webverzeichnis hochladen.");
