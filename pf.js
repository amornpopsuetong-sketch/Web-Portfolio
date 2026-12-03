/* Shared content + helpers for a.html / b.html / c.html (pick one, rename it index.html). */
window.PF = (() => {
  const L = (th, en) => ({ th, en });

  const projects = [
    { name: "Dental Space Clinic", url: "https://dentalspace.takemy.ai/", img: "dentalspace.jpg",
      ind: L("คลินิกทันตกรรม", "Healthcare"),
      desc: L("เว็บคลินิกทันตกรรม มีรายชื่อทันตแพทย์ แพ็⁠ก⁠เ⁠ก⁠จบริการ และนัดหมายได้โดยตรง", "Dental clinic site with a doctor directory, service packages, and direct booking.") },
    { name: "The Regent Phuket", url: "https://regent.phuketlands.com/", img: "regent.jpg",
      ind: L("อสังหาริมทรัพย์หรู", "Luxury real estate"),
      desc: L("เว็บโชว์วิลล่าหรูในภูเก็ต แสดงแปลนบ้าน ห้องมาสเตอร์ และข้อมูลสำหรับนักลงทุน", "Luxury villa showcase in Phuket with floor plans, master suites, and investor details.") },
    { name: "Ferry Andaman Travel", url: "https://ferry.takemy.ai/", img: "ferry.jpg",
      ind: L("ท่องเที่ยวและจองตั๋ว", "Travel & booking"),
      desc: L("ตารางเรือเฟอร์รี่และการเดินทางข้ามเกาะในทะเลอันดามัน ออกแบบให้ใช้บนมือถือเป็นหลัก", "Ferry timetable and Andaman island transfer platform, designed for travelers on their phones.") },
    { name: "Somkuan Accounting & Tax", url: "https://somkuan.phuketlands.com/", img: "somkuan.jpg",
      ind: L("สำนักงานบัญชีและภาษี", "Accounting & tax"),
      desc: L("สำนักงานบัญชีในภูเก็ต บริการภาษีนิติบุคคล ทำบัญชี และจดทะเบียนธุรกิจ", "Phuket accounting firm offering corporate tax, bookkeeping, and business registration.") },
    { name: "WAS Group Studio", url: "https://was.takemy.ai", img: "was.jpg",
      ind: L("สถาปัตยกรรมและออกแบบภายใน", "Architecture studio"),
      desc: L("พอร์ตโฟลิโอสตูดิโอสถาปัตย์และออกแบบภายใน รวมงานบ้านพักอาศัยในภูเก็ต", "Architecture and interior design studio portfolio of residential projects in Phuket.") },
    { name: "Kim's Massage & Spa", url: "https://kim.takemy.ai/", img: "kim.jpg",
      ind: L("นวดและสปา", "Wellness & spa"),
      desc: L("เว็บร้านนวดไทยและสปา พร้อมเมนูทรีตเมนต์", "Thai massage and spa website with treatment menus.") },
    { name: "PMA Apparel", url: "https://pma.takemy.ai/", img: "pma.jpg",
      ind: L("แฟชั่นและค้าปลีก", "Fashion & retail"),
      desc: L("แคตตาล็อกและลุคบุ๊กของแบรนด์เสื้อผ้าที่รับผลิตตามสั่ง", "Apparel brand catalog and lookbook for custom-made garments.") },
  ];

  // Ad work: names, roles and what was done only. No results, no budgets (client data).
  const clients = [
    { name: "Amber Chamber", logo: "amber-chamber.png", role: "Performance Marketer & Media Buyer",
      ind: L("อสังหาฯ และพูลวิลล่าหรู", "Real estate & luxury pool villas"), where: L("ภูเก็ต", "Phuket"),
      did: L("ดูแลแคมเปญ Google Search และ Meta Lead Ads เจาะกลุ่มนักลงทุนวิลล่า ใช้ Instant Form ให้ลูกค้านัดเข้าชมโชว์รูมแบบส่วนตัว", "Ran Google Search and Meta lead campaigns aimed at villa investors, using Instant Forms to book private showroom visits."),
      chips: ["Google Search", "Meta Lead Ads"] },
    { name: "The LIVV", logo: "the-livv.png", role: "Meta Ads Strategist & CAPI Specialist",
      ind: L("ที่พักอาศัยและพูลวิลล่า", "Residences & pool villas"), where: L("พัทยา ชลบุรี", "Pattaya, Chonburi"),
      did: L("ทำแคมเปญ Meta สำหรับผู้ซื้ออสังหาฯ ชาวต่างชาติ ติดตั้ง Meta Conversions API (CAPI) และวางระบบคัดกรองลีดเข้า CRM", "Meta campaigns for international property buyers; set up the Meta Conversions API (CAPI) and lead qualification into the CRM."),
      chips: ["Meta Ads", "Conversions API", "CRM"] },
    { name: "Kvik Phuket", logo: "kvik.png", role: "Digital Ad Strategist & Conversion Specialist",
      ind: L("ครัวและเฟอร์นิเจอร์จากเดนมาร์ก", "Danish kitchens & living"), where: L("ภูเก็ต", "Phuket"),
      did: L("แคมเปญแคตตาล็อกและนัดปรึกษาที่โชว์รูมบน Meta พร้อม CAPI และ Google Search เจาะกลุ่มเจ้าของบ้านชาวต่างชาติและสถาปนิก", "Catalog and showroom-consultation campaigns on Meta with CAPI, plus Google Search for expat homeowners and architects."),
      chips: ["Meta Catalog", "CAPI", "Google Search"] },
    { name: "BOSCH Phuket", logo: "bosch.png", role: "Brand Growth & Local Search Specialist",
      ind: L("เครื่องใช้ไฟฟ้าในบ้านจากเยอรมนี", "German home appliances"), where: L("ภูเก็ต", "Phuket"),
      did: L("แคมเปญ Google Search และ Display ระดับพื้นที่ เข้าถึงผู้พัฒนาวิลล่า ผู้รับเหมา และเจ้าของบ้านที่กำลังเลือกเครื่องใช้ไฟฟ้า", "Local Google Search and Display campaigns reaching villa developers, contractors, and homeowners choosing appliances."),
      chips: ["Google Search", "Google Display"] },
    { name: "Dental Space Clinic", logo: "dental-space.png", role: "Local SEO & Clinic Growth Specialist", alsoWeb: true,
      ind: L("ทันตกรรมความงามและรากฟันเทียม", "Cosmetic dentistry & implants"), where: L("ภูเก็ต", "Phuket"),
      did: L("ใช้ Google Performance Max หาผู้ป่วยที่สนใจและนัดหมาย และปรับ Google Business Profile ให้ติดบน Google Maps รวมถึงกลุ่มนักท่องเที่ยวที่มาทำฟัน", "Google Performance Max for patient inquiries and bookings, and Google Business Profile work for the Maps listing, including dental tourists."),
      chips: ["Performance Max", "Google Business Profile"] },
    { name: "Sainamyen Clinic", logo: "sainamyen.png", role: "Healthcare Performance Media Buyer",
      ind: L("คลินิกการแพทย์และผู้ป่วยนอก", "Medical & outpatient care"), where: L("ป่าตอง ภูเก็ต", "Patong, Phuket"),
      did: L("แคมเปญ Google Search พร้อมปุ่มโทรออกบนมือถือ สำหรับนักท่องเที่ยวและชาวต่างชาติที่ต้องการพบแพทย์", "Google Search campaigns with mobile click-to-call for tourists and expats who need to see a doctor."),
      chips: ["Google Search", "Click-to-call"] },
    { name: "Chillva Market", logo: "chillva-market.png", role: "Social Video & Event Campaign Specialist",
      ind: L("ตลาดนัดกลางคืนคอนเทนเนอร์", "Container night market"), where: L("ภูเก็ต", "Phuket"),
      did: L("แคมเปญวิดีโอและ Reels บน Meta โปรโมตอีเวนต์ของตลาด ให้ทั้งนักท่องเที่ยวและคนในพื้นที่", "Meta Reels and video campaigns promoting market events to tourists and locals."),
      chips: ["Meta Reels", "Video"] },
    { name: "Amazing Canoeing", logo: "amazing-canoeing.png", role: "Tourism Funnel & Direct Booking Marketer",
      ind: L("ทัวร์พายเรือแคนูอ่าวพังงา", "Phang Nga Bay sea canoe tours"), where: L("ภูเก็ต และพังงา", "Phuket & Phang Nga"),
      did: L("ใช้ Meta Dynamic Ads กับทัวร์แคนูและเกาะ พาลูกค้าไปจองตรงผ่าน WhatsApp และ LINE", "Meta Dynamic Ads for canoe and island tours, sending travelers to book directly on WhatsApp and LINE."),
      chips: ["Meta Dynamic Ads", "WhatsApp", "LINE"] },
    { name: "คุณแม่จู้ (Khun Mae Ju)", logo: "khun-mae-ju.jpg", full: true, role: "E-Commerce & LINE OA Sales Strategist",
      ind: L("ของฝากภูเก็ตเก่าแก่ 80 ปี", "80-year Phuket heritage souvenirs"), where: L("ภูเก็ต และทั่วประเทศ", "Phuket & nationwide"),
      did: L("วางระบบขายผ่าน LINE Official Account และแคมเปญของขวัญตามเทศกาล", "Built LINE Official Account sales flows and seasonal gift campaigns."),
      chips: ["LINE OA", "E-commerce"] },
  ];

  const tools = [
    { icon: "web", title: L("สร้างเว็บด้วย AI", "AI & web development"),
      desc: L("ออกแบบและสร้างเว็บไซต์ แลนดิ้งเพจ รองรับมือถือ จนขึ้นใช้งานจริง", "Design and build websites and landing pages, mobile-first, through to live deployment."),
      items: ["Claude Code", "Antigravity", "Lovable", "GitHub", "Tailwind CSS", "HTML5", "PHP / MySQL"] },
    { icon: "ads", title: L("โฆษณาและการเติบโต", "Paid ads & growth"),
      desc: L("วางแคมเปญ Google และ Meta ติดตั้ง CAPI และฟอร์มลีด ดูแล Google Business Profile", "Plan Google and Meta campaigns, set up CAPI and lead forms, manage Google Business Profiles."),
      items: ["Google Ads (Search, P-Max)", "Meta Ads", "Meta CAPI", "Lead Forms", "Google Business Profile"] },
    { icon: "auto", title: L("ระบบอัตโนมัติ", "Automation"),
      desc: L("ส่งข้อมูลจากฟอร์มหน้าเว็บเข้า Google Sheets อัตโนมัติ และระบบขาย/ตอบลูกค้าผ่าน LINE OA", "Send website form leads into Google Sheets automatically; LINE OA sales and reply flows."),
      items: ["LINE Official Account", "Make.com", "Google Sheets", "ChatGPT"] },
    { icon: "spark", title: L("วิจัย ครีเอทีฟ และรายงาน", "Research, creative & reporting"),
      desc: L("ใช้ Claude วิเคราะห์กลุ่มเป้าหมายและมุมโฆษณา ตัดต่อวิดีโอ ทำกราฟิก และสรุปรายงานผลรายสัปดาห์", "Audience and ad-angle research with Claude, video editing, graphics, and weekly performance reports."),
      items: ["Claude", "CapCut Pro", "Canva Pro", "Looker Studio"] },
  ];

  const edu = [
    { logo: "rmutp.jpg", cls: "rmutp", school: L("มหาวิทยาลัยเทคโนโลยีราชมงคลพระนคร", "Rajamangala University of Technology Phra Nakhon"),
      degree: L("ปริญญาตรี สาขาเทคโนโลยีดิจิทัลและนวัตกรรม คณะบริหารธุรกิจ", "Bachelor's degree, Digital Technology and Innovation, Faculty of Business Administration"),
      year: L("สำเร็จการศึกษา 2569", "Graduated 2026") },
    { logo: "pvc.png", cls: "", school: L("วิทยาลัยอาชีวศึกษาภูเก็ต", "Phuket Vocational College"),
      degree: L("ปวส. เทคโนโลยีธุรกิจดิจิทัล · ปวช. คอมพิวเตอร์ธุรกิจ", "Higher Vocational Certificate, Digital Business Technology · Vocational Certificate, Business Computer"),
      year: L("2567 · 2565", "2024 · 2022") },
  ];

  const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  // Both languages in the markup; CSS shows the one matching html[data-lang].
  const T = o => typeof o === "string" ? esc(o) : `<span data-l="th">${esc(o.th)}</span><span data-l="en">${esc(o.en)}</span>`;
  const host = u => u.replace(/^https?:\/\//, "").replace(/\/$/, "");
  const icon = (id, cls = "i") => `<svg class="${cls}" aria-hidden="true"><use href="#i-${id}"/></svg>`;
  const img = {
    project: f => "assets/images/projects/" + f,
    client: f => "assets/images/clients/" + f,
    edu: f => "assets/images/academy/" + f,
  };

  const sprite = `<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs>
<symbol id="i-ext" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M7 17 17 7M8 7h9v9"/></symbol>
<symbol id="i-arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M13 6l6 6-6 6"/></symbol>
<symbol id="i-down" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 5v14M6 13l6 6 6-6"/></symbol>
<symbol id="i-line" viewBox="0 0 24 24" fill="currentColor"><path d="M12 3C6.5 3 2 6.6 2 11c0 3.9 3.5 7.2 8.3 7.9.3.1.8.2.9.5.1.3.1.7 0 1l-.1.9c0 .3-.2 1 .9.5s5.9-3.5 8.1-6C21.4 14.3 22 12.7 22 11c0-4.4-4.5-8-10-8Zm-3.6 10.4H6.5a.5.5 0 0 1-.5-.5V9.1a.5.5 0 0 1 1 0v3.3h1.4a.5.5 0 0 1 0 1Zm2-.5a.5.5 0 0 1-1 0V9.1a.5.5 0 0 1 1 0v3.8Zm4.6 0a.5.5 0 0 1-.9.3l-2-2.6v2.3a.5.5 0 0 1-1 0V9.1a.5.5 0 0 1 .9-.3l2 2.7V9.1a.5.5 0 0 1 1 0v3.8Zm3.1-2.4a.5.5 0 0 1 0 1h-1.4v.9h1.4a.5.5 0 0 1 0 1h-1.9a.5.5 0 0 1-.5-.5V9.1c0-.3.2-.5.5-.5h1.9a.5.5 0 0 1 0 1h-1.4v.9h1.4Z"/></symbol>
<symbol id="i-mail" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3.5 6.5 8.5 6.5 8.5-6.5"/></symbol>
<symbol id="i-phone" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M5 3h3.5l1.7 4.6-2.3 1.5a11 11 0 0 0 7 7l1.5-2.3L21 15.5V19a2 2 0 0 1-2 2A16 16 0 0 1 3 5a2 2 0 0 1 2-2Z"/></symbol>
<symbol id="i-copy" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="9" width="11" height="11" rx="2"/><path d="M5 15V5a1 1 0 0 1 1-1h9"/></symbol>
<symbol id="i-pin" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21Z"/><circle cx="12" cy="9.5" r="2.5"/></symbol>
<symbol id="i-web" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="16" rx="2"/><path d="M3 9h18M7 6.5h.01M10 6.5h.01M8 13l-2 2 2 2M16 13l2 2-2 2M13 12l-2 6"/></symbol>
<symbol id="i-ads" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 10v4a1 1 0 0 0 1 1h2l5 4V5L7 9H5a1 1 0 0 0-1 1ZM16 9a4 4 0 0 1 0 6M18.5 6.5a7.5 7.5 0 0 1 0 11"/></symbol>
<symbol id="i-auto" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 12a8 8 0 0 1 13.7-5.7L20 8.6M20 4v4.6h-4.6M20 12a8 8 0 0 1-13.7 5.7L4 15.4M4 20v-4.6h4.6"/></symbol>
<symbol id="i-spark" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5 18 18M6 18l2.5-2.5M15.5 8.5 18 6"/></symbol>
<symbol id="i-cap" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="m2 9 10-5 10 5-10 5L2 9Z"/><path d="M6 11v5c0 1.5 2.7 3 6 3s6-1.5 6-3v-5M22 9v6"/></symbol>
</defs></svg>`;

  function init() {
    document.body.insertAdjacentHTML("afterbegin", sprite);
    const root = document.documentElement;
    const set = l => {
      root.dataset.lang = l; root.lang = l;
      document.querySelectorAll("[data-set-lang]").forEach(b => b.setAttribute("aria-pressed", b.dataset.setLang === l));
      try { localStorage.setItem("pf-lang", l); } catch (e) {}
    };
    let saved = null; try { saved = localStorage.getItem("pf-lang"); } catch (e) {}
    set(saved === "en" || saved === "th" ? saved : (root.dataset.lang === "en" ? "en" : "th"));
    document.addEventListener("click", e => {
      const b = e.target.closest("[data-set-lang]"); if (b) set(b.dataset.setLang);
      const c = e.target.closest("[data-copy]"); if (c) copy(c);
    });
  }

  function copy(btn) {
    const toast = document.querySelector(".toast");
    const say = (th, en) => { if (!toast) return; toast.innerHTML = T(L(th, en)); toast.classList.add("on"); clearTimeout(copy.t); copy.t = setTimeout(() => toast.classList.remove("on"), 2200); };
    const p = navigator.clipboard && navigator.clipboard.writeText(btn.dataset.copy);
    if (!p) return say("คัดลอกไม่ได้ กรุณาคัดลอกจากข้อความ", "Couldn't copy, please copy the text");
    p.then(() => say("คัดลอกอีเมลแล้ว", "Email copied"), () => say("คัดลอกไม่ได้ กรุณาคัดลอกจากข้อความ", "Couldn't copy, please copy the text"));
  }

  return { projects, clients, tools, edu, T, L, esc, host, icon, img, init };
})();
