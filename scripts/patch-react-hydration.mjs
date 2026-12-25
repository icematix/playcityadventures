/**
 * Next 15 ships a React version that can fail to hydrate (error #418) when part of the page data
 * arrives while React starts: it retries an element and looks for it inside itself. React 19.3 fixed
 * this; the same fix is applied here to the copy inside Next. Remove this script with Next 16.5 or later.
 */
import { existsSync, readFileSync, rmSync, writeFileSync } from "node:fs";

const FILE = new URL("../node_modules/next/dist/compiled/react-dom/cjs/react-dom-client.production.js", import.meta.url);
const BEFORE = "      resetHooksOnUnwind(next);\n    default:\n      unwindInterruptedWork(current, next),";
const AFTER = `      resetHooksOnUnwind(next);
      next === hydrationParentFiber &&
        (isHydrating
          ? (popToNextHostParent(next),
            null != next.stateNode && (nextHydratableInstance = next.stateNode))
          : (popToNextHostParent(next), (isHydrating = !0)));
    default:
      unwindInterruptedWork(current, next),`;

if (existsSync(FILE)) {
  const source = readFileSync(FILE, "utf8");
  if (source.includes(AFTER)) console.log("React hydration fix: already in place");
  else if (source.split(BEFORE).length === 2) {
    writeFileSync(FILE, source.replace(BEFORE, AFTER));
    // The bundler cache only looks at package versions, so it would keep using the old code.
    rmSync(new URL("../.next/cache/webpack", import.meta.url), { recursive: true, force: true });
    console.log("React hydration fix: applied");
  } else console.warn("React hydration fix: this Next version has other code, nothing changed");
}
