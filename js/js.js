$(document).ready(function () {
  // PC 메뉴 =========================================
  $('.w-gnb-dim').hide();

  // .main-menu 클릭 이벤트
  $('.main-menu').on('click', function(e) {
    e.preventDefault();
    const $this = $(this);
    const $gnbWrap = $this.siblings('.w-gnb-wrap');
    const $menuWrap = $gnbWrap.find('.menu-wrap');

    if ($this.hasClass('active')) {
      $this.removeClass('active');
      $gnbWrap.removeClass('is_open');
      $menuWrap.css('height', '');
      $('.w-gnb-dim').hide();

    } else {
      $('.main-menu').removeClass('active');
      $('header .w-gnb-wrap').removeClass('is_open').find('.menu-wrap').css('height', '');
      $('.w-gnb-dim').show();

      $this.addClass('active');
      $gnbWrap.addClass('is_open');

    }
    updateMenuHeight($menuWrap);
  });

  // .sub-menu 클릭 이벤트
  $('.sub-menu').on('click', function() {
    const $this = $(this);
    const $menuWrap = $this.closest('.menu-wrap');

    $menuWrap.find('.sub-menu').removeClass('active');
    $menuWrap.find('.sub-menu-wrap').hide();

    $this.addClass('active');
    const $currentSubWrap = $this.next('.sub-menu-wrap').show();

    updateMenuHeight($menuWrap);
  });

  // .sub-menu-wrap 높이 계산 함수
  function updateMenuHeight($menuWrap) {
    const $activeSubWrap = $menuWrap.find('.sub-menu.active + .sub-menu-wrap');

    if ($activeSubWrap.length) {
      const newHeight = $activeSubWrap.outerHeight(true);
      $menuWrap.css('min-height', newHeight + 'px');
    } else {
      $menuWrap.css('min-height', '');
    }
  }

  // 헤더 외부 클릭 시 GNB 닫기
  $(document).on('click', function(e) {
    const $target = $(e.target);

    if (!$target.closest('header').length) {
      
      $('.main-menu').removeClass('active');
      $('header .w-gnb-wrap').removeClass('is_open').find('.menu-wrap').css('height', '');
      $('.w-gnb-dim').hide();
    }
  });

  // 헤더 스크롤
  let lastScrollTop = 0;
  const delta = 5;
  const $header = $('header');

  $(window).on('scroll', function() {
    const st = $(this).scrollTop();

    if (Math.abs(lastScrollTop - st) <= delta) return;

    if (st > lastScrollTop && st > $header.outerHeight()) {
      $header.addClass('header-hidden');
    } else if (st + $(window).height() < $(document).height()) {
      $header.removeClass('header-hidden');
    }

    lastScrollTop = st;
  });


  // 레이어팝업 표출  =========================================
  $('.popup_btn').on('click', function () {
      $(this).closest('.popup_group').addClass('active');
      $('body').css('overflow', 'hidden');
  });
  $('.popup_close').on('click', function () {
      $(this).closest('.popup_group').removeClass('active');
      $('body').css('overflow', '');
  });


  // 드롭다운 =========================================
  $(function (){
      const $dropWrap = $('.drop-wrap');

      $dropWrap.find('.drop-btn').each(function () {
          const $dropBtn = $(this);

          $dropBtn.on('click', function (e) {
              e.stopPropagation(); 

              const $dropMenu = $dropBtn.next('.drop-menu');
              const isOpen = $dropMenu.css('display') === 'block';

              dropClose(); 

              if (!isOpen) {
                  $dropMenu.css('display', 'block');
                  $dropBtn.addClass('active');
              }
          });
      });
      $(document).on('click', function (e) {
          if (!$(e.target).closest('.drop-wrap').length) {
              dropClose();
          }
      });
  })

  const dropClose = function () {
      const $dropWrap = $('.drop-wrap');
      $dropWrap.find('.drop-menu').css('display', '');
      $dropWrap.find('.drop-btn').removeClass('active');
  };


  // 모바일 메뉴 =========================================
  // 열고 닫기
  $('header .ham').on('click', function () {
    $('.mb-gnb').addClass('is-open');
    $('body').css('overflow', 'hidden');

    if (window.lenis) lenis.stop();
  });
  $('header .mb-gnb .close').on('click', function () {
    $('.mb-gnb').removeClass('is-open');
    $('body').css('overflow', '');

    if (window.lenis) lenis.start();
  });

  $('.mb-gnb-menu .mn').on('click', function(e) {
    e.preventDefault();

    const $this = $(this);
    const target = $this.data('target');
    const $menu = $('.mb-gnb-menu');
    const $targetSubmenu = $menu.find(`.submenu-wrap[data-target="${target}"]`);

    $menu.find('.mn').removeClass('active');
    $menu.find('.submenu-wrap').removeClass('active');

    $this.addClass('active');
    $targetSubmenu.addClass('active');
  });

  // 서브메뉴
  $('.submenu-last-bottom').hide();

  $(document).on('click', '.submenu-last-top', function(e) {
    e.preventDefault();

    const $submenuLast = $(this).closest('.submenu-last');
    const $submenuBottom = $submenuLast.find('.submenu-last-bottom');

    $submenuLast.toggleClass('active');

    if ($submenuLast.hasClass('active')) {
      $submenuBottom.stop(true, true).slideDown(300);
    } else {
      $submenuBottom.stop(true, true).slideUp(300);
    }
  });


  // lnb =========================================
  $('.lnb-sub-ul').hide();

  $('.lnb-menu-wrap.active').each(function() {
    $(this).find('.lnb-sub-ul').show(); 
  });
  
  $(document).on('click', '.lnb-sub-menu', function(e) {
    e.preventDefault();

    const $lnbMenuWrap = $(this).closest('.lnb-menu-wrap');
    const $lnbSubUl = $lnbMenuWrap.find('.lnb-sub-ul');

    // active 토글
    $lnbMenuWrap.toggleClass('active');

    // active 여부에 따라 애니메이션 실행
    if ($lnbMenuWrap.hasClass('active')) {
      $lnbSubUl.stop(true, true).slideDown(300); 
    } else {
      $lnbSubUl.stop(true, true).slideUp(300);
    }
  });


  // 모달 =========================================
  function openModal(target) { 
    $('.modal').removeClass('on');
    $('.modal[data-target="' + target + '"]').addClass('on');
    $('body').css('overflow', 'hidden')
    $('.modal-body').scrollTop(0);
    // Lenis 일시정지 (바디 스크롤 막기)
    if (window.lenis) lenis.stop();
  }

  function modalClose() {
    $('.modal').removeClass('on');
    $('body').css('overflow', '')
    if (window.lenis) {
    if (window.lenis) lenis.start();
  }
  }

  $('.modal-btn').on('click', function (e) {
    const btnModal = $(this);
    const target = btnModal.data('target');
    
    openModal(target);
  });

  $(document).on('click', '.modal .btn-close', function () {
    modalClose();
  }); 



  // 탭 =========================================
  $('.tab-btn').on('click', function (e) {
    e.preventDefault();

    const tabKey = $(this).data('tab');

    $(this).addClass('active').siblings('.tab-btn').removeClass('active');

    $('.tab-cont').removeClass('active');
    $('.tab-cont[data-tab="' + tabKey + '"]').addClass('active');
  });


  // 메인페이지 퀵 메뉴 =========================================
  $(document).on('click', '.main-quick .btn-fold', function(e){
    e.preventDefault();
    const $btn = $(this);
    const $wrap = $btn.closest('.main-quick');

    $wrap.toggleClass('fold');
  });



  // 스와이퍼 =========================================
  const visualSwiper = new Swiper('.main-visual .swiper', {
    loop: true,
    slidesPerView: 1,
    pagination: {
      el: '.swiper-pagination',
      clickable: true,
    },
    autoplay: {
      delay: 3000, // 3초마다 자동 재생
      disableOnInteraction: false,
    },
    speed: 1000,
  });
  $('.main-visual').find('.stop').on("click", function(){
      $(this).removeClass('active').siblings().addClass('active');
      visualSwiper.autoplay.stop();
  });
  $('.main-visual').find('.play').on("click", function(){
      $(this).removeClass('active').siblings().addClass('active');
      visualSwiper.autoplay.start();
  });

  const main2CardSwiper = new Swiper('.m2CrdSwiper', {
    loop: true,
    slidesPerView: 3,
    spaceBetween: 24,
    navigation: {
      nextEl: '.course-sect .next',
      prevEl: '.course-sect .prev',
    },
    autoplay: {
      delay: 3000, // 3초마다 자동 재생
      disableOnInteraction: false,
    },
    breakpoints: {
    // 화면 너비 1200px 이상일 때
    0: {
      spaceBetween: 18,
      slidesPerView: 3,
    },
    1024: {
      spaceBetween: 21,
      slidesPerView: 2,
    },
    1330: {
      spaceBetween: 24,
      slidesPerView: 3,
    },
  },
  });

  $('.course-sect').find('.stop').on("click", function(){
      $(this).removeClass('active').siblings().addClass('active');
      main2CardSwiper.autoplay.stop();
  });
  $('.course-sect').find('.play').on("click", function(){
      $(this).removeClass('active').siblings().addClass('active');
      main2CardSwiper.autoplay.start();
  });
  



  const main3CardSwiper = new Swiper('.m3CrdWiper', {
    loop: true,
    slidesPerView: 4,
    spaceBetween: 24,
    navigation: {
      nextEl: '.main3 .next',
      prevEl: '.main3 .prev',
    },
    autoplay: {
      delay: 3000, // 3초마다 자동 재생
      disableOnInteraction: false,
    },
    0: {
      spaceBetween: 18,
      slidesPerView: 3,
    },
    1024: {
      spaceBetween: 21,
      slidesPerView: 3,
    },
    1280: {
      spaceBetween: 24,
      slidesPerView: 4,
    },
  });

  $('.main3').find('.stop').on("click", function(){
      $(this).removeClass('active').siblings().addClass('active');
      main3CardSwiper.autoplay.stop();
  });
  $('.main3').find('.play').on("click", function(){
      $(this).removeClass('active').siblings().addClass('active');
      main3CardSwiper.autoplay.start();
  });

  $('.m3CrdWiper .swiper-slide').each(function(i) {
    const $slide = $(this);

    if ((i + 1) % 2 === 0) {
      $slide.addClass('even');
    } else {
      $slide.addClass('odd');
    }
  });


  // 메인페이지 하단 배경 효과 =========================================
  const main4 = document.querySelector('.main4');
    if (main4) {
      ScrollTrigger.create({
        trigger: main4,
        start: 'top bottom',
        end: 'bottom bottom',
        onUpdate: ({ progress }) => {
          gsap.set(main4.querySelector('.main4-bg-img'), { yPercent: (1 - progress) * -80 });
        }
      });
    }


  // lenis 부드러운 스크롤 =========================================
  function initLenis() {
    // 메인페이지에서만 실행
    if (document.body.classList.contains('main-page')) {
      window.lenis = new Lenis();

      lenis.on('scroll', () => {
        ScrollTrigger.update();
      });

      gsap.ticker.add((time) => {
        lenis.raf(time * 1000);
      });

      gsap.ticker.lagSmoothing(0);
    }
  }
  initLenis();

});