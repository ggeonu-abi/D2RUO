import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';

export default defineConfig({
  site: 'https://docs.d2rduo.com',

  integrations: [
    starlight({
      title: 'DUO',
      // --- AUTO-BRANDING-START ---
      logo: { src: './src/assets/duo-logo.webp', alt: 'DUO' },
      favicon: '/favicon.ico',
      head: [
        { tag: 'link', attrs: { rel: 'icon', type: 'image/png', sizes: '1024x1024', href: '/duo-icon.png' } },
        { tag: 'link', attrs: { rel: 'apple-touch-icon', href: '/duo-og.jpg' } },
        { tag: 'meta', attrs: { property: 'og:image', content: 'https://docs.d2rduo.com/duo-og.jpg' } },
        { tag: 'meta', attrs: { name: 'twitter:card', content: 'summary' } },
        { tag: 'meta', attrs: { name: 'twitter:image', content: 'https://docs.d2rduo.com/duo-og.jpg' } },
        { tag: 'meta', attrs: { name: 'google-adsense-account', content: 'ca-pub-8669340869421850' } },
        { tag: 'meta', attrs: { name: 'naver-site-verification', content: 'eeef38e85aad8bf88417a9b6dcfbdb2e5916cc67' } },
        ...(process.env.NODE_ENV === 'production' ? [
          { tag: 'script', attrs: { async: true, src: 'https://www.googletagmanager.com/gtag/js?id=G-BCTPN16XME' } },
          { tag: 'script', content: 'window.dataLayer = window.dataLayer || []; function gtag(){dataLayer.push(arguments);} gtag("js", new Date()); gtag("config", "G-BCTPN16XME");' },
        ] : []),
      ],
      components: {
        Footer: './src/components/Footer.astro',
        PageTitle: './src/components/PageTitle.astro',
      },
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
        {
          label: "시작 안내",
          translations: { en: "Getting Started" },
          items: [
            { label: "홈 · 소개 및 스크린샷", translations: { en: "Home & Screenshots" }, slug: "index" },
            { label: "시작하기 · 시스템 사양", translations: { en: "Setup & Requirements" }, slug: "getting-started" },
            { label: "단축키 안내", translations: { en: "Hotkeys" }, slug: "hotkeys" },
          ],
        },
        {
          label: "주요 기능",
          translations: { en: "Key Features" },
          items: [
            { label: "랭킹 · 테러존 · 아이템 도구", translations: { en: "Rankings, TZ & Items" }, slug: "features/live-and-items" },
            { label: "전투 HUD · 리포트 · 타이머", translations: { en: "Combat HUD & Farming" }, slug: "features/combat-and-farming" },
            { label: "세팅 캡처 · 백업 · OBS", translations: { en: "Utilities & OBS Streaming" }, slug: "features/utilities-and-streaming" },
          ],
        },
        {
          label: "활용 · 문제 해결",
          translations: { en: "Tips & Troubleshooting" },
          items: [
            { label: "커스텀 꿀팁 · 파일 구조", translations: { en: "Custom Tips & Files" }, slug: "tips-and-files" },
            { label: "문제 해결 FAQ", translations: { en: "Troubleshooting FAQ" }, slug: "faq" },
            { label: "문의 · 피드백 · 후원", translations: { en: "Contact & Support" }, slug: "support" },
          ],
        },
        {
          label: "정책 및 약관",
          translations: { en: "Policies & Legal" },
          items: [
            { label: "개인정보처리방침", translations: { en: "Privacy Policy" }, slug: "privacy" },
            { label: "이용약관", translations: { en: "Terms of Service" }, slug: "terms" },
          ],
        },
        {
          label: "바로가기",
          translations: { en: "External Links" },
          items: [
            { label: "실시간 랭킹 대시보드", translations: { en: "Live Farming Rankings" }, link: "https://d2rduo.com", attrs: { target: '_blank', rel: 'noopener noreferrer' } },
            { label: "유튜브 설명 영상", translations: { en: "YouTube Guide Videos" }, link: "https://www.youtube.com/playlist?list=PLXOw-EUMaVp4", attrs: { target: '_blank', rel: 'noopener noreferrer' } },
          ],
        }
      ],
      // --- AUTO-SIDEBAR-END ---
    }),
  ],
});