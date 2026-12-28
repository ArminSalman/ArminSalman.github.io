(() => {
  const translations = new Map([
    ["Müşteriler masadaki QR kodu okutarak sipariş verir veya garson çağırır. Windows uygulaması siparişleri mutfağa iletir ve masalara garson atar. Garsonlar Android uygulamasında bildirim alır, siparişleri onaylar ve servisi takip eder.","Guests scan a QR code at their table to order or call a waiter. The Windows app sends orders to the kitchen and assigns waiters to tables. Waiters receive notifications, approve orders and track service in the Android app."],
    ["Üç kişilik ekibimizle Raspberry Pi 5 ve OpenCV kullanarak yüzleri takip eden bir sistem geliştirdik. Arduino iki servo motoru kontrol ediyor. Tek yüzle yaptığımız 100 denemede yüzü görüntünün merkezine alma başarısı %91, ortalama gecikme 87 ms oldu.","Our three-person team built a face tracking system using a Raspberry Pi 5 and OpenCV. An Arduino controls two servo motors. In 100 single-face trials, the system centered the face in 91% of cases with an average latency of 87 ms."],
    ["İçeriğe geç","Skip to content"],
    ["Ana menü","Main navigation"],
    ["Armin Salman ana sayfa","Armin Salman home"],
    ["Projeler","Projects"],
    ["Deneyim","Experience"],
    ["Hakkımda","About"],
    ["Seçili projeler","Selected projects"],
    ["Tüm depolar ↗","All repositories ↗"],
    ["Beş aşamalı işlemci hattını döngü bazında simüle eden; hazard detection ve data forwarding içeren Python projesi.","A cycle-accurate five-stage processor pipeline simulator in Python, featuring hazard detection and data forwarding."],
    ["Karar verme sürecine yardımcı olmak için geliştirilen bir mobil uygulama.","A mobile application developed to help people make decisions."],
    ["Mobil uygulama","Mobile application"],
    ["Az adımlı difüzyon modellerinde görsel çeşitlilik kaybını ve değerlendirme metriklerinin bu kayba duyarlılığını araştıran capstone projesi. Yerel RTX 3070 Ti GPU’da altı deney ayarında 3.240 pilot görüntü üretildi ve deney planına göre doğrulandı. 300 istem ve 48.600 görüntülük ana deney planlandı; ana sonuçlar henüz tamamlanmadı.","A capstone project investigating visual diversity loss in few-step diffusion models and the sensitivity of evaluation metrics. Across six experimental settings, 3,240 pilot images were generated on a local RTX 3070 Ti GPU and validated against the experiment plan. The main study is scoped to 300 prompts and 48,600 images; results are pending."],
    ["Round 2 sonuçları ↗","Round 2 results ↗"],
    ["Flutter ile geliştirilen mobil uygulama projesi.","A mobile application project built with Flutter."],
    ["Kaynak kodu ↗","Source code ↗"],
    ["LinkedIn profilim ↗","My LinkedIn profile ↗"],
    ["Haziran — Ağustos 2026","June — August 2026"],
    ["Haziran — Temmuz 2025","June — July 2025"],
    ["Ankara, Türkiye · Ofiste","Ankara, Türkiye · On-site"],
    ["Yazılım geliştirme stajı.","Software development internship."],
    ["LinkedIn profilinde belirtilen yetenekler","Skills listed on LinkedIn"],
    ["Gömülü görüntü yazılımı alanında staj; görüntü işleme ve makine öğrenimi odaklı deneyim.","An embedded vision software internship focused on image processing and machine learning."],
    ["Gömülü sistemler","Embedded systems"],
    ["Görüntü işleme","Image processing"],
    ["Makine öğrenimi","Machine learning"],
    ["Merhaba, ben Armin.","Hi, I'm Armin."],
    ["Abdullah Gül Üniversitesi’nde Bilgisayar Mühendisliği öğrencisiyim. Gömülü sistemler ve yapay zekâya ilgi duyuyor; mobil uygulamalardan bilgisayar mimarisine uzanan projelerle öğrenmeye devam ediyorum.","I'm a Computer Engineering student at Abdullah Gül University. I'm interested in embedded systems and artificial intelligence, and continue learning through projects spanning mobile applications and computer architecture."],
    ["Yapay zekâ","Artificial intelligence"],
    ["Projelerimin kaynak kodlarını incelemek ve yeni çalışmalarımı takip etmek için GitHub profilime göz atabilirsin.","Visit my GitHub profile to explore the source code of my projects and follow my latest work."],
    ["Başa dön ↑","Back to top ↑"],
    ["Türkçe CV (yeni sekmede)","English CV (opens in a new tab)"],
    ["Temsili görsel","Illustrative image"],
    ["İki eksenli yüz takip sistemi","Two-axis face tracking system"],
    ["%91","91%"],
    ["Restoran ve kafe yönetimi","Restaurant and café management"],
    ["İletişim","Contact"],
    ["Bilgisayar Mühendisliği Öğrencisi","Computer Engineering Student"],
    ["Abdullah Gül Üniversitesi","Abdullah Gül University"],
    ["Gömülü sistemler, yapay zekâ ve mobil uygulamalar üzerine çalışıyorum.","I work on embedded systems, artificial intelligence and mobile applications."],
    ["Beş aşamalı işlemci simülatörü","Five-stage processor simulator"],
    ["Tüm projeler","All projects"]
  ]);
  const cv = document.querySelector('#cv');
  const trCV = cv.href;
  const languageButtons = [...document.querySelectorAll('[data-language]')];
  const nodes = [];
  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, {
    acceptNode: node => node.parentElement.closest('script,style,select') ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT
  });
  while (walker.nextNode()) {
    const node = walker.currentNode;
    const original = node.nodeValue;
    const key = original.trim();
    if (translations.has(key)) nodes.push({node, original, english: original.replace(key, translations.get(key))});
  }
  const labels = [...document.querySelectorAll('[aria-label], [alt]')].map(element => ({
    element, attr: element.hasAttribute('alt') ? 'alt' : 'aria-label',
    original: element.getAttribute('alt') ?? element.getAttribute('aria-label')
  })).filter(item => translations.has(item.original));
  const description = document.querySelector('meta[name="description"]');
  const turkishDescription = description.content;
  function setLanguage(language) {
    const english = language === 'en';
    document.documentElement.lang = english ? 'en' : 'tr';
    document.querySelector('.cv').href = cv.href = english ? 'https://drive.google.com/file/d/1hPHYrCuYICve06drMnrCih3qQpDyFW90/view?usp=sharing' : trCV;
    document.title = english ? 'Armin Salman — Portfolio' : 'Armin Salman — Portfolyo';
    description.content = english ? 'Armin Salman — embedded systems, artificial intelligence, mobile applications, and computer architecture. Projects and internship experience.' : turkishDescription;
    nodes.forEach(item => { item.node.nodeValue = english ? item.english : item.original; });
    labels.forEach(item => item.element.setAttribute(item.attr, english ? translations.get(item.original) : item.original));
    languageButtons.forEach(button => button.setAttribute('aria-pressed', String(button.dataset.language === (english ? 'en' : 'tr'))));
    try { localStorage.setItem('portfolio-language', english ? 'en' : 'tr'); } catch {}
  }
  languageButtons.forEach(button => button.addEventListener('click', () => setLanguage(button.dataset.language)));
  let initialLanguage = 'tr';
  try { if (localStorage.getItem('portfolio-language') === 'en') initialLanguage = 'en'; } catch {}
  setLanguage(initialLanguage);

  const links = [...document.querySelectorAll('nav a')];
  function activeSection() {
    const active = links.filter(a => document.querySelector(a.hash).getBoundingClientRect().top <= innerHeight * .4).pop() || links[0];
    links.forEach(a => a === active ? a.setAttribute('aria-current','location') : a.removeAttribute('aria-current'));
  }
  addEventListener('scroll', activeSection, {passive:true});
  addEventListener('resize', activeSection);
  activeSection();
})();
