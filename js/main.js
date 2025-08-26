let isKorean = true;
let isMenuOpen = false;

$(document).ready(function () {
  // 언어 토글
  $('#langToggleBtn').on('click', function () {
    $('[data-ko][data-en]').each(function () {
      $(this).html(isKorean ? $(this).data('en') : $(this).data('ko'));
    });

    $(this).text(isKorean ? '한국어' : 'ENGLISH');
    $(this).attr('src', isKorean ? '../images/en.png' : '../images/ko.png');
    $(this).toggleClass('en', isKorean);
    $('html').attr('lang', isKorean ? 'en' : 'ko');
    isKorean = !isKorean;

    if (window.innerWidth <= 768) {
      $('.gv-img').hide();
      $('video[src*="diffmainvideo.mp4"]').hide();
    }
  });

  // 모바일 메뉴 내 하위 메뉴 토글
  $('#mobileMenu > ul > li > a').on('click', function (e) {
    e.preventDefault();
    const $submenu = $(this).next('ul');

    if ($submenu.is(':visible')) {
      $submenu.slideUp(200);
    } else {
      $('#mobileMenu ul ul').slideUp(200);
      $submenu.slideDown(200);
    }
  });

  $('#mobileMenu').hide();

  // ✅ 타이니 메뉴 토글 버튼으로 메뉴 여닫기
  $('#tinyMenuToggleBtn').on('click', function () {
    if (!isMenuOpen) {
      $('#mobileMenu').fadeIn();
      $('body').addClass('no-scroll');
      isMenuOpen = true;
    } else {
      $('#mobileMenu').fadeOut();
      $('body').removeClass('no-scroll');
      isMenuOpen = false;
    }
  });

  $('#tinyMenu').hide();

  $('#tinyMenuToggleBtn').on('click', function () {
    if (window.innerWidth <= 425) {
      $('#mobileMenu').fadeToggle();
      $('body').toggleClass('no-scroll');
      isMenuOpen = !isMenuOpen;
    }
  });

  // 메뉴 토글
  $('#menuToggleBtn').on('click', function () {
    console.log("Clicked! isMenuOpen:", isMenuOpen); // 상태 확인용

    if (!isMenuOpen) {
      if (window.innerWidth <= 768) {
        $('#mobileMenu').fadeIn().css('display', 'flex'); // flex로 되어 있다면
      } else {
        $('#fullMenu').fadeIn();
      }
      $('body').addClass('no-scroll');
      isMenuOpen = true;
    } else {
      $('#mobileMenu, #fullMenu').fadeOut(() => {
        $('#mobileMenu, #fullMenu').css('display', 'none'); // 확실하게 닫기
      });
      $('body').removeClass('no-scroll');
      isMenuOpen = false;
    }
  });

  $('#fullMenu').hide();

  $('#tinyMenuToggleBtn').on('click', function () {
    $('#tinyMenu').fadeToggle();
  });
});
  
// 창 크기 바뀔 때에도 스크롤 처리
$(window).on('resize', function () {
  if (isMenuOpen) {
    if (window.innerWidth <= 768) {
      $('#fullMenu').css('overflow-y', 'auto');
    } else {
      $('#fullMenu').css('overflow-y', 'hidden');
    }
  }
});

$(window).on('resize', function () {
  if (window.innerWidth > 425) {
    $('#mobileMenu').fadeOut();       // 메뉴 닫기
    $('body').removeClass('no-scroll'); // 스크롤 제한 해제
    isMenuOpen = false;               // 상태 초기화
  }
});



function checkMenuWrap() {
  const items = document.querySelectorAll('.menu-wrapper > div');
  if (items.length < 2) return;

  const firstTop = items[0].offsetTop;
  let isWrapped = false;

  for (let i = 1; i < items.length; i++) {
    if (items[i].offsetTop !== firstTop) {
      isWrapped = true;
      break;
    }
  }

  const wrapper = document.querySelector('.menu-wrapper');
  if (isWrapped) { 
    wrapper.classList.add('stacked');
  } else {
    wrapper.classList.remove('stacked');
  }
}

window.addEventListener('load', checkMenuWrap);
window.addEventListener('resize', checkMenuWrap);