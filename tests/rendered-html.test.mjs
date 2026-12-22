import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";
import { runInNewContext } from "node:vm";

test("preserves the Hen Local Translator page and conference showcases", async () => {
  const html = await readFile(new URL("../dist/client/zh/projects/translator/index.html", import.meta.url), "utf8");

  assert.match(html, /很 Local 本地翻译/);
  assert.match(html, /很 Local/);
  const headline = html.match(/<h1[^>]*>([\s\S]*?)<\/h1>/)?.[1];
  assert.equal(headline?.replace(/<[^>]+>/g, ""), "实时翻译在你的 Mac 上");
  assert.match(html, /语音识别和翻译都在 Mac 上完成/);
  assert.match(html, /GOSIM Shenzhen 2026/);
  assert.match(html, /GOSIM Paris 2026/);
  assert.match(html, /国际论坛与发布会/);
  assert.match(html, /需要联网吗/);
  assert.match(html, /支持哪些 Mac/);
  const sections = ["product", "how-it-works", "projects", "why-local", "use-cases", "faq"];
  for (const [index, id] of sections.entries()) {
    assert.ok(html.includes(`id="${id}"`));
    if (index > 0) assert.ok(html.indexOf(`id="${sections[index - 1]}"`) < html.indexOf(`id="${id}"`));
  }
  assert.match(html, /工作坊与培训/);
  assert.match(html, /href="\/zh\/contact\/"/);
  assert.doesNotMatch(html, /悬停即可查看|HOVER TO READ|<sup>品牌<\/sup>/);
  assert.doesNotMatch(html, /商业版本|商业授权/);
  assert.match(html, /henlocal\.com/);
  assert.doesNotMatch(html, /codex-preview|SkeletonPreview|react-loading-skeleton/i);
});

test("exports the meeting inquiry form", async () => {
  const html = await readFile(new URL("../dist/client/zh/contact/index.html", import.meta.url), "utf8");
  const source = await readFile(new URL("../app/components/ContactPage.tsx", import.meta.url), "utf8");

  assert.match(html, /使用咨询/);
  assert.match(html, /使用场景/);
  assert.match(html, /个人用户可填/);
  assert.match(html, /提交咨询/);
  assert.match(source, /NEXT_PUBLIC_CONTACT_FORM_ENDPOINT/);
  assert.match(source, /https:\/\/forms\.pitun\.cc\/api\/inquiries/);
  assert.match(source, /JSON\.stringify\(payload\)/);
  assert.match(source, /"Content-Type": "application\/json"/);
  assert.match(source, /name="message"/);
  assert.doesNotMatch(source, /name="(?:device|event|meeting_scale|language_directions)"/);
  assert.match(html, /href="\/zh\/"/);
  assert.doesNotMatch(html, /hzeng49@gmail\.com|mailto:/);
  assert.doesNotMatch(source, /formspree|fetch\("\/api\/inquiry"/i);
});

test("includes the GitHub Pages custom-domain files", async () => {
  const domain = await readFile(new URL("../dist/client/CNAME", import.meta.url), "utf8");
  assert.equal(domain.trim(), "henlocal.com");
  await readFile(new URL("../dist/client/.nojekyll", import.meta.url));
});

test("keeps same-document history out of the static host's RSC navigation loop", async () => {
  const html = await readFile(new URL("../dist/client/zh/index.html", import.meta.url), "utf8");
  const match = html.match(/<script id="static-page-navigation">([\s\S]*?)<\/script>/);
  assert.ok(match, "the static export must initialize native anchor handling before hydration");
  assert.ok(match.index < html.indexOf("</head>"));

  const window = new EventTarget();
  const location = { pathname: "/", search: "?lang=zh", hash: "" };
  const history = { scrollRestoration: "manual" };
  runInNewContext(match[1], { window, location, history });
  let routerRequests = 0;
  window.addEventListener("popstate", () => { routerRequests += 1; });

  // Native anchors and browser back/forward must not refetch the current page.
  for (const hash of ["#how-it-works", "#projects", "#faq", "#projects", ""]) {
    location.hash = hash;
    window.dispatchEvent(new Event("popstate"));
    assert.equal(routerRequests, 0);
    assert.equal(history.scrollRestoration, "auto");
  }

  // Actual page/query navigation still reaches the router.
  location.pathname = "/contact/";
  window.dispatchEvent(new Event("popstate"));
  assert.equal(routerRequests, 1);
  location.pathname = "/";
  location.search = "?lang=en";
  window.dispatchEvent(new Event("popstate"));
  assert.equal(routerRequests, 2);

  history.scrollRestoration = "manual";
  window.dispatchEvent(new Event("pageshow"));
  assert.equal(history.scrollRestoration, "auto");
});


test("the homepage features both Shenzhen events with the original poster proportions", async () => {
  for (const locale of ["zh", "en"]) {
    const home = await readFile(new URL(`../dist/client/${locale}/index.html`, import.meta.url), "utf8");
    const field = home.match(/<section class="field-section"[\s\S]*?<\/section>/)?.[0];
    assert.match(field, /GOSIM Shenzhen 2026/);
    assert.match(field, locale === "zh" ? /AGIC 深圳通用人工智能展/ : /AGIC Shenzhen AI Expo/);
    assert.doesNotMatch(field, /Paris|巴黎/);
    assert.deepEqual([...field.matchAll(/<img[^>]+src="([^"]+)"[^>]+width="(\d+)" height="(\d+)"/g)].map(match => match.slice(1)), [
      ["/events/gosim-shenzhen-2026-kv.jpg", "1600", "900"],
      ["/events/agic-2026.webp", "1265", "566"],
    ]);
  }
});

test("the localized free release offers inquiries and keeps the Mac installer behind the form", async () => {
  for (const [locale, name] of [["zh", "很 Local 本地翻译"], ["en", "Hen Local Translator"]]) {
    const page = (route) => readFile(new URL("../dist/client/" + locale + "/" + route + "index.html", import.meta.url), "utf8");
    const translator = await page("projects/translator/");
    const form = await page("contact/");
    const home = await page("");
    for (const html of [home, translator, form]) {
      assert.ok(html.includes(name));
      assert.doesNotMatch(html, /modelscope\.cn|\.dmg\b|latest\.json|Download beta|测试版|试用问卷|Beta survey|Hen-Local-Translator\/releases/i);
    }
    for (const html of [translator, form]) {
      assert.ok(html.includes('content="' + name + '"'));
      assert.ok(html.includes(locale === "zh" ? "免费使用，无需登录" : "free without sign-in"));
      assert.ok(html.includes('https://henlocal.com/projects/translator-interface-' + locale + '.webp'));
    }
    assert.ok(translator.includes(locale === "zh" ? "暂未开放下载" : "Public downloads are not yet available"));
    assert.match(translator, /1\.3\.0/);
    const hero = translator.match(/<section[^>]*id="product"[\s\S]*?<\/section>/)?.[0];
    assert.doesNotMatch(hero, /1\.3\.0|免费使用|无需登录|free without sign-in/i);
    assert.ok(hero.includes('/' + locale + '/contact/#mac-installer'));
    assert.match(form, /id="mac-installer"/);
    assert.ok(form.includes("1.3.0-beta.8"));
    assert.ok(form.includes("6.3 GB"));
    assert.ok(hero.includes(locale === "zh" ? "获取 Mac 离线安装包" : "Get the Mac offline installer"));
    assert.ok(form.includes(locale === "zh" ? "Mac 离线安装包" : "Mac offline installer"));
    assert.doesNotMatch(translator + form, /旧版|旧版本|(?:old|previous|older|legacy) (?:version|release|(?:Mac |offline )*installer)/i);
    assert.ok(translator.includes(locale === "zh" ? "23 种语言" : "23 languages"));
    assert.equal(translator.split('href="/' + locale + '/contact/"').length - 1, 2);
    for (const view of ["interface", "multi", "captions", "settings"]) {
      assert.ok(translator.includes('src="/projects/translator-' + view + '-' + locale + '.webp"'));
    }
    assert.ok(form.includes('href="/' + locale + '/projects/translator/"'));
    assert.doesNotMatch(translator, /github\.com\/Hen-Local\/Hen-Local-Translator/);
  }
});

test("the catalog and dedicated pages expose the verified project destinations before hydration", async () => {
  const org = "https://github.com/Hen-Local";
  const destinations = {
    translator: { zh: "很 Local 本地翻译", en: "Hen Local Translator", action: "contact/" },
    player: { zh: "很 Local 播放器", en: "Hen Local Player", repo: "Hen-Local-Player", action: org + "/Hen-Local-Player/releases/latest" },
    "meeting-agent": { zh: "很 Local 会议助手", en: "Hen Local Meeting Minutes", repo: "Hen-Local-Meeting-Agent", action: org + "/Hen-Local-Meeting-Agent#quickstart" },
  };
  for (const locale of ["zh", "en"]) {
    const readPage = async (path) => (await readFile(new URL(`../dist/client/${locale}/${path}index.html`, import.meta.url), "utf8")).replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, "");
    const home = await readPage("");
    const hero = home.match(/<main\b[^>]*>\s*(<section\b[\s\S]*?<\/section>)/)?.[1];
    const heroLinks = [...hero.matchAll(/<a\b[^>]*href="([^"]+)"[^>]*>([^<]*)/g)];
    assert.deepEqual(heroLinks.map(([, href]) => href), [`/${locale}/projects/translator/`, org]);
    assert.equal(heroLinks[0][2].trim(), locale === "en" ? "Explore Hen Local Translator" : "了解很 Local 本地翻译");
    assert.match(home, /id="about"/);
    const menu = home.match(/<details[^>]*class="project-menu"[\s\S]*?<\/details>/)?.[0];
    const catalog = home.match(/<section id="projects"[\s\S]*?<\/section>/)?.[0];
    const cards = [...catalog.matchAll(/<a\b([^>]*)>([\s\S]*?)<\/a>/g)];
    assert.equal(cards.length, Object.keys(destinations).length);
    for (const [id, destination] of Object.entries(destinations)) {
      const { repo, action } = destination;
      const name = destination[locale];
      const path = `projects/${id}/`;
      const href = `href="/${locale}/${path}"`;
      assert.ok(menu?.includes(href));
      const card = cards.find(([, attrs]) => attrs.includes(href));
      assert.ok(card, id + " must have a catalog link");
      assert.match(card[2], /<h3>/);
      assert.match(card[2], /<img\b/);
      const project = await readPage(path);
      const intro = project.match(/<section class="hero[^"]*"[\s\S]*?<\/section>/)?.[0];
      assert.match(intro, /class="project-icon"/);
      if (repo) assert.match(intro, /class="spot-illustration hero-sketch"/);
      assert.ok(menu.includes(name));
      assert.ok(card[2].includes(`<h3>${name}</h3>`));
      assert.ok(card[2].includes((locale === "zh" ? "了解" : "Explore ") + name));
      assert.ok(intro.includes(name));
      assert.ok(project.includes(`<title>${name}`));
      if (repo) assert.ok(project.includes(`href="${org}/${repo}"`));
      assert.ok(project.includes(`href="${id === "translator" ? "/" + locale + "/" : ""}${action}"`));
      const screenshots = [...project.matchAll(/<img[^>]* src="(\/projects\/[^"]+)"/g)];
      assert.ok(screenshots.length > 0);
      for (const [, src] of screenshots) await readFile(new URL("../dist/client" + src, import.meta.url));
    }
    assert.ok(home.includes(`href="/${locale}/projects/translator/#projects"`));
  }
});

test("localized pages use shared SVGs for the globe, both menu chevrons and directional controls", async () => {
  for (const locale of ["zh", "en"]) {
    for (const path of ["", "projects/player/", "projects/meeting-agent/", "projects/translator/", "contact/"]) {
      const page = await readFile(new URL(`../dist/client/${locale}/${path}index.html`, import.meta.url), "utf8");
      const html = page.replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, "");
      const header = html.match(/<header\b[\s\S]*?<\/header>/)?.[0];
      assert.match(header, /class="language-trigger"[^>]*>\s*<svg class="site-icon icon-globe"/);
      assert.equal(header.match(/<svg class="site-icon icon-chevron"/g)?.length, 2);
      assert.match(header, /<svg class="site-icon icon-external"/);
      assert.doesNotMatch(html, /[→←↑↓↗⌄▷Ⅱ]/);
      if (locale === "en") {
        for (const name of ["Hen Local Translator", "Hen Local Player", "Hen Local Meeting Minutes"]) {
          assert.ok(header.includes(name));
          if (path !== "contact/") assert.ok(html.match(/<footer\b[\s\S]*?<\/footer>/)?.[0].includes(name));
        }
      }
    }
  }
});
