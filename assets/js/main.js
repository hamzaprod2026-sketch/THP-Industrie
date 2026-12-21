
document.documentElement.classList.add("js-ready");
document.addEventListener("DOMContentLoaded",()=>{
  const header=document.querySelector(".site-header");
  const toggle=document.querySelector(".menu-toggle");
  const panel=document.querySelector(".mobile-panel");
  const setMenu=(open)=>{if(!toggle||!panel)return;toggle.setAttribute("aria-expanded",String(open));panel.classList.toggle("open",open);};
  toggle?.addEventListener("click",()=>setMenu(toggle.getAttribute("aria-expanded")!=="true"));
  panel?.querySelectorAll("a").forEach(a=>a.addEventListener("click",()=>setMenu(false)));
  window.addEventListener("scroll",()=>header?.classList.toggle("scrolled",window.scrollY>30),{passive:true});
  const current=document.body.dataset.page;
  document.querySelectorAll("[data-nav]").forEach(a=>{if(a.dataset.nav===current)a.classList.add("active");});
  document.querySelectorAll("[data-year]").forEach(el=>el.textContent=new Date().getFullYear());
  if(window.lucide)window.lucide.createIcons();
  const reveal=()=>{document.querySelectorAll(".reveal").forEach(el=>{const r=el.getBoundingClientRect();if(r.top<window.innerHeight*.92)el.classList.add("is-visible");});};
  reveal();window.addEventListener("scroll",reveal,{passive:true});
  if(window.gsap&&window.ScrollTrigger&&!matchMedia("(prefers-reduced-motion: reduce)").matches){
    gsap.registerPlugin(ScrollTrigger);
    gsap.from(".hero-content>*",{y:25,opacity:0,duration:.8,stagger:.1,ease:"power3.out",delay:.15});
    gsap.utils.toArray(".section-head").forEach(el=>gsap.from(el,{y:28,opacity:0,duration:.7,scrollTrigger:{trigger:el,start:"top 86%"}}));
  }
  document.querySelectorAll("[data-contact-form]").forEach(form=>form.addEventListener("submit",e=>{
    e.preventDefault();const d=new FormData(form);
    const subject=encodeURIComponent("Demande THP INDUSTRIE — "+d.get("subject"));
    const body=encodeURIComponent(`Nom : ${d.get("name")}\nEntreprise : ${d.get("company")}\nEmail : ${d.get("email")}\nTéléphone : ${d.get("phone")}\n\nBesoin :\n${d.get("message")}`);
    const status=form.querySelector(".form-status");
    status.textContent="";
    // L'adresse destinataire n'est pas confirmée : aucun mailto n'est généré automatiquement.
    status.textContent="Formulaire prêt. L'adresse email officielle doit être confirmée avant activation de l'envoi.";
  }));
});
