/**
 * HumAi Landing Page — Main Application Scripts
 * Manages interactive simulator, dark/light theme switcher, mobile sidebar drawer,
 * pricing switch, FAQ accordions, feature tabs, and sticky elements.
 */

document.addEventListener('DOMContentLoaded', () => {
  'use strict';

  const isRTL = document.documentElement.getAttribute('dir') === 'rtl';
  const lang = document.documentElement.getAttribute('lang') || 'ar';

  // --------------------------------------------------------------------------
  // 1. Dark Mode / Light Mode Engine (Default: Dark Mode)
  // --------------------------------------------------------------------------
  const htmlRoot = document.documentElement;
  const themeButtons = document.querySelectorAll('.theme-toggle-btn');

  // Moon icon SVG for dark mode, Sun icon SVG for light mode
  const moonIcon = `
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
      <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path>
    </svg>
  `;
  const sunIcon = `
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
      <circle cx="12" cy="12" r="5"></circle>
      <line x1="12" y1="1" x2="12" y2="3"></line>
      <line x1="12" y1="21" x2="12" y2="23"></line>
      <line x1="4.22" y1="4.22" x2="5.64" y2="5.64"></line>
      <line x1="18.36" y1="18.36" x2="19.78" y2="19.78"></line>
      <line x1="1" y1="12" x2="3" y2="12"></line>
      <line x1="21" y1="12" x2="23" y2="12"></line>
      <line x1="4.22" y1="19.78" x2="5.64" y2="18.36"></line>
      <line x1="18.36" y1="5.64" x2="19.78" y2="4.22"></line>
    </svg>
  `;

  function applyTheme(theme) {
    htmlRoot.setAttribute('data-theme', theme);
    localStorage.setItem('humai_theme', theme);

    themeButtons.forEach(btn => {
      if (theme === 'dark') {
        btn.innerHTML = sunIcon;
        btn.setAttribute('title', isRTL ? 'التحويل للوضع الفاتح' : 'Switch to Light Mode');
        btn.setAttribute('aria-label', isRTL ? 'التحويل للوضع الفاتح' : 'Switch to Light Mode');
      } else {
        btn.innerHTML = moonIcon;
        btn.setAttribute('title', isRTL ? 'التحويل للوضع الليلي' : 'Switch to Dark Mode');
        btn.setAttribute('aria-label', isRTL ? 'التحويل للوضع الليلي' : 'Switch to Dark Mode');
      }
    });
  }

  // Load saved theme or default to 'dark'
  const savedTheme = localStorage.getItem('humai_theme') || 'dark';
  applyTheme(savedTheme);

  themeButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      const currentTheme = htmlRoot.getAttribute('data-theme') || 'dark';
      const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
      applyTheme(newTheme);
      if (window.HumAiAnalytics) {
        window.HumAiAnalytics.track('theme_toggled', { theme: newTheme });
      }
    });
  });

  // --------------------------------------------------------------------------
  // 2. Mobile Sidebar Drawer Toggle
  // --------------------------------------------------------------------------
  const mobileMenuBtn = document.querySelector('#mobile-menu-btn');
  const mobileDrawer = document.querySelector('#mobile-sidebar-drawer');
  const mobileBackdrop = document.querySelector('#mobile-sidebar-backdrop');
  const mobileDrawerClose = document.querySelector('#mobile-drawer-close');
  const mobileDrawerLinks = document.querySelectorAll('.mobile-drawer-link');

  function openMobileDrawer() {
    if (mobileDrawer && mobileBackdrop) {
      mobileDrawer.classList.add('active');
      mobileBackdrop.classList.add('active');
      document.body.style.overflow = 'hidden'; // prevent background scrolling
      if (window.HumAiAnalytics) {
        window.HumAiAnalytics.track('mobile_sidebar_opened');
      }
    }
  }

  function closeMobileDrawer() {
    if (mobileDrawer && mobileBackdrop) {
      mobileDrawer.classList.remove('active');
      mobileBackdrop.classList.remove('active');
      document.body.style.overflow = '';
    }
  }

  if (mobileMenuBtn) {
    mobileMenuBtn.addEventListener('click', openMobileDrawer);
  }

  if (mobileDrawerClose) {
    mobileDrawerClose.addEventListener('click', closeMobileDrawer);
  }

  if (mobileBackdrop) {
    mobileBackdrop.addEventListener('click', closeMobileDrawer);
  }

  mobileDrawerLinks.forEach(link => {
    link.addEventListener('click', closeMobileDrawer);
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && mobileDrawer && mobileDrawer.classList.contains('active')) {
      closeMobileDrawer();
    }
  });

  // --------------------------------------------------------------------------
  // 3. WhatsApp Executive Assistant Interactive Simulator
  // --------------------------------------------------------------------------
  const waScenarios = {
    attendance: {
      ar: {
        userMsg: "مين اتأخر النهارده في فرع التجمع؟",
        userTime: "09:35 ص",
        botIntro: "صباح الخير يا فندم. تم فحص الحضور الجغرافي (Geofencing) لفرع التجمع الآن:",
        botPoints: [
          "⚠️ 3 موظفين متأخرين عن موعد الشفت:",
          "• أحمد حسن — متأخر 17 دقيقة (شفت 9:00 ص)",
          "• مريم سعيد — متأخرة 12 دقيقة (شفت 9:00 ص)",
          "• عمر خالد — متأخر 8 دقائق (سجل دخول 9:08 ص)"
        ],
        botOutro: "إجمالي نسبة الحضور في الفرع حتى الآن: 91%.",
        botTime: "09:35 ص",
        hasAction: false
      },
      en: {
        userMsg: "Who is late today at the New Cairo branch?",
        userTime: "09:35 AM",
        botIntro: "Good morning. Real-time geofence attendance for New Cairo branch:",
        botPoints: [
          "⚠️ 3 employees arrived late for today's shift:",
          "• Ahmed Hassan — 17 mins late (Shift 9:00 AM)",
          "• Mariam Saeed — 12 mins late (Shift 9:00 AM)",
          "• Omar Khaled — 8 mins late (Checked in 9:08 AM)"
        ],
        botOutro: "Current branch attendance rate: 91%.",
        botTime: "09:35 AM",
        hasAction: false
      }
    },
    performance: {
      ar: {
        userMsg: "نسبة تحقيق التارجت في قسم المبيعات كام الشهر ده؟",
        userTime: "11:15 ص",
        botIntro: "تقرير أداء المبيعات حتى اليوم (اليوم 24 من الشهر):",
        botPoints: [
          "🎯 نسبة تحقيق التارجت الإجمالية: 87.4% (مستهدف 1.2M EGP — محقق 1.05M EGP)",
          "⭐ أعلى الموظفين أداءً: محمود عادل (118% من التارجت)",
          "📈 أقرب موظف للوصول: نادين سامح (94%)",
          "⚠️ 2 مندوبين تحت 70% من المستهدف الشهري"
        ],
        botOutro: "القسم في طريقه لتجاوز التارجت بـ 4% بحلول نهاية الشهر.",
        botTime: "11:15 ص",
        hasAction: false
      },
      en: {
        userMsg: "What is the sales team's target achievement rate this month?",
        userTime: "11:15 AM",
        botIntro: "Sales performance update as of today (Day 24 of cycle):",
        botPoints: [
          "🎯 Total Team Achievement: 87.4% (Target: 1.2M EGP — Achieved: 1.05M EGP)",
          "⭐ Top Performer: Mahmoud Adel (118% of quota)",
          "📈 Nearing Target: Nadine Sameh (94%)",
          "⚠️ 2 reps currently below 70% monthly milestone"
        ],
        botOutro: "Team projected to exceed target by 4% by month-end.",
        botTime: "11:15 AM",
        hasAction: false
      }
    },
    leave: {
      ar: {
        userMsg: "أحمد فاضله كام يوم إجازة؟ وهل في تعارض لو وافقتله على بكرة؟",
        userTime: "02:10 م",
        botIntro: "سجل الإجازات لـ أحمد حسن (قسم المبيعات):",
        botPoints: [
          "📅 رصيد الإجازات السنوية المتبقي: 9 أيام (استهلك 12 من 21)",
          "✅ لا يوجد تعارض في الشيفت: سارة ومحمود متواجدين غداً بنفس الفرع",
          "📋 الطلب مسجل على السيستم برقم #LV-408"
        ],
        botOutro: "هل ترغب في اعتماد الإجازة الآن؟",
        botTime: "02:10 م",
        hasAction: false
      },
      en: {
        userMsg: "How many leave days does Ahmed have left? Any shift conflicts if approved for tomorrow?",
        userTime: "02:10 PM",
        botIntro: "Leave record for Ahmed Hassan (Sales Department):",
        botPoints: [
          "📅 Remaining Annual Leave: 9 days (Used 12 of 21)",
          "✅ Zero shift conflict: Sarah & Mahmoud cover the same branch tomorrow",
          "📋 Pending request ID: #LV-408"
        ],
        botOutro: "Would you like me to approve this leave now?",
        botTime: "02:10 PM",
        hasAction: false
      }
    },
    action: {
      ar: {
        userMsg: "ضيف 500 جنيه مكافأة لمحمود عشان قفل التارجت.",
        userTime: "04:45 م",
        botIntro: "محمود عادل (مبيعات) — حقق 118% من التارجت الشهري.",
        botPoints: [
          "💰 نوع العملية: مكافأة أداء استثنائي (Bonus)",
          "💵 المبلغ: 500 جنيه مصري",
          "🔒 تأكيد الأمان: يتطلب اعتمادك كمدير تنفيذي مصرح له"
        ],
        botOutro: "هل تريد تأكيد إضافة المبلغ لمسير رواتب الشهر الحالي؟",
        botTime: "04:45 م",
        hasAction: true,
        actionBtnText: "تأكيد إضافة المكافأة الآن (Confirm)",
        actionSuccessMsg: "✅ تم بنجاح! تم قيد مكافأة 500 EGP لمحمود عادل في مسير الرواتب برقم عملية #TX-9042."
      },
      en: {
        userMsg: "Add a 500 EGP bonus for Mahmoud for hitting quota.",
        userTime: "04:45 PM",
        botIntro: "Mahmoud Adel (Sales) — Exceeded monthly target at 118%.",
        botPoints: [
          "💰 Transaction Type: Performance Bonus",
          "💵 Amount: 500 EGP",
          "🔒 Security Protocol: Verified Executive Manager Authorization"
        ],
        botOutro: "Would you like to confirm adding this bonus to the current payroll cycle?",
        botTime: "04:45 PM",
        hasAction: true,
        actionBtnText: "Confirm Bonus (Confirm)",
        actionSuccessMsg: "✅ Confirmed! 500 EGP bonus added to Mahmoud Adel's payroll record under #TX-9042."
      }
    }
  };

  const waTabButtons = document.querySelectorAll('.ai-tab-btn');
  const waChatBody = document.querySelector('#wa-interactive-body');

  function renderScenario(scenarioKey) {
    if (!waChatBody) return;
    const scenario = waScenarios[scenarioKey] ? waScenarios[scenarioKey][lang] : null;
    if (!scenario) return;

    let pointsHtml = scenario.botPoints.map(pt => `<div style="margin-block: 2px;">${pt}</div>`).join('');
    
    let actionHtml = '';
    if (scenario.hasAction) {
      actionHtml = `
        <div class="wa-action-box" id="wa-action-container">
          <div style="font-size: 0.8rem; color: #10B981; font-weight: 700;">
            ${isRTL ? 'إجراء مالي يحتاج تأكيد المالك' : 'Financial Action Requires Owner Approval'}
          </div>
          <button type="button" class="wa-action-btn" id="wa-confirm-btn">
            ${scenario.actionBtnText}
          </button>
        </div>
      `;
    }

    waChatBody.innerHTML = `
      <div class="wa-msg wa-msg-user">
        ${scenario.userMsg}
        <div class="wa-msg-time">${scenario.userTime} ✓✓</div>
      </div>
      <div class="wa-msg wa-msg-bot">
        <div>${scenario.botIntro}</div>
        <div style="margin-block: 6px; padding-inline-start: 4px; border-inline-start: 2px solid #10B981;">
          ${pointsHtml}
        </div>
        <div style="margin-top: 6px;">${scenario.botOutro}</div>
        ${actionHtml}
        <div class="wa-msg-time">${scenario.botTime}</div>
      </div>
    `;

    const confirmBtn = document.querySelector('#wa-confirm-btn');
    if (confirmBtn) {
      confirmBtn.addEventListener('click', () => {
        const actionContainer = document.querySelector('#wa-action-container');
        if (actionContainer) {
          actionContainer.innerHTML = `
            <div style="font-size: 0.85rem; color: #10B981; font-weight: 700; padding: 6px; background: rgba(16,185,129,0.15); border-radius: 6px;">
              ${scenario.actionSuccessMsg}
            </div>
          `;
          if (window.HumAiAnalytics) {
            window.HumAiAnalytics.track('ai_simulator_action_confirmed', { scenario: scenarioKey });
          }
        }
      });
    }
  }

  waTabButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      waTabButtons.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const scenarioKey = btn.getAttribute('data-scenario');
      renderScenario(scenarioKey);
      if (window.HumAiAnalytics) {
        window.HumAiAnalytics.track('ai_simulator_tab_switch', { scenario: scenarioKey });
      }
    });
  });

  // --------------------------------------------------------------------------
  // 4. Pricing Toggle (Monthly vs Annual for Starter / Growth / Scale)
  // --------------------------------------------------------------------------
  const PLAN_PRICES = {
    monthly: { starter: '600', growth: '1,200', scale: '2,000' },
    annual: { starter: '6,000', growth: '12,000', scale: '20,000' }
  };

  const pricingButtons = document.querySelectorAll('.pricing-switch-btn');
  const priceStarter = document.querySelector('#price-starter');
  const priceGrowth = document.querySelector('#price-growth');
  const priceScale = document.querySelector('#price-scale');
  const pricePeriodNodes = document.querySelectorAll('.pricing-period-label');
  const annualSloganNote = document.querySelector('#pricing-annual-note');

  function applyBillingCycle(billingCycle, trackEvent) {
    const cycle = billingCycle === 'annual' ? 'annual' : 'monthly';
    const prices = PLAN_PRICES[cycle];

    if (priceStarter) priceStarter.textContent = prices.starter;
    if (priceGrowth) priceGrowth.textContent = prices.growth;
    if (priceScale) priceScale.textContent = prices.scale;

    const periodText = cycle === 'annual'
      ? (isRTL ? 'جنيه / سنويًا' : 'EGP / year')
      : (isRTL ? 'جنيه / شهريًا' : 'EGP / month');

    pricePeriodNodes.forEach(node => {
      node.textContent = periodText;
    });

    if (annualSloganNote) {
      annualSloganNote.style.opacity = cycle === 'annual' ? '1' : '0.85';
    }

    pricingButtons.forEach(btn => {
      const isMatch = btn.getAttribute('data-billing') === cycle;
      btn.classList.toggle('active', isMatch);
      btn.setAttribute('aria-pressed', isMatch ? 'true' : 'false');
    });

    if (trackEvent && window.HumAiAnalytics) {
      if (cycle === 'annual') {
        window.HumAiAnalytics.events.selectAnnual();
      } else {
        window.HumAiAnalytics.events.selectMonthly();
      }
    }
  }

  pricingButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      const billingCycle = btn.getAttribute('data-billing');
      applyBillingCycle(billingCycle, true);
    });
  });

  // Sync initial UI with whichever toggle button is active
  const initialActiveBillingBtn = document.querySelector('.pricing-switch-btn.active');
  if (initialActiveBillingBtn) {
    applyBillingCycle(initialActiveBillingBtn.getAttribute('data-billing'), false);
  }

  // --------------------------------------------------------------------------
  // 5. Platform Feature Category Tabs (Section 7)
  // --------------------------------------------------------------------------
  const featureCategoryButtons = document.querySelectorAll('.feature-nav-btn');
  const featureCards = document.querySelectorAll('.feature-card');

  featureCategoryButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      featureCategoryButtons.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const selectedCategory = btn.getAttribute('data-category');

      featureCards.forEach(card => {
        const cardCategory = card.getAttribute('data-category');
        if (selectedCategory === 'all' || cardCategory === selectedCategory) {
          card.style.display = 'block';
        } else {
          card.style.display = 'none';
        }
      });
    });
  });

  // --------------------------------------------------------------------------
  // 6. FAQ Accordion
  // --------------------------------------------------------------------------
  const faqItems = document.querySelectorAll('.faq-item');

  faqItems.forEach(item => {
    const questionBtn = item.querySelector('.faq-question-btn');
    if (!questionBtn) return;

    questionBtn.addEventListener('click', () => {
      const isActive = item.classList.contains('active');
      
      faqItems.forEach(otherItem => {
        otherItem.classList.remove('active');
        const otherBtn = otherItem.querySelector('.faq-question-btn');
        if (otherBtn) otherBtn.setAttribute('aria-expanded', 'false');
      });

      if (!isActive) {
        item.classList.add('active');
        questionBtn.setAttribute('aria-expanded', 'true');
        const questionText = questionBtn.textContent.trim();
        if (window.HumAiAnalytics) {
          window.HumAiAnalytics.events.faqOpen(questionText);
        }
      }
    });
  });

  // --------------------------------------------------------------------------
  // 7. Mobile Sticky Bottom Action Bar Visibility
  // --------------------------------------------------------------------------
  const mobileStickyBar = document.querySelector('#mobile-sticky-bar');
  const heroSection = document.querySelector('#hero');
  const footerSection = document.querySelector('#footer');

  if (mobileStickyBar && heroSection && 'IntersectionObserver' in window) {
    const stickyObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (!entry.isIntersecting && window.innerWidth <= 768) {
          mobileStickyBar.classList.add('visible');
        } else {
          mobileStickyBar.classList.remove('visible');
        }
      });
    }, { threshold: 0.1 });

    stickyObserver.observe(heroSection);

    if (footerSection) {
      const footerObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            mobileStickyBar.classList.remove('visible');
          }
        });
      }, { threshold: 0.2 });
      footerObserver.observe(footerSection);
    }
  }

  // --------------------------------------------------------------------------
  // 8. Global CTA Event Delegation
  // --------------------------------------------------------------------------
  document.addEventListener('click', (e) => {
    const target = e.target.closest('[data-analytics-event]');
    if (!target || !window.HumAiAnalytics) return;

    const eventName = target.getAttribute('data-analytics-event');
    const location = target.getAttribute('data-analytics-location') || 'page_element';
    const plan = target.getAttribute('data-plan');

    if (eventName === 'click_start_trial') {
      window.HumAiAnalytics.events.clickStartTrial(location, plan);
      if (plan) {
        window.HumAiAnalytics.events.startSignup(plan);
      }
    } else if (eventName === 'click_demo') {
      window.HumAiAnalytics.events.clickDemo(location);
    } else if (eventName === 'click_whatsapp') {
      window.HumAiAnalytics.events.clickWhatsApp(location, plan === 'business' ? 'business_inquiry' : 'direct_inquiry', plan);
      if (plan) {
        window.HumAiAnalytics.events.startSignup(plan);
      }
    }
  });

  // --------------------------------------------------------------------------
  // 9. Initialize first simulator state
  // --------------------------------------------------------------------------
  renderScenario('attendance');
});
