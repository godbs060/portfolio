// 프로젝트 상세 데이터
const projectDetails = {
  festagraph: {
    category: "DIGITAL HUMANITIES · KNOWLEDGE GRAPH (2026.10)",
    title: "페스타그래프 (FestaGraph)",
    html: `
      <h4>프로젝트 개요</h4>
      <p>파편화되어 제공되는 대학 축제 정보(라인업, 주점·부스 위치, 운영 시간, 단과대 정보)를 지식 그래프(Knowledge Graph) 형태로 구조화하여, 사용자 관점에서 연관 정보를 유기적으로 탐색할 수 있게 기획한 팀 프로젝트입니다.</p>
      <h4>주요 역할 및 구현 내용</h4>
      <ul>
        <li>대학 축제 도메인에 맞춘 개체(Entity) 및 관계(Relation) 온톨로지 설계</li>
        <li>팀원들과의 협업을 통한 데이터 수집·정제 및 구조화</li>
        <li>인문학적 정보 분류 체계를 디지털 그래프 구조로 전환하는 데이터 모델링 수행</li>
      </ul>
      <h4>인사이트</h4>
      <p>단순한 텍스트 나열이 아닌 '관계 중심의 데이터 구조화'가 사용자의 정보 탐색 경험을 어떻게 개선할 수 있는지 체감한 프로젝트입니다.</p>
    `
  },
  global: {
    category: "GLOBAL EXCHANGE · CONTENT CREATION (2026)",
    title: "한일 글로벌 교류 및 숏폼 콘텐츠 기획",
    html: `
      <h4>1. 한일 대학생 교류 투어 메이트 &amp; 가이드</h4>
      <ul>
        <li>한국관광공사 단기 가이드 및 2026 B&amp;S Mate 서울 교류 프로그램 투어 메이트 참여</li>
        <li>경복궁 등 서울 주요 문화 공간에서 일본인 대학생들을 대상으로 한국 문화 해설 및 소통 진행</li>
        <li>현장 커뮤니케이션과 일정 조율을 통한 크로스컬처 매니지먼트 경험 축적</li>
      </ul>
      <h4>2. 숏폼 미디어 콘텐츠 크리에이팅 (@kawaiireinachan)</h4>
      <ul>
        <li>지뢰계·양산형 등 서브컬처 패션 및 한일 트렌드를 주제로 인스타그램 릴스·틱톡 콘텐츠 기획 및 편집</li>
        <li>타깃 오디언스의 시각적·감성적 소구점을 반영한 연출로 단일 릴스 최고 45만 조회수 달성</li>
      </ul>
    `
  }
};

// 모달 제어
const modal = document.getElementById("projectModal");
const modalCategory = document.getElementById("modalCategory");
const modalTitle = document.getElementById("modalTitle");
const modalBody = document.getElementById("modalBody");
const closeModalBtn = document.getElementById("closeModal");

document.querySelectorAll(".open-modal").forEach((btn) => {
  btn.addEventListener("click", () => {
    const key = btn.getAttribute("data-target");
    const data = projectDetails[key];
    if (!data) return;

    modalCategory.textContent = data.category;
    modalTitle.textContent = data.title;
    modalBody.innerHTML = data.html;
    modal.classList.add("active");
    modal.setAttribute("aria-hidden", "false");
  });
});

function closeModal() {
  modal.classList.remove("active");
  modal.setAttribute("aria-hidden", "true");
}

closeModalBtn.addEventListener("click", closeModal);
modal.addEventListener("click", (e) => {
  if (e.target === modal) closeModal();
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && modal.classList.contains("active")) closeModal();
});

// 스크롤 페이드인 애니메이션
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
      }
    });
  },
  { threshold: 0.15 }
);

document.querySelectorAll(".fade-in").forEach((el) => observer.observe(el));
