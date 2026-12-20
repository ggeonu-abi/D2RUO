import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';

export default defineConfig({
  site: 'https://d2rduo.com',

  integrations: [
    starlight({
      title: 'DUO',
      // --- AUTO-BRANDING-START ---
      logo: { src: './src/assets/duo-logo.png', alt: 'DUO' },
      favicon: '/favicon.ico',
      head: [
        { tag: 'link', attrs: { rel: 'icon', type: 'image/png', sizes: '1024x1024', href: '/duo-icon.png' } },
        { tag: 'link', attrs: { rel: 'apple-touch-icon', href: '/duo-og.jpg' } },
        { tag: 'meta', attrs: { property: 'og:image', content: 'https://d2rduo.com/duo-og.jpg' } },
        { tag: 'meta', attrs: { name: 'twitter:card', content: 'summary' } },
        { tag: 'meta', attrs: { name: 'twitter:image', content: 'https://d2rduo.com/duo-og.jpg' } },
        { tag: 'meta', attrs: { name: 'google-adsense-account', content: 'ca-pub-8669340869421850' } },
        ...(process.env.NODE_ENV === 'production' ? [
          { tag: 'script', attrs: { async: true, src: 'https://www.googletagmanager.com/gtag/js?id=G-BCTPN16XME' } },
          { tag: 'script', content: 'window.dataLayer = window.dataLayer || []; function gtag(){dataLayer.push(arguments);} gtag("js", new Date()); gtag("config", "G-BCTPN16XME");' },
        ] : []),
      ],
      // --- AUTO-BRANDING-END ---
      
      locales: {
        root: {
          label: '🇰🇷 한국어',
          lang: 'ko',
        },
        en: {
          label: '🇺🇸 English',
          lang: 'en',
        },
      },

      // 👇 1. 언어별 메뉴 숨김 처리를 위한 커스텀 CSS 연결 👇
      customCss: [
        './src/custom.css', 
      ],

      // 👇 2. 자동 업데이트용 사이드바 마커 복구 👇
      // --- AUTO-SIDEBAR-START ---
      sidebar: [
        { label: '📸 스크린샷', link: '#screenshots-kr', attrs: { class: 'ko-menu' } },
        { label: '🚀 시작하기', link: '#getting-started-kr', attrs: { class: 'ko-menu' } },
        { label: ' 1. 다운로드 및 준비', link: '#h3-ko-1', attrs: { class: 'ko-menu h3-item' } },
        { label: ' 2. 실행 및 설정', link: '#h3-ko-2', attrs: { class: 'ko-menu h3-item' } },
        { label: '💻 시스템 요구 사양 및 OS 호환성', link: '#compatibility-kr', attrs: { class: 'ko-menu' } },
        { label: '⌨️ 단축키 안내', link: '#hotkeys-kr', attrs: { class: 'ko-menu' } },
        { label: '✨ 주요 기능', link: '#features-kr', attrs: { class: 'ko-menu' } },
        { label: ' 1. 🏆 실시간 파밍 랭킹 & 웹 대시보드', link: '#feature-ranking-kr', attrs: { class: 'ko-menu h3-item' } },
        { label: ' 2. 😈 테러존 & 우버디아 트래킹', link: '#feature-tz-kr', attrs: { class: 'ko-menu h3-item' } },
        { label: ' 3. 📖 실시간 아이템 사전 검색', link: '#feature-item-kr', attrs: { class: 'ko-menu h3-item' } },
        { label: ' 4. ⚖️ 아이템 Shift 비교 요약 오버레이', link: '#feature-compare-kr', attrs: { class: 'ko-menu h3-item' } },
        { label: ' 5. 🛡️ 사용자 맞춤 버프 오버레이', link: '#feature-buff-kr', attrs: { class: 'ko-menu h3-item' } },
        { label: ' 6. 🏹 화살/탄약 부족 알림', link: '#feature-ammo-kr', attrs: { class: 'ko-menu h3-item' } },
        { label: ' 7. 🗺️ 지역 · 몬스터 · 세계석 추적', link: '#feature-tracker-kr', attrs: { class: 'ko-menu h3-item' } },
        { label: ' 8. 📊 파밍 리포트 & 실시간 파밍 미니 HUD', link: '#feature-report-kr', attrs: { class: 'ko-menu h3-item' } },
        { label: ' 9. 🏃 런 플래너 & 인게임 목표 HUD', link: '#feature-planner-kr', attrs: { class: 'ko-menu h3-item' } },
        { label: ' 10. ⏱️ 스피드런 타이머', link: '#feature-timer-kr', attrs: { class: 'ko-menu h3-item' } },
        { label: ' 11. 📷 장비 & 스킬 세팅 캡처 매니저', link: '#feature-snapshot-kr', attrs: { class: 'ko-menu h3-item' } },
        { label: ' 12. 📋 릴레이 방제 자동 캡처 & 복사', link: '#feature-relay-kr', attrs: { class: 'ko-menu h3-item' } },
        { label: ' 13. 🔗 환경설정 공유 및 백업 / 복원', link: '#feature-share-kr', attrs: { class: 'ko-menu h3-item' } },
        { label: ' 14. 📺 OBS Studio 방송 송출 및 UI 편의성', link: '#feature-obs-kr', attrs: { class: 'ko-menu h3-item' } },
        { label: '💡 커스텀 꿀팁', link: '#custom-tips-kr', attrs: { class: 'ko-menu' } },
        { label: '📂 파일 및 폴더 설명', link: '#files-kr', attrs: { class: 'ko-menu' } },
        { label: '💻 테스트 환경 및 문제 해결 FAQ', link: '#environment-kr', attrs: { class: 'ko-menu' } },
        { label: ' 1. 🌐 Microsoft Edge 다운로드 경고 대처', link: '#edge-download-kr', attrs: { class: 'ko-menu h3-item' } },
        { label: ' 2. 🖥️ OLED / HDR 모니터 툴팁 인식 오류', link: '#oled-hdr-kr', attrs: { class: 'ko-menu h3-item' } },
        { label: ' 3. ✂️ OCR 화면 문자 인식 오류 해결', link: '#ocr-trouble-kr', attrs: { class: 'ko-menu h3-item' } },
        { label: ' 4. 👾 몬스터 속성 자동 인식 문제 해결', link: '#monster-ocr-kr', attrs: { class: 'ko-menu h3-item' } },
        { label: ' 5. 👥 멀티로더 관리자 권한 및 다클라 설정', link: '#multiloader-kr', attrs: { class: 'ko-menu h3-item' } },
        { label: ' 6. 🛡️ 백신 오탐지 대처 안내', link: '#antivirus-kr', attrs: { class: 'ko-menu h3-item' } },
        { label: ' 7. 🚀 윈도우 시작 시 자동 실행 문제 해결', link: '#startup-trouble-kr', attrs: { class: 'ko-menu h3-item' } },
        { label: '☕ 피드백 & 후원하기', link: '#support-kr', attrs: { class: 'ko-menu' } },
        { label: ' 💡 버그 신고 및 기능 제안', link: '#h3-ko-3', attrs: { class: 'ko-menu h3-item' } },
        { label: ' ☕ 후원하기', link: '#h3-ko-4', attrs: { class: 'ko-menu h3-item' } },
        { label: '📸 Screenshots', link: '#screenshots-en', attrs: { class: 'en-menu' } },
        { label: '🚀 Getting Started', link: '#getting-started-en', attrs: { class: 'en-menu' } },
        { label: ' 1. Download & Preparation', link: '#h3-en-5', attrs: { class: 'en-menu h3-item' } },
        { label: ' 2. Run & Configure', link: '#h3-en-6', attrs: { class: 'en-menu h3-item' } },
        { label: '💻 System Requirements & Compatibility', link: '#compatibility-en', attrs: { class: 'en-menu' } },
        { label: '⌨️ Hotkeys', link: '#hotkeys-en', attrs: { class: 'en-menu' } },
        { label: '✨ Key Features', link: '#features-en', attrs: { class: 'en-menu' } },
        { label: ' 1. 🏆 Live Farming Ranking & Web Dashboard', link: '#feature-ranking-en', attrs: { class: 'en-menu h3-item' } },
        { label: ' 2. 😈 Terror Zone & DClone Tracker', link: '#feature-tz-en', attrs: { class: 'en-menu h3-item' } },
        { label: ' 3. 📖 In-Game Item Search Dictionary', link: '#feature-item-en', attrs: { class: 'en-menu h3-item' } },
        { label: ' 4. ⚖️ Item Shift Compare Overlay', link: '#feature-compare-en', attrs: { class: 'en-menu h3-item' } },
        { label: ' 5. 🛡️ Custom Buff Overlay', link: '#feature-buff-en', attrs: { class: 'en-menu h3-item' } },
        { label: ' 6. 🏹 Low Ammo / Arrow Alert', link: '#feature-ammo-en', attrs: { class: 'en-menu h3-item' } },
        { label: ' 7. 🗺️ Region, Monster & Worldstone Tracking', link: '#feature-tracker-en', attrs: { class: 'en-menu h3-item' } },
        { label: ' 8. 📊 Daily Farming Report & Live Mini HUD', link: '#feature-report-en', attrs: { class: 'en-menu h3-item' } },
        { label: ' 9. 🏃 Run Planner & In-Game Progress HUD', link: '#feature-planner-en', attrs: { class: 'en-menu h3-item' } },
        { label: ' 10. ⏱️ Speedrun Timer', link: '#feature-timer-en', attrs: { class: 'en-menu h3-item' } },
        { label: ' 11. 📷 Gear & Skill Build Snapshot Manager', link: '#feature-snapshot-en', attrs: { class: 'en-menu h3-item' } },
        { label: ' 12. 📋 Relay Game Name Capture & Copy', link: '#feature-relay-en', attrs: { class: 'en-menu h3-item' } },
        { label: ' 13. 🔗 Settings Sharing, Backup & Reset', link: '#feature-share-en', attrs: { class: 'en-menu h3-item' } },
        { label: ' 14. 📺 OBS Studio Streaming & UI Convenience', link: '#feature-obs-en', attrs: { class: 'en-menu h3-item' } },
        { label: '💡 Custom Tips', link: '#custom-tips-en', attrs: { class: 'en-menu' } },
        { label: '📂 File & Folder Descriptions', link: '#files-en', attrs: { class: 'en-menu' } },
        { label: '💻 Tested Environment & FAQ', link: '#environment-en', attrs: { class: 'en-menu' } },
        { label: ' 1. 🌐 Microsoft Edge Download Warning', link: '#edge-download-en', attrs: { class: 'en-menu h3-item' } },
        { label: ' 2. 🖥️ OLED / HDR Tooltip OCR Issues', link: '#oled-hdr-en', attrs: { class: 'en-menu h3-item' } },
        { label: ' 3. ✂️ OCR Recognition Not Working', link: '#ocr-trouble-en', attrs: { class: 'en-menu h3-item' } },
        { label: ' 4. 👾 Monster Attribute Detection Issues', link: '#monster-ocr-en', attrs: { class: 'en-menu h3-item' } },
        { label: ' 5. 👥 Multi-Loader Admin Privileges & Multi-Client Setup', link: '#multiloader-en', attrs: { class: 'en-menu h3-item' } },
        { label: ' 6. 🛡️ Antivirus False Positives', link: '#antivirus-en', attrs: { class: 'en-menu h3-item' } },
        { label: ' 7. 🚀 Windows Startup Auto-Run Not Working', link: '#startup-trouble-en', attrs: { class: 'en-menu h3-item' } },
        { label: '☕ Contact & Support', link: '#support-en', attrs: { class: 'en-menu' } },
        { label: ' 💡 Bug Reports & Feature Requests', link: '#h3-en-7', attrs: { class: 'en-menu h3-item' } },
        { label: ' ☕ Support', link: '#h3-en-8', attrs: { class: 'en-menu h3-item' } }
      ],
      // --- AUTO-SIDEBAR-END ---
    }),
  ],
});