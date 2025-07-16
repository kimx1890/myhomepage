// 로그인 버튼 클릭 이벤트 처리
document.querySelector('.login-button').addEventListener('click', function() {
    // 로그인 기능은 나중에 구현될 예정
    alert('로그인 기능은 현재 개발 중입니다.');
});

// 스크롤 시 헤더 스타일 변경
window.addEventListener('scroll', function() {
    const header = document.querySelector('.header');
    if (window.scrollY > 50) {
        header.style.boxShadow = '0 2px 10px rgba(0, 0, 0, 0.1)';
    } else {
        header.style.boxShadow = '0 2px 5px rgba(0, 0, 0, 0.1)';
    }
});

// 캐러셀 기능 구현
document.addEventListener('DOMContentLoaded', function() {
    const slides = document.querySelectorAll('.slide');
    const prevBtn = document.querySelector('.carousel-btn.prev');
    const nextBtn = document.querySelector('.carousel-btn.next');
    let currentSlide = 0;
    const slideInterval = 5000; // 5초마다 자동 슬라이드
    let slideTimer;

    // 슬라이드 보여주기
    function showSlide(index) {
        // 현재 활성화된 슬라이드의 active 클래스 제거
        slides.forEach(slide => slide.classList.remove('active'));
        
        // 새로운 슬라이드에 active 클래스 추가
        slides[index].classList.add('active');
    }

    // 다음 슬라이드로 이동
    function nextSlide() {
        currentSlide = (currentSlide + 1) % slides.length;
        showSlide(currentSlide);
    }

    // 이전 슬라이드로 이동
    function prevSlide() {
        currentSlide = (currentSlide - 1 + slides.length) % slides.length;
        showSlide(currentSlide);
    }

    // 자동 슬라이드 시작
    function startSlideTimer() {
        slideTimer = setInterval(nextSlide, slideInterval);
    }

    // 자동 슬라이드 정지
    function stopSlideTimer() {
        clearInterval(slideTimer);
    }

    // 이벤트 리스너 등록
    prevBtn.addEventListener('click', () => {
        prevSlide();
        // 버튼 클릭시 자동 슬라이드 잠시 정지
        stopSlideTimer();
        startSlideTimer();
    });

    nextBtn.addEventListener('click', () => {
        nextSlide();
        // 버튼 클릭시 자동 슬라이드 잠시 정지
        stopSlideTimer();
        startSlideTimer();
    });

    // 마우스가 캐러셀 위에 있을 때 자동 슬라이드 정지
    document.querySelector('.carousel').addEventListener('mouseenter', stopSlideTimer);
    document.querySelector('.carousel').addEventListener('mouseleave', startSlideTimer);

    // 첫 번째 슬라이드 보여주기
    showSlide(currentSlide);
    // 자동 슬라이드 시작
    startSlideTimer();
}); 

// 제품 더보기 버튼 기능
document.addEventListener('DOMContentLoaded', function() {
    // 모든 더보기 버튼에 이벤트 리스너 추가
    const moreButtons = document.querySelectorAll('.more-btn');
    
    moreButtons.forEach(button => {
        button.addEventListener('click', function() {
            // 버튼의 부모 요소에서 more-content 찾기
            const moreContent = this.parentElement.querySelector('.more-content');
            
            // more-content 표시 상태 토글
            if (moreContent.classList.contains('active')) {
                moreContent.classList.remove('active');
                this.textContent = '더보기';
            } else {
                moreContent.classList.add('active');
                this.textContent = '접기';
            }
        });
    });
}); 

// 사장님 인사말(브랜드 히스토리) 더보기/닫기 기능
// DOM이 모두 준비되면 실행해요
window.addEventListener('DOMContentLoaded', function() {
    // 더보기 버튼과 닫기 버튼을 찾아요
    const moreBtn = document.querySelector('.greeting-more-btn');
    const closeBtn = document.querySelector('.greeting-close-btn');
    const shortMsg = document.querySelector('.greeting-short');
    const fullMsg = document.querySelector('.greeting-full');

    // 더보기 버튼을 누르면 전체 인사말이 보여요
    moreBtn.addEventListener('click', function() {
        shortMsg.classList.add('hide'); // 4줄 숨기기
        fullMsg.classList.add('active'); // 전체글 보이기
        moreBtn.style.display = 'none'; // 더보기 버튼 숨기기
        closeBtn.classList.add('active'); // 닫기 버튼 보이기
    });

    // 닫기 버튼을 누르면 다시 4줄만 보여요
    closeBtn.addEventListener('click', function() {
        shortMsg.classList.remove('hide'); // 4줄 보이기
        fullMsg.classList.remove('active'); // 전체글 숨기기
        moreBtn.style.display = 'inline-block'; // 더보기 버튼 보이기
        closeBtn.classList.remove('active'); // 닫기 버튼 숨기기
    });
}); 