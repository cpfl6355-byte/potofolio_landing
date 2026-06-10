# 포트폴리오 랜딩페이지 - 순수 HTML/CSS/JS 버전

미니멀 모던 스타일의 포트폴리오 랜딩페이지입니다. 순수 HTML, CSS, JavaScript로 구성되어 있으며, 어떤 빌드 도구나 프레임워크 없이 바로 사용할 수 있습니다.

## 📁 파일 구조

```
portfolio-pure/
├── index.html       # 메인 HTML 파일
├── styles.css       # 스타일시트
├── script.js        # JavaScript 파일
└── README.md        # 이 파일
```

## 🎨 디자인 특징

- **색상 팔레트**: 크림 배경 + 따뜻한 주황 그래디언트
- **타이포그래피**: Playfair Display (제목) + Inter (본문)
- **레이아웃**: 미니멀 모던 스타일
- **애니메이션**: 부드러운 페이드인, 슬라이드 효과
- **반응형**: 모바일부터 데스크톱까지 완벽하게 지원

## 🚀 사용 방법

### 1. 로컬에서 실행
```bash
# 간단히 index.html을 브라우저에서 열기
open index.html

# 또는 로컬 서버 실행 (Python)
python3 -m http.server 8000

# 또는 로컬 서버 실행 (Node.js)
npx http-server
```

### 2. 배포
- 모든 파일을 웹 서버에 업로드
- HTTPS 권장

## 🛠️ 커스터마이징 가이드

### 색상 변경
`styles.css`에서 다음 색상 값을 수정하세요:

```css
/* 주 색상 (주황) */
--primary-color: #d97d5c;

/* 배경색 (크림) */
--bg-color: #f7f3ed;

/* 텍스트 색상 (진한 갈색) */
--text-color: #3d2817;
```

### 폰트 변경
`index.html`의 Google Fonts 링크를 변경하세요:

```html
<link href="https://fonts.googleapis.com/css2?family=YourFont:wght@400;700&display=swap" rel="stylesheet">
```

그리고 `styles.css`의 폰트 패밀리를 업데이트하세요:

```css
font-family: 'YourFont', sans-serif;
```

### 콘텐츠 수정

#### 자기소개 섹션
`index.html`의 About 섹션을 찾아 수정하세요:

```html
<section class="about" id="about">
    <!-- 여기서 수정 -->
</section>
```

#### 프로젝트 추가/수정
Projects 섹션에서 프로젝트 카드를 복사하여 추가하세요:

```html
<div class="project-card">
    <!-- 프로젝트 정보 -->
</div>
```

#### 연락처 정보
Contact 섹션의 소셜 링크를 수정하세요:

```html
<a href="https://github.com/yourname" class="social-link">
    <!-- GitHub 링크 -->
</a>
```

## 📱 반응형 디자인

- **모바일** (< 640px): 1열 레이아웃
- **태블릿** (640px - 1024px): 2열 레이아웃
- **데스크톱** (> 1024px): 2열 레이아웃

## 🎯 주요 기능

### JavaScript 기능
- 부드러운 스크롤 네비게이션
- 스크롤 애니메이션
- 호버 효과
- 반응형 동작
- 접근성 지원

### CSS 기능
- 그래디언트 텍스트
- 부드러운 전환 효과
- 미디어 쿼리 반응형
- 프린트 스타일 지원

## 🔧 브라우저 호환성

- Chrome (최신)
- Firefox (최신)
- Safari (최신)
- Edge (최신)

## 📝 라이선스

자유롭게 수정하고 사용하세요.

## 💡 팁

1. **이미지 최적화**: 배경 이미지는 WebP 형식으로 제공됩니다
2. **성능**: 불필요한 애니메이션은 `prefers-reduced-motion`을 존중합니다
3. **접근성**: 키보드 네비게이션과 스크린 리더 지원
4. **SEO**: 의미있는 HTML 구조로 검색 엔진 최적화

## 🐛 문제 해결

### 이미지가 로드되지 않음
- 인터넷 연결 확인
- 이미지 URL이 유효한지 확인
- CORS 정책 확인

### 스타일이 적용되지 않음
- CSS 파일 경로 확인
- 브라우저 캐시 삭제 (Ctrl+Shift+Delete)
- 개발자 도구에서 오류 확인

### JavaScript가 작동하지 않음
- JavaScript 활성화 확인
- 콘솔에서 오류 메시지 확인
- 파일 경로 확인

## 📧 지원

문제가 있으면 파일을 다시 확인하거나 브라우저 개발자 도구를 사용하여 디버깅하세요.

---

**마지막 업데이트**: 2026년 6월 9일
