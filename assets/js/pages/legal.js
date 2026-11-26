document.addEventListener('DOMContentLoaded', function () {
  var page = document.body.getAttribute('data-page');
  var C = SITE.contact, B = SITE.brand, D = SITE.doctor;
  var ch = SITE.chambers.map(function (c) { return c.area + ', ' + c.city; }).join('; ');
  var addr = SITE.chambers.map(function (c) { return c.address; });

  var DOCS = {
    terms: {
      glance: [
        'Our articles are educational and never replace an eye examination.',
        'Appointments can be changed free of charge up to 4 hours before the visit.',
        'Fees are in BDT; surgery is quoted only after examination.',
        'These terms are governed by the laws of Bangladesh, with the courts of Dhaka.'
      ],
      sections: [
        { t: 'Acceptance of terms', p: ['By using this website or booking an appointment with ' + B.name + ', you agree to these Terms & Conditions. If you do not agree, please do not use the website or book through it.', 'These terms apply to every page of this website and to appointments made online, by phone or in person.'] },
        { t: 'Use of this website', p: ['You may use this website to read about our services, find a chamber and request an appointment.'], ul: ['Give accurate details when you fill in a form.', 'Do not attempt to disrupt, copy in bulk or gain unauthorised access to the site.', 'Do not submit anything unlawful, abusive or misleading.'] },
        { t: 'Medical information disclaimer', p: ['Articles and answers on this website are for education only. They are not a diagnosis and are not a substitute for an examination by a qualified ophthalmologist.', 'If you have sudden loss of vision, severe eye pain, a chemical splash or an eye injury, go to the nearest hospital emergency department or call 999 immediately. Do not wait for an appointment.'] },
        { t: 'Appointments, rescheduling and cancellation', p: ['An appointment request is confirmed when our team replies by call or message. Please arrive 10 minutes early.'], ul: ['You may change or cancel free of charge up to 4 hours before your slot.', 'Changes within 4 hours, or missed visits, may be rebooked at the next available slot.', 'We may reschedule if the doctor is called to an emergency; you will be told as early as possible.'] },
        { t: 'Fees and payments', p: ['Consultation fees are shown in Bangladeshi Taka (BDT) for each chamber and are payable at the chamber.', 'Surgery and procedure costs are quoted in writing only after examination and tests, because the right treatment differs for every patient.'], ul: ['Accepted: cash, bKash, Nagad and major debit or credit cards.', 'A receipt is issued for every payment.'] },
        { t: 'Patient responsibilities', p: ['To help us treat you safely, please:'], ul: ['Share your full medical history, allergies and current medicines.', 'Bring previous reports, prescriptions and glasses.', 'Follow the advice, eye drops and follow-up schedule you are given.', 'Tell us promptly if your symptoms change.'] },
        { t: 'Intellectual property', p: ['All text, photographs, logos and design on this website belong to ' + B.name + ' or are used with permission. You may share links and print pages for personal use. You may not copy, sell or republish our content without written consent.'] },
        { t: 'Limitation of liability', p: ['We take care to keep this website accurate, but we do not guarantee that it is always available or free from error. To the extent allowed by law, we are not liable for loss arising from use of the website or from relying on general information published on it.', 'Nothing in these terms limits any right you have under the law in relation to the clinical care you receive.'] },
        { t: 'Governing law', p: ['These terms are governed by the laws of Bangladesh. Any dispute that cannot be settled by discussion will be subject to the courts of Dhaka.'] },
        { t: 'Changes to terms and contact', p: ['We may update these terms from time to time. The date at the top of this page shows the latest version, and continued use means you accept the update.', 'Questions about these terms can be sent to ' + C.email + ' or ' + C.phone + '.'] }
      ]
    },
    privacy: {
      glance: [
        'We collect only what we need to book and deliver your care.',
        'Your health information is kept confidential by the treating team.',
        'We use essential cookies only, with no advertising trackers.',
        'You can ask to see, correct or delete your information at any time.'
      ],
      sections: [
        { t: 'Who we are', p: [B.name + ' is the practice of ' + D.name + ', ' + D.title + ' (BMDC ' + D.bmdc + '). We see patients at ' + ch + '.', 'This policy explains how we handle personal information collected through this website and at our chambers.'] },
        { t: 'Information we collect', p: ['We collect what you choose to give us:'], ul: ['Your name, mobile number and email address.', 'Appointment details: chamber, service, date and time.', 'Health details you share in a form, by phone or during a visit.', 'Basic technical data such as browser type, used only to keep the site working.'] },
        { t: 'How we use it', p: ['We use your information to:'], ul: ['Confirm, remind and manage your appointments.', 'Provide safe and continuous clinical care.', 'Reply to your questions and requests.', 'Improve our service and meet legal and billing obligations.'] },
        { t: 'Medical confidentiality', p: ['Your health information is treated as strictly confidential. Only the doctor and staff directly involved in your care can see your records, and all of them are bound by a duty of confidentiality.'] },
        { t: 'Cookies and analytics', p: ['This website uses essential cookies and browser features only, such as remembering that a form was submitted. We do not use advertising cookies or sell data to advertisers. Embedded maps are provided by Google and may set their own cookies when loaded.'] },
        { t: 'Sharing', p: ['We do not sell or rent your information. We share it only:'], ul: ['With your consent, for example a referral or a report to your family doctor.', 'With the treating team and laboratories involved in your care.', 'When required by law, a court or a public health authority.'] },
        { t: 'Data security', p: ['Paper and digital records are kept in access-controlled systems and shared only on a need-to-know basis. No method of storage or transmission is completely secure, but we review our safeguards regularly and act quickly on any concern.'] },
        { t: 'Retention', p: ['Clinical records are kept for as long as needed for your continuing care and for the period required by Bangladeshi medical and tax rules. After that they are securely deleted or anonymised. Website enquiries that do not become appointments are removed within a reasonable time.'] },
        { t: 'Your rights', p: ['You may at any time ask us to:'], ul: ['Give you a copy of the information we hold about you.', 'Correct anything that is inaccurate or incomplete.', 'Delete your information, where the law allows.', 'Stop contacting you by phone or message.'], p2: ['Send your request to ' + C.email + '. We will respond within 14 days and may ask you to confirm your identity first.'] },
        { t: 'Children’s privacy, changes and contact', p: ['Information about a child is collected only from a parent or guardian and used only for the child’s care. This website is not directed at children to use on their own.', 'We may update this policy; the date at the top shows the latest version. For any privacy question, write to ' + C.email + ' or call ' + C.phone + '.'] }
      ]
    }
  };

  var doc = DOCS[page]; if (!doc) return;
  var $ = function (id) { return document.getElementById(id); };

  // Navigation
  var navItems = doc.sections.map(function (s, i) {
    return '<li><a href="#s' + (i + 1) + '" data-nav="s' + (i + 1) + '" class="flex min-h-[44px] items-center gap-3 rounded-lg border border-edge bg-white px-3 py-2 text-[14px] font-semibold leading-tight text-ink shadow-key-sm transition hover:bg-brand-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-600 aria-[current=true]:translate-y-0.5 aria-[current=true]:border-brand-600 aria-[current=true]:bg-brand-100 aria-[current=true]:shadow-inner"><span class="grid h-7 w-7 shrink-0 place-items-center rounded-md bg-brand-600 font-heading text-xs font-bold text-white"><span data-icon="file" class="h-4 w-4"></span></span><span>' + s.t + '</span></a></li>';
  }).join('');
  UI.render($('legal-nav'), '<ol class="space-y-2">' + navItems + '</ol>');
  $('legal-select').setAttribute('aria-label', 'Jump to section');
  $('legal-select').innerHTML = doc.sections.map(function (s, i) { return '<option value="s' + (i + 1) + '">' + s.t + '</option>'; }).join('');

  // At a glance
  UI.render($('legal-glance'),
    '<div class="rounded-2xl bg-ink p-6 text-white shadow-slab-dark sm:p-8" data-reveal="flip"><h2 class="font-heading text-2xl font-bold !text-white">At a <span class="text-sky">glance</span></h2><ul class="mt-5 grid gap-4 sm:grid-cols-2">' +
    doc.glance.map(function (g) { return '<li class="flex items-start gap-3"><span data-ui="icon-box" class="!h-9 !w-9 shrink-0"><span data-icon="check" class="h-4 w-4"></span></span><span class="pt-1 text-[15px] leading-relaxed text-slate-100">' + g + '</span></li>'; }).join('') + '</ul></div>');

  // Sheet
  UI.render($('legal-sheet'), doc.sections.map(function (s, i) {
    var h = '<section id="s' + (i + 1) + '" class="scroll-mt-28" data-reveal="up"><div class="flex items-center gap-4"><span class="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-brand-600 font-heading text-lg font-bold text-white shadow-key-sm"><span data-icon="file" class="h-6 w-6"></span></span><h2 class="font-heading text-xl font-bold text-ink sm:text-2xl">' + s.t + '</h2></div><div class="mt-4 space-y-3 text-[16px] leading-7 sm:pl-16">';
    s.p.forEach(function (t) { h += '<p>' + t + '</p>'; });
    if (s.ul) h += '<ul class="space-y-2">' + s.ul.map(function (li) { return '<li class="flex items-start gap-3"><span class="mt-2.5 h-2 w-2 shrink-0 rotate-45 bg-brand-600"></span><span>' + li + '</span></li>'; }).join('') + '</ul>';
    if (s.p2) s.p2.forEach(function (t) { h += '<p>' + t + '</p>'; });
    return h + '</div></section>';
  }).join(''));

  // Questions + print
  UI.render($('legal-end'),
    '<div data-ui="slab" class="flex flex-col gap-6 p-6 sm:p-8 md:flex-row md:items-center md:justify-between" data-reveal="flip"><div><h2 class="font-heading text-2xl font-bold">Questions?</h2><p class="mt-2 max-w-md opacity-80">Our team is happy to explain any part of this page.</p><ul class="mt-4 space-y-2 text-[15px] font-semibold"><li class="flex items-center gap-2"><span data-icon="mail" class="h-4 w-4 text-brand-600"></span><a class="underline decoration-brand-200 underline-offset-4" href="mailto:' + C.email + '">' + C.email + '</a></li><li class="flex items-center gap-2"><span data-icon="phone" class="h-4 w-4 text-brand-600"></span><a class="underline decoration-brand-200 underline-offset-4" href="' + C.phoneHref + '">' + C.phone + '</a></li></ul></div><div class="flex flex-wrap gap-3"><a href="contact.html" data-ui="btn">Contact us</a><button type="button" id="legal-print" data-ui="btn-outline"><span data-icon="file" class="h-4 w-4"></span>Print this page</button></div></div>');
  $('legal-print').addEventListener('click', function () { window.print(); });

  // Interaction
  var reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  function go(id) {
    var t = $(id); if (!t) return;
    t.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' });
    setActive(id);
  }
  function setActive(id) {
    document.querySelectorAll('[data-nav]').forEach(function (a) { if (a.dataset.nav === id) a.setAttribute('aria-current', 'true'); else a.removeAttribute('aria-current'); });
    $('legal-select').value = id;
  }
  document.querySelectorAll('[data-nav]').forEach(function (a) {
    a.addEventListener('click', function (e) { e.preventDefault(); go(a.dataset.nav); });
  });
  $('legal-select').addEventListener('change', function (e) { go(e.target.value); });
  setActive('s1');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (en) { if (en.isIntersecting) setActive(en.target.id); });
    }, { rootMargin: '-20% 0px -65% 0px' });
    doc.sections.forEach(function (s, i) { var el = $('s' + (i + 1)); if (el) io.observe(el); });
  }
});
