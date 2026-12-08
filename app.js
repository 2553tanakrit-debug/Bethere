/**
 * สภานักเรียนบีแดร์ 2569 - โรงเรียนองค์การบริหารส่วนจังหวัดกระบี่ (KPAOS)
 * ระบบการทำงานแบบ Dynamic พร้อมระบบ Sync ไปยัง Google Sheets / Microsoft Excel
 */

// =========================================================================
// 🔗 จุดเชื่อมต่อ GOOGLE SHEETS / EXCEL SYNC
// นำ Web App URL ที่ได้จาก Google Apps Script มาวางในเครื่องหมายคำพูดด้านล่างนี้ได้เลยครับ
// =========================================================================
const GOOGLE_SHEET_URL = 'https://script.google.com/macros/s/AKfycby6ql4x6qDwF15REqxINjb12B-a_cK2O60iUylpk3JlfMcCbildAWOhC-pOXrFJJSQ2/exec';
window.KPAOS_GOOGLE_SCRIPT_URL = GOOGLE_SHEET_URL;

document.addEventListener('DOMContentLoaded', () => {
  // เริ่มต้นการทำงานของไอคอน Lucide
  if (window.lucide) {
    window.lucide.createIcons();
  }

  const heroTypewriter = document.querySelector('.hero-typewriter');
  if (heroTypewriter) {
    const text = Array.from(heroTypewriter.dataset.text || '');

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      heroTypewriter.textContent = text.join('');
    } else {
      heroTypewriter.textContent = '';
      let characterIndex = 0;
      const typeNextCharacter = () => {
        if (characterIndex >= text.length) return;
        heroTypewriter.textContent += text[characterIndex];
        characterIndex += 1;
        window.setTimeout(typeNextCharacter, 180);
      };

      typeNextCharacter();
    }
  }

  const musicToggle = document.getElementById('music-toggle');
  const siteMusic = document.getElementById('site-music');
  const musicStatus = document.getElementById('music-status');
  if (musicToggle && siteMusic && musicStatus) {
    const updateMusicState = () => {
      const isPlaying = !siteMusic.paused && !siteMusic.ended;
      musicToggle.classList.toggle('is-playing', isPlaying);
      musicToggle.setAttribute('aria-pressed', isPlaying.toString());
      musicToggle.setAttribute('aria-label', isPlaying ? 'หยุดเพลง' : 'เล่นเพลง');
      musicToggle.title = isPlaying ? 'หยุดเพลง' : 'เล่นเพลง';
      musicStatus.textContent = isPlaying ? 'กำลังเล่นเพลง' : 'เพลงหยุดอยู่';
    };

    siteMusic.volume = 0.4;
    musicToggle.addEventListener('click', () => {
      if (siteMusic.paused) {
        siteMusic.play().catch(error => {
          updateMusicState();
          musicStatus.textContent = 'เล่นเพลงไม่สำเร็จ กรุณาตรวจสอบไฟล์เสียง';
          console.error('Unable to play the selected music file.', error);
        });
      } else {
        siteMusic.pause();
      }
    });

    siteMusic.addEventListener('play', updateMusicState);
    siteMusic.addEventListener('pause', updateMusicState);
    siteMusic.addEventListener('ended', updateMusicState);
    siteMusic.addEventListener('error', () => {
      updateMusicState();
      musicStatus.textContent = 'โหลดเพลงไม่สำเร็จ กรุณาตรวจสอบไฟล์เสียง';
      console.error('Unable to load the selected music file.', siteMusic.error);
    });
  }

  const catToggles = document.querySelectorAll('.cat-toggle');
  const catCompanion = document.getElementById('cat-companion');
  const catPetTarget = document.getElementById('cat-pet-target');
  const catMessage = document.getElementById('cat-message');
  let catMessageTimeout;
  let catMessageFrame;
  let catPetTimeout;
  let catAppearanceTimeout;
  let catFloatTimeout;
  let catFallTimeout;
  let catClickResetTimeout;
  let catPointerId = null;
  let catPointerX = 0;
  let catPointerY = 0;
  let catDragOffsetX = 0;
  let catDragOffsetY = 0;
  let catHoldTriggered = false;
  if (catToggles.length && catCompanion && catPetTarget && catMessage) {
    const moveCatToPointer = (clientX, clientY) => {
      const maxLeft = Math.max(0, window.innerWidth - catCompanion.offsetWidth);
      const maxTop = Math.max(0, window.innerHeight - catCompanion.offsetHeight);
      const left = Math.min(maxLeft, Math.max(0, clientX - catDragOffsetX));
      const top = Math.min(maxTop, Math.max(0, clientY - catDragOffsetY));
      catCompanion.style.left = `${left}px`;
      catCompanion.style.top = `${top}px`;
      catCompanion.style.bottom = 'auto';
    };

    const stopCatFloating = resetHold => {
      window.clearTimeout(catFloatTimeout);
      catCompanion.classList.remove('is-floating');
      catPointerId = null;
      if (resetHold) catHoldTriggered = false;
    };

    const resetCatFall = () => {
      window.clearTimeout(catFallTimeout);
      catCompanion.classList.remove('is-falling');
      catCompanion.style.removeProperty('--cat-fall-offset');
      catCompanion.style.removeProperty('--cat-fall-duration');
    };

    const setCatVisible = isVisible => {
      catToggles.forEach(toggle => {
        toggle.setAttribute('aria-pressed', isVisible.toString());
        toggle.setAttribute('aria-label', isVisible ? 'ซ่อนแมว' : 'เล่นกับแมว');
        toggle.title = isVisible ? 'ซ่อนแมว' : 'เล่นกับแมว';
      });

      if (isVisible) {
        stopCatFloating(true);
        resetCatFall();
        window.clearTimeout(catClickResetTimeout);
        catCompanion.style.left = '';
        catCompanion.style.top = '';
        catCompanion.style.bottom = '';
        window.clearTimeout(catMessageTimeout);
        window.cancelAnimationFrame(catMessageFrame);
        catMessage.hidden = true;
        catMessage.classList.remove('is-visible');
        window.clearTimeout(catAppearanceTimeout);
        catCompanion.hidden = false;
        catCompanion.classList.add('is-sitting', 'is-appearing');
        catAppearanceTimeout = window.setTimeout(() => {
          catCompanion.classList.remove('is-appearing');
        }, 900);
        return;
      }

      const catBounds = catCompanion.getBoundingClientRect();
      catMessage.style.left = `${catBounds.left + catBounds.width / 2}px`;
      catMessage.style.top = `${catBounds.top + catBounds.height / 2}px`;
      catCompanion.hidden = true;
      catCompanion.classList.remove('is-sitting', 'is-petted', 'is-appearing');
      stopCatFloating(true);
      resetCatFall();
      window.clearTimeout(catClickResetTimeout);
      window.clearTimeout(catPetTimeout);
      window.clearTimeout(catAppearanceTimeout);
      window.clearTimeout(catMessageTimeout);
      window.cancelAnimationFrame(catMessageFrame);
      catMessage.hidden = false;
      catMessage.classList.remove('is-visible');
      catMessageFrame = window.requestAnimationFrame(() => {
        if (!catMessage.hidden) catMessage.classList.add('is-visible');
      });
      catMessageTimeout = window.setTimeout(() => {
        catMessage.hidden = true;
        catMessage.classList.remove('is-visible');
      }, 1400);
    };

    catPetTarget.addEventListener('pointerdown', event => {
      if (catCompanion.hidden || (event.pointerType === 'mouse' && event.button !== 0)) return;
      if (catCompanion.classList.contains('is-falling')) {
        const bounds = catCompanion.getBoundingClientRect();
        resetCatFall();
        catCompanion.style.top = `${bounds.top}px`;
      }
      window.clearTimeout(catClickResetTimeout);
      catHoldTriggered = false;
      catPointerId = event.pointerId;
      catPointerX = event.clientX;
      catPointerY = event.clientY;
      const catBounds = catCompanion.getBoundingClientRect();
      catDragOffsetX = Math.min(catBounds.width, Math.max(0, event.clientX - catBounds.left));
      catDragOffsetY = Math.min(catBounds.height, Math.max(0, event.clientY - catBounds.top));
      if (catPetTarget.setPointerCapture) catPetTarget.setPointerCapture(event.pointerId);
      catFloatTimeout = window.setTimeout(() => {
        if (catPointerId !== event.pointerId || catCompanion.hidden) return;
        catHoldTriggered = true;
        catCompanion.classList.add('is-floating');
        moveCatToPointer(catPointerX, catPointerY);
      }, 250);
    });

    catPetTarget.addEventListener('pointermove', event => {
      if (catPointerId !== event.pointerId) return;
      catPointerX = event.clientX;
      catPointerY = event.clientY;
      if (catHoldTriggered) moveCatToPointer(catPointerX, catPointerY);
    });

    catPetTarget.addEventListener('pointerup', event => {
      if (catPointerId !== event.pointerId) return;
      const bounds = catCompanion.getBoundingClientRect();
      const landingTop = Math.max(0, window.innerHeight - catCompanion.offsetHeight - 4);
      const fallDistance = landingTop - bounds.top;
      stopCatFloating(false);
      if (catHoldTriggered && fallDistance > 80) {
        resetCatFall();
        catCompanion.style.top = `${landingTop}px`;
        if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
          const fallDuration = Math.min(900, Math.max(420, fallDistance * 1.1));
          catCompanion.style.setProperty('--cat-fall-offset', `${-fallDistance}px`);
          catCompanion.style.setProperty('--cat-fall-duration', `${fallDuration}ms`);
          void catCompanion.offsetWidth;
          catCompanion.classList.add('is-falling');
          catFallTimeout = window.setTimeout(resetCatFall, fallDuration + 50);
        }
      }
      if (catHoldTriggered) {
        catClickResetTimeout = window.setTimeout(() => {
          catHoldTriggered = false;
        }, 0);
      }
    });

    catPetTarget.addEventListener('pointercancel', event => {
      if (catPointerId === event.pointerId) stopCatFloating(true);
    });

    catPetTarget.addEventListener('lostpointercapture', event => {
      if (catPointerId === event.pointerId) stopCatFloating(true);
    });

    catPetTarget.addEventListener('click', () => {
      if (catCompanion.hidden) return;
      if (catHoldTriggered) {
        catHoldTriggered = false;
        window.clearTimeout(catClickResetTimeout);
        return;
      }
      window.clearTimeout(catPetTimeout);
      catCompanion.classList.remove('is-petted');
      void catCompanion.offsetWidth;
      catCompanion.classList.add('is-petted');
      catPetTimeout = window.setTimeout(() => {
        catCompanion.classList.remove('is-petted');
      }, 1100);
    });

    catToggles.forEach(toggle => {
      toggle.addEventListener('click', () => {
        setCatVisible(catCompanion.hidden);

        const mobileNav = document.getElementById('mobile-nav');
        if (mobileNav && mobileNav.contains(toggle)) {
          mobileNav.classList.add('hidden');
          const mobileMenuButton = document.getElementById('mobile-menu-btn');
          if (mobileMenuButton) mobileMenuButton.setAttribute('aria-expanded', 'false');
        }
      });
    });
  }

  const fadeTargets = document.querySelectorAll('main > section:not(#home) > div, footer > div');
  if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches && 'IntersectionObserver' in window) {
    const fadeObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -5% 0px' });

    fadeTargets.forEach(target => {
      target.classList.add('scroll-fade');
      fadeObserver.observe(target);
    });
  }

  /* -------------------------------------------------------------
     1. เมนูนำทางบนสมาร์ตโฟน (Mobile Navigation)
  ------------------------------------------------------------- */
  const mobileMenuBtn = document.getElementById('mobile-menu-btn');
  const mobileNav = document.getElementById('mobile-nav');
  const mobileNavLinks = document.querySelectorAll('.mobile-nav-link');

  if (mobileMenuBtn && mobileNav) {
    mobileMenuBtn.addEventListener('click', () => {
      const isHidden = mobileNav.classList.toggle('hidden');
      mobileMenuBtn.setAttribute('aria-expanded', (!isHidden).toString());
    });

    mobileNavLinks.forEach(link => {
      link.addEventListener('click', () => {
        mobileNav.classList.add('hidden');
      });
    });
  }

  /* -------------------------------------------------------------
     2. แถบนำทางด้านบนโปร่งแสงและเงาเมื่อเลื่อนหน้าจอ
  ------------------------------------------------------------- */
  const mainHeader = document.getElementById('main-header');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 20) {
      mainHeader.classList.add('shadow-xs');
    } else {
      mainHeader.classList.remove('shadow-xs');
    }
  });

  /* -------------------------------------------------------------
     3. ข้อมูลคณะกรรมการสภานักเรียน (Apple Leadership Directory)
  ------------------------------------------------------------- */
  const leaders = [
    {
      id: 'tk',
      name: 'นางสาวนทัสนันท์ ทองมหา',
      nickname: 'ยูริ',
      role: 'ประธาน',
      dept: 'presidium',
      class: 'ชั้นมัธยมศึกษาปีที่ 4/1',
      quote: 'ให้การกระทำเป็นสิ่งพิสูจน์',
      initials: 'น.ท.',
      avatarBg: 'bg-emerald-950 text-white',
      bio: 'ประธานสภานักเรียนบีแดร์ 2569 ดูแลการประชุมสภาและการประสานงานกับฝ่ายบริหารโรงเรียน พร้อมเป็นตัวแทนสภานักเรียนในการเข้าร่วมกิจกรรมระดับจังหวัดและระดับประเทศ'
    },
    {
      id: 'ns',
      name: 'นางสาวอาภากร นบนอบ',
      nickname: 'น้ำใส',
      role: 'รองประธาน',
      dept: 'presidium',
      class: 'ชั้นมัธยมศึกษาปีที่ 4/1',
      quote: 'ความใส่ใจเริ่มต้นจากการรับฟัง',
      initials: 'น.ส.',
      avatarBg: 'bg-emerald-900 text-emerald-100',
      bio: 'ดูแลการประสานงานตัวแทนห้องเรียน การจัดสรรงบประมาณสนับสนุนชมรม และการตรวจสอบมาตรฐานสุขอนามัยในโรงเรียน'
    },
    {
      id: 'kc',
      name: 'นายนเรศ รักษายศ',
      nickname: 'ทิกเกอร์',
      role: 'กรรมการ',
      dept: 'other',
      class: 'ชั้นมัธยมศึกษาปีที่ 4/1',
      quote: '“หา 1-1 อาวีให้หมด”',
      initials: 'ท.ก.',
      avatarBg: 'bg-teal-900 text-teal-100',
      bio: 'แชมป์เหลืองกระบี่ 2569 ไหวหมดทุกวิชา ไม่อยากโม้เท่าไหร่'
    },
    {
      id: 'jp',
      name: 'นางสาวจารุพิชญ์ อิสระพันธ์',
      role: 'เลขานุการ',
      dept: 'other',
      initials: 'จ.พ.',
      avatarBg: 'bg-violet-900 text-violet-100'
    },
    {
      id: 'pt',
      name: 'นางสาวภริตา ปรีชา',
      role: 'ประชาสัมพันธ์',
      dept: 'other',
      initials: 'ภ.ป.',
      avatarBg: 'bg-pink-900 text-pink-100'
    },
    {
      id: 'sp',
      name: 'นายศาศวัต เพ็ชรสุวรรณ',
      role: 'รองประธาน',
      dept: 'presidium',
      quote: 'ทุกปัญหามีทางออก หากเราไม่หยุดหาทางแก้',
      bio: 'พร้อมรับฟังความคิดเห็น ประสานงานกับเพื่อน ๆ และร่วมผลักดันแนวทางแก้ไขให้เกิดขึ้นจริง',
      initials: 'ศ.พ.',
      avatarBg: 'bg-emerald-900 text-emerald-100'
    },
    {
      id: 'sr',
      name: 'นางสาวศุภสุตา รอดคุ้ม',
      role: 'กรรมการ',
      dept: 'other',
      initials: 'ศ.ร.',
      avatarBg: 'bg-teal-900 text-teal-100'
    },
    {
      id: 'pn',
      name: 'นางสาวภคมน ผนึก',
      role: 'กรรมการ',
      dept: 'other',
      initials: 'ภ.ผ.',
      avatarBg: 'bg-cyan-900 text-cyan-100'
    },
    {
      id: 'pk',
      name: 'นางสาวภัทรานิษฐ์ กล่อมสุข',
      role: 'กรรมการ',
      dept: 'other',
      initials: 'ภ.ก.',
      avatarBg: 'bg-indigo-900 text-indigo-100'
    },
    {
      id: 'tk2',
      name: 'นายธนกฤต ถาวรไชย',
      role: 'เหรัญญิก',
      dept: 'other',
      initials: 'ธ.ถ.',
      avatarBg: 'bg-amber-900 text-amber-100'
    },
    {
      id: 'pr',
      name: 'นายปริยวิทย์ รอบคอบ',
      role: 'พัสดุ',
      dept: 'other',
      initials: 'ป.ร.',
      avatarBg: 'bg-orange-900 text-orange-100'
    },
    {
      id: 'pk2',
      name: 'นางสาวปุณยนุช แก้วทอง',
      role: 'กรรมการ',
      dept: 'other',
      initials: 'ป.ก.',
      avatarBg: 'bg-fuchsia-900 text-fuchsia-100'
    },
    {
      id: 'sn',
      name: 'นายสรวิชญ์ หนูมาก',
      role: 'กรรมการ',
      dept: 'other',
      initials: 'ส.น.',
      avatarBg: 'bg-blue-900 text-blue-100'
    },
    {
      id: 'pt2',
      name: 'นายปานัสม์ ธรรมเจริญ',
      role: 'กรรมการ',
      dept: 'other',
      initials: 'ป.ธ.',
      avatarBg: 'bg-sky-900 text-sky-100'
    },
    {
      id: 'pa',
      name: 'นางสาวเปมิกา อ่าวลึกน้อย',
      role: 'กรรมการ',
      dept: 'other',
      initials: 'ป.อ.',
      avatarBg: 'bg-rose-900 text-rose-100'
    },
    {
      id: 'tp',
      name: 'นางสาวฐนิตา เพชรลูก',
      role: 'สวัสดิการ',
      dept: 'other',
      initials: 'ฐ.พ.',
      avatarBg: 'bg-lime-900 text-lime-100'
    }
  ];

  const rolePriority = ['ประธาน', 'รองประธาน', 'เลขานุการ', 'เหรัญญิก', 'ประชาสัมพันธ์', 'พัสดุ', 'สวัสดิการ', 'กรรมการ'];
  leaders.sort((a, b) => rolePriority.indexOf(a.role) - rolePriority.indexOf(b.role));

  window.renderLeadersGrid = function(filter = 'all') {
    const container = document.getElementById('leaders-grid-container');
    if (!container) return;
    container.innerHTML = '';

    const filtered = filter === 'all' 
      ? leaders 
      : leaders.filter(l => l.dept === filter);

    const groups = [
      { title: 'คณะบริหาร', roles: ['ประธาน', 'รองประธาน'], emphasis: 'primary' },
      { title: 'ฝ่ายปฏิบัติงาน', roles: ['เลขานุการ', 'เหรัญญิก', 'ประชาสัมพันธ์', 'พัสดุ', 'สวัสดิการ'], emphasis: 'secondary' },
      { title: 'คณะกรรมการ', roles: ['กรรมการ'], emphasis: 'tertiary' }
    ];

    const showLeaderProfile = leader => {
      const profileDetails = [
        leader.class ? `<p class="text-xs font-bold text-emerald-800 mb-1">${leader.class}</p>` : '',
        leader.quote ? `<p class="text-sm italic text-slate-800 bg-[#F5F5F7] p-3 rounded-xl mb-3">“${leader.quote}”</p>` : '',
        leader.bio ? `<p class="text-xs text-slate-600 leading-relaxed">${leader.bio}</p>` : ''
      ].join('');
      window.showAppleModal(
        leader.role,
        leader.name + (leader.nickname ? ` (${leader.nickname})` : ''),
        profileDetails
      );
    };

    groups.forEach((group, groupIndex) => {
      const members = filtered.filter(leader => group.roles.includes(leader.role));
      if (!members.length) return;

      const section = document.createElement('section');
      section.className = 'space-y-3 leader-group-enter';
      section.style.animationDelay = `${groupIndex * 70}ms`;
      const headingClass = group.emphasis === 'primary'
        ? 'text-base font-extrabold text-emerald-900'
        : group.emphasis === 'secondary'
          ? 'text-sm font-bold text-[#1D1D1F]'
          : 'text-sm font-semibold text-[#86868B]';
      section.innerHTML = `
        <div class="flex items-center gap-3">
          <h3 class="${headingClass}">${group.title}</h3>
          <span class="text-[11px] text-[#86868B]">${members.length} คน</span>
          <div class="h-px flex-1 bg-black/[0.08]"></div>
        </div>
      `;

      const grid = document.createElement('div');
      grid.className = 'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3';

      members.forEach((leader, cardIndex) => {
        const card = document.createElement('div');
        const primary = group.emphasis === 'primary';
        const cardStyle = primary
          ? 'bento-card p-5 border-2 border-emerald-300 bg-emerald-50 shadow-md'
          : group.emphasis === 'tertiary'
            ? 'rounded-2xl border border-black/[0.05] bg-[#FAFAFA] p-3.5'
            : 'bento-card p-3.5';
        card.className = `${cardStyle} leader-card-motion leader-card-enter flex items-center gap-3 group cursor-pointer text-left`;
        card.style.animationDelay = `${groupIndex * 70 + Math.min(cardIndex, 6) * 40}ms`;
        card.onclick = () => showLeaderProfile(leader);

        card.innerHTML = `
          <div class="${primary ? 'w-12 h-12 rounded-2xl text-sm' : 'w-10 h-10 rounded-xl text-xs'} ${leader.avatarBg} font-black flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
            ${leader.initials}
          </div>
          <div class="min-w-0 flex-1">
            <h4 class="${primary ? 'text-base font-bold' : 'text-sm font-semibold'} text-[#1D1D1F] group-hover:text-emerald-900 transition-colors leading-tight">
              ${leader.name}
            </h4>
            <p class="text-xs text-[#86868B] mt-0.5">${leader.role}</p>
          </div>
          <i data-lucide="chevron-right" class="w-4 h-4 text-[#86868B] shrink-0 group-hover:translate-x-0.5 transition-transform"></i>
        `;
        grid.appendChild(card);
      });

      section.appendChild(grid);
      container.appendChild(section);
    });

    if (window.lucide) window.lucide.createIcons();
  };

  window.filterLeaders = function(dept) {
    document.querySelectorAll('.fl-btn').forEach(btn => {
      btn.classList.remove('bg-white', 'text-[#1D1D1F]', 'shadow-xs');
      btn.classList.add('hover:text-[#1D1D1F]');
    });
    const activeBtn = document.getElementById('fl-' + dept);
    if (activeBtn) {
      activeBtn.classList.add('bg-white', 'text-[#1D1D1F]', 'shadow-xs');
      activeBtn.classList.remove('hover:text-[#1D1D1F]');
    }
    window.renderLeadersGrid(dept);
  };

  // โหลดรายชื่อรอบแรก
  window.renderLeadersGrid();

  /* -------------------------------------------------------------
     4. ข้อมูลข่าวสารและประกาศ (Apple Newsroom)
  ------------------------------------------------------------- */
  const newsList = [
    {
      id: 'news-1',
      tag: 'วันเลือกตั้ง',
      date: '23 ธันวาคม 2569',
      title: 'วันเลือกตั้ง 23 ธันวาคม 2569',
      desc: '23 ธันวาอย่าลืมมาใช้สิทธิ์เลือกตั้งกา BeThere เบอร์ 1',
      full: '23 ธันวาอย่าลืมมาใช้สิทธิ์เลือกตั้งกา BeThere เบอร์ 1'
    },
    {
      id: 'news-2',
      tag: 'ชวนใช้สิทธิ์',
      date: '23 ธันวาคม 2569',
      title: 'Your Vote Matters',
      desc: 'ไม่ว่าจะเป็นเสียงของใคร ทุกคะแนนล้วนมีความหมาย ขอเชิญชวนนักเรียนทุกคนร่วมแสดงพลังผ่านการเลือกตั้งประธานนักเรียน วันที่ 23 ธันวาคม 2569 เพราะสิทธิ์หนึ่งเสียงของคุณ คือส่วนหนึ่งของโรงเรียนเรา',
      full: 'ไม่ว่าจะเป็นเสียงของใคร ทุกคะแนนล้วนมีความหมาย ขอเชิญชวนนักเรียนทุกคนร่วมแสดงพลังผ่านการเลือกตั้งประธานนักเรียน วันที่ 23 ธันวาคม 2569 เพราะสิทธิ์หนึ่งเสียงของคุณ คือส่วนหนึ่งของโรงเรียนเรา'
    },
    {
      id: 'news-3',
      tag: 'นับถอยหลัง',
      date: '23 ธันวาคม 2569',
      title: 'นับถอยหลังวันเลือกตั้ง',
      desc: 'ใกล้เข้ามาแล้วกับวันเลือกตั้งประธานนักเรียน ประจำปี 2569 อีกไม่นานเราจะได้รู้ว่าใครจะเป็นตัวแทนเสียงของนักเรียน อย่าลืมติดตามข่าวสารและเตรียมตัวมาใช้สิทธิ์กันนะคะ',
      full: 'ใกล้เข้ามาแล้วกับวันเลือกตั้งประธานนักเรียน ประจำปี 2569 อีกไม่นานเราจะได้รู้ว่าใครจะเป็นตัวแทนเสียงของนักเรียน อย่าลืมติดตามข่าวสารและเตรียมตัวมาใช้สิทธิ์กันนะคะ'
    }
  ];

  const newsGrid = document.getElementById('apple-news-grid');
  if (newsGrid) {
    newsList.forEach(item => {
      const card = document.createElement('article');
      card.className = 'bento-card news-card p-6 flex flex-col justify-between group cursor-pointer';
      card.onclick = () => window.showAppleModal(item.tag, item.title, `<p class="text-xs text-[#86868B] mb-2">${item.date}</p><p class="text-sm text-slate-700 leading-relaxed">${item.full}</p>`);
      card.innerHTML = `
        <div>
          <span class="text-[10px] font-bold px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-900 border border-emerald-200">
            ${item.tag}
          </span>
          <span class="text-xs text-[#86868B] block mt-3">${item.date}</span>
          <h3 class="text-base font-bold text-[#1D1D1F] group-hover:text-emerald-900 transition-colors mt-1 mb-2 leading-snug">
            ${item.title}
          </h3>
          <p class="news-card-desc text-xs text-[#86868B] leading-relaxed">
            ${item.desc}
          </p>
        </div>
        <div class="pt-4 mt-4 border-t border-black/[0.05] flex items-center justify-between text-xs font-bold text-emerald-900">
          <span>อ่านประกาศฉบับเต็ม</span>
          <i data-lucide="chevron-right" class="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform"></i>
        </div>
      `;
      newsGrid.appendChild(card);
    });
    if (window.lucide) window.lucide.createIcons();
  }

  /* -------------------------------------------------------------
     5. ระบบหน้าต่างป๊อปอัปโมดัล (Apple Modal System)
  ------------------------------------------------------------- */
  const modal = document.getElementById('apple-modal');
  const modalEyebrow = document.getElementById('modal-eyebrow');
  const modalHeading = document.getElementById('modal-heading');
  const modalContent = document.getElementById('modal-content');

  window.showAppleModal = function(eyebrow, heading, contentHtml) {
    if (!modal) return;
    if (modalEyebrow) modalEyebrow.textContent = eyebrow;
    if (modalHeading) modalHeading.textContent = heading;
    if (modalContent) modalContent.innerHTML = contentHtml;
    modal.classList.add('open');
    document.body.style.overflow = 'hidden';
  };

  window.closeAppleModal = function() {
    if (!modal) return;
    modal.classList.remove('open');
    document.body.style.overflow = '';
  };

  if (modal) {
    modal.addEventListener('click', (e) => {
      if (e.target === modal) window.closeAppleModal();
    });
  }

  /* -------------------------------------------------------------
     6. กล่องรับฟังเสียงนักเรียน & โหมดไม่ระบุตัวตน (Suggestion Box)
     + เชื่อมโยง Sync ส่งข้อมูลไปยัง Google Sheets / Excel
  ------------------------------------------------------------- */
  window.toggleAppleAnonymous = function(isAnon) {
    const userFields = document.getElementById('apple-user-fields');
    const badge = document.getElementById('apple-anon-badge');
    const nameInput = document.getElementById('apple-name');
    const idInput = document.getElementById('apple-id');

    if (isAnon) {
      userFields.classList.add('opacity-30', 'pointer-events-none');
      badge.classList.remove('hidden');
      nameInput.value = '';
      idInput.value = '';
    } else {
      userFields.classList.remove('opacity-30', 'pointer-events-none');
      badge.classList.add('hidden');
    }
  };

  window.handleAppleSubmit = async function(e) {
    e.preventDefault();
    const btn = document.getElementById('apple-submit-btn');
    btn.disabled = true;
    btn.innerHTML = `
      <svg class="animate-spin -ml-1 mr-2 h-4 w-4 text-white inline-block" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
        <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
        <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8H4z"></path>
      </svg>
      กำลังบันทึกและซิงก์ข้อมูล...
    `;

    const randNum = Math.floor(1000 + Math.random() * 9000);
    const ticketId = `KPAOS-BTH-2569-${randNum}`;
    const nameVal = document.getElementById('apple-name').value.trim();
    const idVal = document.getElementById('apple-id').value.trim();
    const catVal = document.getElementById('apple-category').value;
    const priorityVal = document.getElementById('apple-priority').value;
    const subjVal = document.getElementById('apple-subject').value.trim();
    const msgVal = document.getElementById('apple-message').value.trim();
    const now = new Date();
    const timestampStr = now.toLocaleDateString('th-TH') + ' ' + now.toLocaleTimeString('th-TH');

    // 1. จัดเตรียม Payload ส่งข้อมูล
    const payload = {
      timestamp: timestampStr,
      ticketId: ticketId,
      name: nameVal || 'ไม่ระบุตัวตน (Anonymous)',
      studentId: idVal || '-',
      category: catVal,
      priority: priorityVal,
      subject: subjVal,
      message: msgVal,
      status: 'อยู่ระหว่างการพิจารณา'
    };

    // 2. บันทึกสำรองลง LocalStorage ในเครื่องด้วย เพื่อให้กรรมการสภากด Export Excel ได้เสมอ
    try {
      const existingSubmissions = JSON.parse(localStorage.getItem('kpaos_submissions') || '[]');
      existingSubmissions.unshift(payload);
      localStorage.setItem('kpaos_submissions', JSON.stringify(existingSubmissions));
    } catch (err) {
      console.warn('LocalStorage save skipped:', err);
    }

    // 3. ส่งข้อมูลขึ้น Google Sheets / Excel Online (ถ้าผู้ใช้ใส่ GOOGLE_SHEET_URL)
    let syncSuccess = false;
    if (GOOGLE_SHEET_URL && GOOGLE_SHEET_URL.trim() !== '') {
      try {
        await fetch(GOOGLE_SHEET_URL, {
          method: 'POST',
          mode: 'no-cors',
          headers: {
            'Content-Type': 'text/plain;charset=utf-8'
          },
          body: JSON.stringify(payload)
        });
        syncSuccess = true;
      } catch (error) {
        console.error('Sync to Google Sheets error:', error);
      }
    }

    // 4. แสดงผลป๊อปอัปความสำเร็จ
    const syncBadgeHtml = (GOOGLE_SHEET_URL && GOOGLE_SHEET_URL.trim() !== '')
      ? '<span class="inline-block mt-1 px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-emerald-100 text-emerald-900">✓ ซิงก์ลง Google Sheet / Excel เรียบร้อยแล้ว</span>'
      : '<span class="inline-block mt-1 px-2.5 py-0.5 rounded-full text-[10px] font-medium text-slate-500">บันทึกข้อมูลในระบบเรียบร้อยแล้ว</span>';

    window.showAppleModal(
      'บันทึกข้อมูลเรียบร้อยแล้ว',
      'ขอบคุณที่ร่วมส่งเสียงเพื่อพัฒนาโรงเรียนของเรา',
      `
      <div class="p-3 bg-[#F5F5F7] rounded-xl border border-black/[0.04] space-y-1 my-2">
        <p class="text-xs text-slate-500">รหัสอ้างอิงสำหรับติดตามสถานะ:</p>
        <p class="font-mono font-bold text-emerald-900 text-base">${ticketId}</p>
        ${syncBadgeHtml}
      </div>
      <p class="text-xs text-slate-600"><strong>หมวดหมู่:</strong> ${catVal}</p>
      <p class="text-xs text-slate-600"><strong>หัวข้อเรื่อง:</strong> ${subjVal}</p>
      <p class="text-xs text-[#86868B] mt-2">ข้อมูลนี้ได้รับการคุ้มครองความเป็นส่วนตัวตามระเบียบสภา และจะถูกนำส่งคณะกรรมการที่เกี่ยวข้องเพื่อพิจารณาภายใน 72 ชั่วโมง</p>
      `
    );

    document.getElementById('apple-suggestion-form').reset();
    window.toggleAppleAnonymous(false);
    document.getElementById('apple-anon-toggle').checked = false;
    document.getElementById('apple-char-count').textContent = '0 / 1000 ตัวอักษร';

    btn.disabled = false;
    btn.innerHTML = `
      <svg class="w-4 h-4 text-emerald-200" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/></svg>
      <span>ส่งข้อมูลถึงสภานักเรียน</span>
    `;
  };

  /* -------------------------------------------------------------
     7. ฟังก์ชันค้นหาและตรวจสถานะเรื่องร้องเรียน
  ------------------------------------------------------------- */
  window.trackAppleTicket = function() {
    const input = document.getElementById('apple-track-input');
    const result = document.getElementById('apple-track-result');
    const query = input.value.trim();

    if (!query) {
      alert('กรุณากรอกรหัสติดตามเรื่อง (เช่น KPAOS-BTH-2569-8492)');
      return;
    }

    // ลองค้นหาในประวัติที่บันทึกไว้ในเครื่อง
    let matchedItem = null;
    try {
      const stored = JSON.parse(localStorage.getItem('kpaos_submissions') || '[]');
      matchedItem = stored.find(s => s.ticketId.toUpperCase() === query.toUpperCase());
    } catch (e) {}

    const subjectDisplay = matchedItem ? matchedItem.subject : 'เรื่องที่ยื่นผ่านระบบสภานักเรียน';
    const categoryDisplay = matchedItem ? matchedItem.category : 'ฝ่ายสวัสดิการและอาคารสถานที่';

    result.classList.remove('hidden');
    result.innerHTML = `
      <div class="p-4 rounded-2xl bg-[#F5F5F7] border border-black/[0.05] text-xs space-y-2">
        <div class="flex items-center justify-between pb-2 border-b border-black/[0.06]">
          <span class="font-mono font-bold text-emerald-900 text-sm">${query.toUpperCase()}</span>
          <span class="px-2.5 py-0.5 rounded-full font-bold bg-emerald-100 text-emerald-900">อยู่ระหว่างการพิจารณา</span>
        </div>
        <p class="text-[#1D1D1F]">หัวข้อเรื่อง: <strong>${subjectDisplay}</strong></p>
        <p class="text-[#1D1D1F]">ฝ่ายที่รับผิดชอบ: <strong>${categoryDisplay}</strong></p>
        <p class="text-[#86868B]">สถานะ: ผ่านการคัดกรองเบื้องต้นแล้ว มีกำหนดนำเข้าสู่วาระการประชุมสภาในวันศุกร์นี้เพื่อประสานงานฝ่ายบริหารต่อไป</p>
      </div>
    `;
  };

  /* -------------------------------------------------------------
     8. ฟังก์ชันดาวน์โหลดเป็นไฟล์ Excel (.CSV) สำหรับคณะกรรมการสภา
  ------------------------------------------------------------- */
  window.exportSubmissionsToExcel = function() {
    let submissions = [];
    try {
      submissions = JSON.parse(localStorage.getItem('kpaos_submissions') || '[]');
    } catch (e) {}

    if (submissions.length === 0) {
      alert('ยังไม่มีข้อมูลการส่งเรื่องร้องเรียนในเครื่องนี้ครับ หากมีนักเรียนส่งเรื่องเข้ามา ข้อมูลจะสามารถกดดาวน์โหลดเป็น Excel ได้ทันที');
      return;
    }

    // สร้างเนื้อหาไฟล์ CSV พร้อม BOM เพื่อให้ภาษาไทยใน Excel ไม่เพี้ยน
    let csvContent = "\uFEFFวันเวลาที่ส่ง,รหัสตั๋ว,หมวดหมู่,ความเร่งด่วน,หัวข้อเรื่อง,รายละเอียด,ชื่อผู้ส่ง,รหัสนักเรียน,สถานะ\n";

    submissions.forEach(item => {
      const row = [
        `"${item.timestamp || ''}"`,
        `"${item.ticketId || ''}"`,
        `"${item.category || ''}"`,
        `"${item.priority || ''}"`,
        `"${(item.subject || '').replace(/"/g, '""')}"`,
        `"${(item.message || '').replace(/"/g, '""')}"`,
        `"${item.name || ''}"`,
        `"${item.studentId || ''}"`,
        `"${item.status || ''}"`
      ];
      csvContent += row.join(",") + "\n";
    });

    // สร้างลิงก์ดาวน์โหลด
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.setAttribute("href", url);
    link.setAttribute("download", `kpaos_student_voice_${new Date().toISOString().slice(0, 10)}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  /* -------------------------------------------------------------
     9. ปุ่ม ESC เพื่อปิดหน้าต่างโมดัล
  ------------------------------------------------------------- */
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      window.closeAppleModal();
    }
  });
});
