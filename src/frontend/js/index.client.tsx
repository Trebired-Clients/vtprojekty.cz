import { bindFrontendRuntime, configureLocaleRouting, configureSiteLinks, configureSpa } from "@trebired/frontend";
import "@trebired/frontend/static-icons";

import { links } from "./../../../.trebired/frontend/links";
import { identity } from "./../shared/identity";
import { LANG_ROUTING } from "./../shared/lang/policy";
import { REVEAL_SELECTOR } from "./../shared/reveal";

configureLocaleRouting(LANG_ROUTING);
configureSiteLinks(links, { origins: { main: identity.siteOrigin }, set: "main" });
configureSpa({});

bindFrontendRuntime(document, {
    reveal: { selector: REVEAL_SELECTOR },
    locale: { persistLocale: async() => ({ ok: true }) },
});
