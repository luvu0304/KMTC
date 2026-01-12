document.addEventListener("DOMContentLoaded", () => {

  /* header 스크롤 시 변경 */
  const header = document.querySelector('header');

  window.addEventListener('scroll', () => {
    if (window.innerWidth > 1000 && window.scrollY > 10) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  });

   /* 모바일 전체메뉴 열고 닫기 */
  const hamBtn   = document.querySelector('.ham_menu');
  const moMenu   = document.querySelector('.mo_menu');
  const closeBtn = document.querySelector('.mo_menu .close');

  if (hamBtn && moMenu && closeBtn) {

    // 햄버거 클릭 → 메뉴 열기 (1000px 이하일 때만)
    hamBtn.addEventListener('click', () => {
      if (window.innerWidth <= 1000) {
        moMenu.classList.add('open');   // fade-in
      }
    });

    // 닫기 버튼 클릭 → 메뉴 닫기
    closeBtn.addEventListener('click', () => {
      moMenu.classList.remove('open');  // fade-out
    });

    // 화면이 커질 때(PC로 다시 갈 때) 강제로 닫기
    window.addEventListener('resize', () => {
      if (window.innerWidth > 1000) {
        moMenu.classList.remove('open');
      }
    });
  }


  /* sec5 숫자 올라가는 기능 */
  const nums = document.querySelectorAll('.num');

  const options = {
    root: null,
    threshold: 0.4
  };

  const callback = (entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const num = entry.target;
        const target = +num.getAttribute("data-target");
        const speed = 100; // 숫자 상승 속도

        const updateNum = () => {
          const current = +num.innerText.replace(/,/g, "");
          const increment = Math.ceil(target / speed);

          if (current < target) {
            num.innerText = numberWithCommas(current + increment);
            requestAnimationFrame(updateNum);
          } else {
            num.innerText = numberWithCommas(target);
          }
        };

        updateNum();
        observer.unobserve(num);
      }
    });
  };

  const observer = new IntersectionObserver(callback, options);
  nums.forEach(num => observer.observe(num));

  function numberWithCommas(x) {
    return x.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
  }

  /* sec6 NOTICE / NEWS 탭전환 */
  const tabMenu = document.querySelectorAll(".menu_list li");
  const noticeBox = document.querySelector(".notice");
  const newsBox = document.querySelector(".news");

  tabMenu[0].classList.add("active");  // 첫 번째 탭 기본 선택
  noticeBox.style.display = "block";
  newsBox.style.display = "none";

  tabMenu.forEach((tab, index) => {
    tab.addEventListener("click", () => {
      tabMenu.forEach(t => t.classList.remove("active"));
      tab.classList.add("active");

      if (index === 0) {
        noticeBox.style.display = "block";
        newsBox.style.display = "none";
      } else {
        noticeBox.style.display = "none";
        newsBox.style.display = "block";
      }
    });
  });

});
