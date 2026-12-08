import fs from 'node:fs';
import path from 'node:path';
const root = new URL('../dist/', import.meta.url);
const base = 'https://growththeory.co.in';
const description = 'Growth Theory is a bold marketing agency built like a lab. Explore our creative work and marketing services, and get in touch to discuss your next project.';
const image = `${base}/assets/social-growth-theory.jpg`;
const replacements = [
  ['https://decisive-kimchi-799141.framer.app/', `${base}/`],
  ['mailto: agenius@email.com', 'mailto:dhanush@growththeory.co.in'],
  ['tel: 2175550134', 'tel:+919566192026'],
  ['https://framer.link/ZMdR1Xm', '/#contact-direct'],
  ['https://www.framer.com/marketplace/template/pet-spa-grooming-salon-template?via=realmehedi1', '/#contact-direct'],
  ['A fun and colorful creative agency framer template for agencies and businesses such as Digital Marketing and SEO Agency, Creative Agency, Digital Agency etc. The design is simple yet modern and very easy to customize. ', description],
];
const optimized = new URL('../optimized-assets.json', import.meta.url);
if (fs.existsSync(optimized)) replacements.push(...Object.entries(JSON.parse(fs.readFileSync(optimized,'utf8'))));
for (const file of ['index.html', ...fs.readdirSync(new URL('modules/', root)).filter(f=>f.endsWith('.mjs')).map(f=>`modules/${f}`)]) {
  const url = new URL(file, root);
  let text = fs.readFileSync(url, 'utf8');
  for (const [from,to] of replacements) text = text.replaceAll(from,to);
  text = text.replaceAll('https://api.framer.com/forms/v1/forms/41a05734-8000-449d-964a-6c9c8634e470/submit', '/contact-disabled');
  text = text.replace('let{createEditorBar:e}=await import(`https://framer.com/edit/init.mjs`);return{default:e()}', 'return{default:()=>null}');
  text = text.replace('E(`img`,{decoding:`async`,src:sd(k,r),style:', 'E(`img`,{decoding:`async`,alt:``,loading:`lazy`,src:sd(k,r),style:');
  if(file.startsWith('modules/rv3Bg')) text = text.replace('E(`h1`,{dir:`auto`','E(`p`,{dir:`auto`');
  if(file.startsWith('modules/shared-lib')) text = text.replace(/socialImage:`[^`]*`/, `socialImage:\`${image}\``);
  if(file === 'index.html') {
    text = text.replace(/<img decoding="async" src="https:\/\/i.ytimg.com/g,'<img decoding="async" alt="" loading="lazy" src="https://i.ytimg.com');
    text = text.replace(/<h1 dir="auto"([\s\S]*?)<\/h1>/, '<p dir="auto"$1</p>');
    for (const name of ['og:image','twitter:image']) text = text.replace(new RegExp(`(<meta (?:property|name)="${name}" content=")[^"]*`), `$1${image}`);
    text = text.replace(/<!-- launch-head -->[\s\S]*?<!-- \/launch-head -->/g,'');
    text = text.replace('</head>', `<!-- launch-head --><meta property="og:image:alt" content="Growth Theory — a bold marketing agency built like a lab"><meta name="twitter:image:alt" content="Growth Theory — a bold marketing agency built like a lab"><script type="application/ld+json">${JSON.stringify({'@context':'https://schema.org','@type':'Organization',name:'Growth Theory',url:base,email:'dhanush@growththeory.co.in',telephone:'+919566192026'})}</script><link rel="stylesheet" href="/launch.css"><!-- /launch-head --></head>`);
    text = text.replace(/<!-- launch-contact -->[\s\S]*?<!-- \/launch-contact -->/g,'');
    text = text.replace('</body>', `<!-- launch-contact --><section class="launch-contact" id="contact-direct" aria-labelledby="direct-title"><h2 id="direct-title">Let’s cook something great.</h2><p>Tell us about your project by email or phone.</p><p><a href="mailto:dhanush@growththeory.co.in">dhanush@growththeory.co.in</a><br><a href="tel:+919566192026">+91 95661 92026</a></p><p><a href="/privacy">Privacy policy</a></p></section><!-- /launch-contact --></body>`);
  }
  fs.writeFileSync(url,text);
}
const page = (title,desc,route,body,error=false) => `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${title} | Growth Theory</title><meta name="description" content="${desc}">${error?'<meta name="robots" content="noindex,follow">':`<link rel="canonical" href="${base}${route}">`}<meta property="og:title" content="${title} | Growth Theory"><meta property="og:description" content="${desc}"><meta property="og:type" content="website"><meta property="og:url" content="${base}${route}"><meta property="og:image" content="${image}"><meta property="og:image:alt" content="Growth Theory"><meta name="twitter:card" content="summary_large_image"><meta name="twitter:title" content="${title} | Growth Theory"><meta name="twitter:description" content="${desc}"><meta name="twitter:image" content="${image}"><meta name="twitter:image:alt" content="Growth Theory"><link rel="stylesheet" href="/launch.css"></head><body class="launch-page"><header><a href="/">Growth Theory</a></header><main><nav aria-label="Breadcrumb"><a href="/">Home</a> / ${title}</nav><h1>${title}</h1>${body}</main><footer><a href="/#contact-direct">Contact</a> · <a href="/privacy">Privacy policy</a></footer>${error?'':`<script type="application/ld+json">${JSON.stringify({'@context':'https://schema.org','@type':'BreadcrumbList',itemListElement:[{'@type':'ListItem',position:1,name:'Home',item:base+'/'},{'@type':'ListItem',position:2,name:title,item:base+route}]})}</script>`}</body></html>`;
fs.writeFileSync(new URL('privacy.html',root),page('Privacy policy','How Growth Theory handles information when you browse this website or contact us.','/privacy',`<p>Updated 8 December 2026.</p><h2>Contacting us</h2><p>This website provides email and telephone links. It does not accept enquiries or uploads through a website form. Opening an email link creates a draft in your email application; it does not send a message automatically.</p><p>If you contact us, we receive the information you choose to share, such as your name, contact details and project enquiry, and use it to respond and discuss your project. Please avoid sending sensitive information that is not needed for your enquiry.</p><h2>Website hosting and services</h2><p>The website is hosted by Vercel. Hosting services may process technical request information, such as IP addresses and browser details, to deliver and secure the website. The site uses a locally hosted Framer animation runtime; some editor or external media resources may contact third-party services. Links to social networks and other websites are governed by their own privacy policies.</p><h2>Analytics</h2><p>We have not installed Google Analytics or Google Tag Manager on this website. Google Search Console is used for search visibility; it does not require a visitor analytics tag.</p><h2>Your choices and retention</h2><p>You can browse without sending an enquiry. To ask about information you have sent us, request a correction or deletion, or discuss retention, email <a href="mailto:dhanush@growththeory.co.in">dhanush@growththeory.co.in</a> or call <a href="tel:+919566192026">+91 95661 92026</a>. A fixed retention period is not specified here; contact us for details applicable to your enquiry.</p>`));
fs.writeFileSync(new URL('404.html',root),page('Page not found','This page could not be found. Return to Growth Theory.','/404','<p>We couldn’t find that page.</p><p><a href="/">Return to Growth Theory</a></p>',true));
fs.writeFileSync(new URL('robots.txt',root),`User-agent: *\nAllow: /\nDisallow: /api/\nDisallow: /admin/\nSitemap: ${base}/sitemap.xml\n`);
fs.writeFileSync(new URL('sitemap.xml',root),`<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${['/','/privacy'].map(p=>`<url><loc>${base}${p}</loc></url>`).join('')}</urlset>`);
console.log('Prepared launch metadata, contact links, privacy, sitemap and 404.');
