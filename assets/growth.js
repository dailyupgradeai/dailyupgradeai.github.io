/* Daily Upgrade AI growth hub: original money-path, calculator, lead and internal-link layer. Preserves existing pages. */
(function(){
if(document.getElementById('dua-growth'))return;
var css=document.createElement('style');css.textContent='#dua-growth{max-width:1180px;margin:48px auto;padding:28px;border:1px solid #e5e7eb;border-radius:20px;background:linear-gradient(135deg,#fff,#f6f8ff);font-family:Inter,system-ui,sans-serif;color:#111827}#dua-growth h2{font-size:32px;margin:0 0 8px}#dua-growth .sub{color:#4b5563;max-width:760px}.dua-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:16px;margin:22px 0}.dua-card{background:#fff;border:1px solid #e5e7eb;border-radius:16px;padding:20px}.dua-card b{font-size:20px}.dua-price{font-size:28px;font-weight:800;margin:10px 0}.dua-card a,.dua-btn{display:inline-block;background:#111827;color:#fff!important;padding:11px 16px;border-radius:999px;text-decoration:none;font-weight:700;border:0;cursor:pointer}.dua-links a{margin-right:14px;font-weight:700} #dua-growth input,#dua-growth select{padding:11px;border:1px solid #d1d5db;border-radius:10px;margin:4px;min-width:180px} .dua-out{font-weight:800;margin-top:10px}';document.head.appendChild(css);
var s=document.createElement('section');s.id='dua-growth';s.setAttribute('aria-label','Grow with Daily Upgrade AI');
s.innerHTML='<p style="font-weight:800;letter-spacing:.08em;text-transform:uppercase;color:#2563eb">For builders &amp; busy professionals</p><h2>Three ways to grow with Daily Upgrade AI</h2><p class="sub">Discover tools free, get your product in front of AI-curious readers, or ask for a done-for-you setup brief. Every path starts with a free, no-pressure step.</p>'
+'<div class="dua-grid">'
+'<div class="dua-card"><b>1. Get listed</b><div class="dua-price">Free</div><p>Join the AI Tools Radar directory. Upgrade anytime: Featured $10, Launch Partner $49 with newsletter + social mention.</p><a href="/submit/">Submit your tool</a></div>'
+'<div class="dua-card"><b>2. Reach readers</b><div class="dua-price">From $25</div><p>Newsletter and site placements for AI tools, courses and services. Classified $25, Featured $49, Launch Week $99.</p><a href="/sponsor.html">See sponsor options</a></div>'
+'<div class="dua-card"><b>3. Done-for-you help</b><div class="dua-price">Free brief</div><p>Want an AI workflow, landing page or content system set up for you? Send a short brief and get next steps and a quote.</p><a href="#dua-lead">Request a brief</a></div>'
+'</div>'
+'<div class="dua-grid">'
+'<div class="dua-card"><b>AI time-saved calculator</b><p>Hours/week on repetitive work <input id="dua-hours" type="number" value="5" min="0"> Your hourly value ($) <input id="dua-rate" type="number" value="25" min="0"> <button class="dua-btn" id="dua-calc" type="button">Calculate</button></p><p class="dua-out" id="dua-roi"></p><p><a href="/free-tools/">More free AI tools</a></p></div>'
+'<div class="dua-card" id="dua-lead"><b>Free growth brief</b><p>Tell us your goal; we reply with the best next step (listing, sponsorship, or setup help).</p><form id="dua-form"><input required type="email" id="dua-email" placeholder="you@company.com" aria-label="Email"><select id="dua-goal" aria-label="Goal"><option>Get my tool listed</option><option>Sponsor the newsletter</option><option>Done-for-you AI setup</option><option>Learn AI for my job</option></select><button class="dua-btn" type="submit">Send my brief</button></form><p class="dua-out" id="dua-msg"></p></div>'
+'</div>'
+'<p class="dua-links">Explore: <a href="/tools/">AI tools directory</a><a href="/free-tools/">Free tools &amp; calculators</a><a href="/submit/">Submit a tool</a><a href="/sponsor.html">Sponsor</a><a href="/leads/">Get AI leads</a><a href="/blog.html">Guides &amp; blog</a><a href="/pricing.html">Pricing</a><a href="/newsletter/">Newsletter</a></p>';
var footer=document.querySelector('footer');if(footer&&footer.parentNode){footer.parentNode.insertBefore(s,footer);}else{document.body.appendChild(s);}
var nav=document.querySelector('nav');if(nav&&!nav.querySelector('a[href="/submit/"]')){var a=document.createElement('a');a.href='/submit/';a.textContent='Submit tool';nav.appendChild(a);}
document.getElementById('dua-calc').onclick=function(){var h=+document.getElementById('dua-hours').value||0,r=+document.getElementById('dua-rate').value||0;var saved=h*0.4;document.getElementById('dua-roi').textContent='Saving 40% could free '+saved.toFixed(1)+' hrs/week, worth about $'+Math.round(saved*r*52).toLocaleString()+'/year.';};
document.getElementById('dua-form').onsubmit=function(e){e.preventDefault();var em=document.getElementById('dua-email').value,g=document.getElementById('dua-goal').value;document.getElementById('dua-msg').textContent='Opening your email app to send the brief...';window.location.href='mailto:thedailyupgradeai@gmail.com?subject='+encodeURIComponent('Growth brief: '+g)+'&body='+encodeURIComponent('Hi Daily Upgrade AI,\n\nMy goal: '+g+'\nMy email: '+em+'\n\nPlease send next steps.');};
})();

(function(){if(document.querySelector('link[href="/assets/premium.css"]'))return;var l=document.createElement('link');l.rel='stylesheet';l.href='/assets/premium.css';document.head.appendChild(l);})();


(function(){var l=document.createElement('link');l.rel='stylesheet';l.href='/assets/premium.css?v=3';document.head.appendChild(l);})();

