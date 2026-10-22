<div align="center">

# 📚 책갈피 — React 독서 기록 SPA

### 버튼을 누르면 새로고침 없이 화면만 스르륵 바뀌는 웹앱 — 책을 적고, 고치고, 지운다

![Mission](https://img.shields.io/badge/Mission-B1--2%20%C2%B7%20185011-222222)
![React](https://img.shields.io/badge/React-19.3-61DAFB?logo=react&logoColor=black)
![Vite](https://img.shields.io/badge/Vite-8.3-646CFF?logo=vite&logoColor=white)
![Router](https://img.shields.io/badge/React%20Router-7.18%20HashRouter-CA4245?logo=reactrouter&logoColor=white)
![Supabase](https://img.shields.io/badge/supabase--js-2.118-3FCF8E?logo=supabase&logoColor=white)
![Vitest](https://img.shields.io/badge/Vitest-60%20passed-6E9F18?logo=vitest&logoColor=white)
![Smoke](https://img.shields.io/badge/headless%20smoke-17%20passed-2B7489)
![Deploy](https://img.shields.io/badge/GitHub%20Pages-%E2%8F%B3%20%EA%B3%84%EC%A0%95%20%EB%8B%A8%EA%B3%84-lightgrey?logo=github)
![Bonus](https://img.shields.io/badge/Bonus-2%2F3-FF385C)

경남 AI/SW 기초 · 웹 기초와 프론트엔드

<img src="docs/screenshots/02-list.png" alt="책갈피 목록 화면 — 상태 필터와 책 카드 4장" width="760">

| 목록 `/items` | 등록 `/items/new` (실시간 미리보기) | 상세 `/items/:id` (저장 알림) |
|:---:|:---:|:---:|
| <img src="docs/screenshots/03-filter.png" width="250"> | <img src="docs/screenshots/06-form-preview.png" width="250"> | <img src="docs/screenshots/07-created.png" width="250"> |

</div>

---

## 🧒 쉽게 말하면

> 옛날 웹사이트는 **메뉴를 누를 때마다 책을 통째로 새로 빌려 오는** 도서관 같았다. 화면이 하얗게 깜빡이고 처음부터 다시 그렸다.
> 요즘 웹사이트(SPA)는 **책 한 권을 받아 놓고 책갈피로 쪽만 넘긴다.** 처음에 한 번 받고, 그다음엔 바뀐 부분만 바꿔 그린다.
> 이 앱은 그렇게 만든 **독서 기록장**이다. 책을 적고(등록) · 보고(조회) · 고치고(수정) · 지운다(삭제). 이 네 가지를 줄여 **CRUD** 라고 부른다.

| 이 앱의 부품 | 일상 비유 |
|---|---|
| **컴포넌트**(`Button`, `BookCard` …) | 레고 블록. 같은 블록을 여러 화면에서 다시 쓴다 |
| **props** | 블록에 붙이는 이름표. 「빨간색으로」「제목은 데미안」처럼 바깥에서 정해 준다 |
| **state** | 블록 안의 메모장. 사용자가 뭔가 하면 고쳐 적고, 고치면 화면이 다시 그려진다 |
| **라우트**(`/items`, `/items/2` …) | 책의 쪽 번호. 주소가 바뀌면 다른 쪽(페이지)을 펼친다 |
| **Supabase** | 인터넷 너머의 공용 책장(데이터베이스). 어느 컴퓨터에서 열어도 같은 기록이 보인다 |
| **memory 모드** | 연습용 개인 공책. 이 브라우저에만 적힌다 — Supabase 계정 없이 화면을 시험할 때 쓴다 |

> [!TIP]
> **처음이면 [준비물](#-준비물) → [따라 하기](#-따라-하기) 두 절만 보면 된다.** 계정 없이 10분 안에 내 컴퓨터에서 앱을 켜 보고 등록·수정·삭제까지 해 본다.
> 그 아래 1~8절은 과제 채점용 기록(요구사항별 구현 위치·증거)이다.

> [!IMPORTANT]
> **지금은 「외부 계정 단계 전 초안」이다.** Supabase 프로젝트와 GitHub 저장소·배포는 아직 만들지 않았다.
> 그래서 「따라 하기」는 **memory 모드**(이 브라우저 localStorage 에 저장하는 개발·테스트 전용 저장소)로 진행한다.
> memory 모드는 **과제의 「원격 CRUD」 요구를 대신하지 않는다.** 원격 CRUD 실측과 배포 URL 은 [☁️ Supabase 연결](#️-supabase-연결--계정-단계)·[🚀 배포](#-배포--github-pages) 절의 ⏳ 칸으로 남겨 두었다.

## 📚 목차
- 처음 하는 사람: [쉽게 말하면](#-쉽게-말하면) · [준비물](#-준비물) · [따라 하기](#-따라-하기) · [Supabase 연결](#️-supabase-연결--계정-단계) · [배포](#-배포--github-pages) · [용어 사전](#-용어-사전)
- 과제 기록: [최종 결과물 점검](#-최종-결과물-점검) · [1. 기본 구성](#1-프로젝트-기본-구성) · [2. 라우팅](#2-라우팅) · [3. 컴포넌트](#3-컴포넌트-설계) · [4. 상태 관리](#4-상태-관리) · [5. CRUD](#5-crud) · [6. 폼 UX](#6-폼-ux) · [7. 이벤트 & 렌더링](#7-react-이벤트--렌더링) · [8. 배포](#8-배포) · [보너스](#-보너스) · [설명](#-설명) · [이렇게 해석했다](#-이렇게-해석했다) · [테스트](#-테스트) · [파일 구성](#-파일-구성)

## 🧰 준비물
계정은 필요 없다. 아래 세 가지만 있으면 「따라 하기」를 끝까지 할 수 있다.

| 필요한 것 | 어떻게 확인하나 | 없으면 |
|---|---|---|
| 💻 컴퓨터 1대 | Windows · macOS · Linux 아무거나 | — |
| ⌨️ 터미널(글자로 명령을 치는 창) | Windows: 시작 메뉴에서 `PowerShell` 검색 · macOS: `⌘ + Space` → `터미널` · Linux: `Ctrl + Alt + T` | 모든 컴퓨터에 이미 들어 있다 |
| 🟩 Node.js 22.12 이상 (+ npm) | 터미널에 `node --version` → `v22.12.0` 이상 숫자가 나오면 OK. `npm --version` 도 숫자가 나와야 한다 | [nodejs.org](https://nodejs.org/) 에서 **LTS** 버전을 받아 설치(npm 이 같이 깔린다). 설치 뒤 터미널을 **껐다 켠다** |
| 🌐 웹 브라우저 | Chrome · Edge · Firefox · Safari 아무거나 | — |

- 라이브러리(React·Vite 등)는 3단계의 `npm install` 한 번으로 자동으로 받는다. 따로 설치할 것은 없다.
- 이 문서의 `npm …` 명령은 Windows PowerShell · macOS · Linux 에서 **똑같이** 친다.
- 배포 단계에서만 **GitHub 계정**과 **Supabase 계정**(둘 다 무료)이 더 필요하다 — 지금은 없어도 된다.

## 🚶 따라 하기
천천히 해도 10~15분이면 끝난다. 각 단계마다 **칠 것 → 나와야 하는 화면 → 무슨 뜻인지** 순서로 적었다.

1. **파일을 받는다.**
   GitHub 저장소 페이지에서 초록색 **[Code]** 버튼 → **[Download ZIP]** 을 누르고 압축을 푼다.
   Git 을 쓸 줄 알면 `git clone <저장소 주소>` 도 된다. (지금은 GitHub 에 올리기 전 초안이라, 올린 뒤 이 자리에 주소가 들어간다.)

2. **터미널에서 그 폴더로 들어간다.** `cd ` 까지 치고(뒤에 빈칸 하나), 압축을 푼 폴더를 터미널 창으로 **끌어다 놓으면** 경로가 자동으로 써진다. 그다음 Enter.
   들어왔는지 확인하려고 파일 목록을 본다.
   ```bash
   # 파일 목록 보기 (Windows PowerShell 에서도 ls 가 된다)
   ls
   ```
   👀 아래 이름들이 보이면 성공이다(순서는 달라도 된다).
   ```text
   docs  index.html  package.json  package-lock.json  README.md  scripts  src  supabase  tests  vite.config.js
   ```
   🆘 `package.json` 이 안 보이면 한 단계 안쪽 폴더에 있는 것이다. 그 폴더를 다시 끌어다 놓는다.

3. **필요한 라이브러리를 받는다.** 처음 한 번만 하면 된다(인터넷 연결 필요, 1분 안쪽).
   ```bash
   # package-lock.json 에 적힌 버전 그대로 node_modules 폴더에 받는다
   npm install
   ```
   👀 마지막 줄이 이렇게 나오면 성공이다(숫자는 조금 달라도 된다).
   ```text
   22 packages are looking for funding
     run `npm fund` for details

   found 0 vulnerabilities
   ```
   💬 무슨 뜻? React·Vite 같은 부품 113개를 `node_modules` 폴더에 받았다. 「funding」 문구는 후원 안내일 뿐 오류가 아니다.
   🆘 `npm: command not found`(또는 `'npm'은(는) … 아닙니다`)가 나오면 Node.js 가 없는 것이다 → 준비물 표대로 설치하고 터미널을 껐다 켠다.

4. **앱을 켠다(memory 모드).** Supabase 계정 없이 이 브라우저에만 저장하는 연습용 모드다.
   ```bash
   # 개발 서버 켜기 — 끌 때는 이 터미널에서 Ctrl + C
   npm run dev:memory
   ```
   👀 이렇게 나오면 성공이다.
   ```text
     VITE v8.3.5   memory   ready in 122 ms

     ➜  Local:   http://localhost:5175/
     ➜  Network: use --host to expose
   ```
   브라우저 주소창에 **`http://localhost:5175/`** 를 치고 Enter. 맨 위에 노란 띠 「개발용 memory 모드 — 데이터는 이 브라우저에만 저장됩니다」가 보이면 맞게 켜진 것이다.
   🆘 `Port 5175 is in use` 가 나오면 이미 켜 둔 서버가 있는 것이다 → 그 터미널을 찾아 `Ctrl + C` 로 끄고 다시 친다.

5. **목록을 본다 — 로딩 → 카드 4장.** 위 메뉴의 **[내 서재]** 를 누른다. 잠깐 빙글빙글 도는 스피너(「목록을 불러오는 중…」)가 보이고, 이어서 예시 책 4권이 카드로 나온다.

   | 로딩 중 | 다 불러온 뒤 |
   |:---:|:---:|
   | <img src="docs/screenshots/01-loading.png" width="360"> | <img src="docs/screenshots/02-list.png" width="360"> |

   이어서 **[다 읽음]** 버튼을 누르면 2권만, 검색칸에 `어린` 을 치면 1권만 남는다. 글자를 칠 때마다 목록이 즉시 바뀐다.
   💬 무슨 뜻? 버튼·검색칸을 건드리면(이벤트) → 「지금 고른 필터」 메모(state)가 바뀌고 → React 가 카드 목록을 다시 그린다(렌더링). 이 앱 전체가 이 한 줄의 반복이다.

6. **상세를 본다.** 카드 **「데미안」** 을 누른다. 주소창이 `…/#/items/2` 로 바뀌고 그 책 한 권의 상세가 나온다.
   💬 무슨 뜻? 주소의 `2` 가 「몇 번 책을 보여 줄지」다. 상세 화면은 주소에서 이 번호를 읽어 그 한 권만 불러온다.

7. **새 기록을 쓴다 — 일부러 틀렸다가 고친다.**
   - 메뉴 **[새 기록]** → 아무것도 안 쓰고 **[저장]** 을 누른다. 제목·지은이 칸이 빨개지고 「제목을 입력하세요.」「지은이를 입력하세요.」가 나온다. 주소는 그대로다(저장 안 됨).
   - 제목 `파친코`, 지은이 `이민진`, 읽기 상태 `다 읽음` 을 고른다. 오른쪽 **미리보기 카드가 한 글자씩 따라 바뀐다.** 별점을 안 고르면 「다 읽은 책은 별점(1~5)을 골라 주세요.」가 나온다 → 별 4개를 누른다.
   - **[저장]** 을 누르면 버튼이 잠깐 「저장 중…」으로 바뀌어 눌리지 않고, 곧 새 책의 상세(`#/items/5`)로 이동하며 오른쪽 아래에 「「파친코」 기록을 저장했습니다.」 알림이 뜬다.

   | 빈 채로 저장 | 입력 중(미리보기) | 저장 성공 |
   |:---:|:---:|:---:|
   | <img src="docs/screenshots/05-validation.png" width="250"> | <img src="docs/screenshots/06-form-preview.png" width="250"> | <img src="docs/screenshots/07-created.png" width="250"> |

8. **고치고 지운다.** 상세에서 **[수정]** → 별 5개 → **[수정 저장]** 하면 상세로 돌아와 별이 5개가 된다.
   이어서 **[삭제]** 를 누르면 바로 지워지지 않고 「이 기록을 삭제할까요? 되돌릴 수 없습니다.」가 나온다. 한 번 더 **[삭제]** 를 누르면 목록으로 돌아가고 카드가 다시 4장이 된다.

   <img src="docs/screenshots/08-delete-confirm.png" alt="삭제 확인 단계" width="520">

9. **없는 주소를 열어 본다.** 주소창 끝을 `#/nope` 로 바꿔 Enter → 「404 — 페이지를 찾을 수 없습니다」. `#/items/999` 는 「999번 기록을 찾을 수 없습니다.」.

10. **빈 상태 · 에러 상태를 일부러 만든다.** 브라우저에서 `F12`(macOS 는 `⌥ + ⌘ + I`) → **Console** 탭에 아래를 한 줄씩 붙여 넣고 Enter. 끝나면 `F5` 로 새로고침한다.
    ```js
    // 모든 요청을 일부러 실패시킨다(memory 모드 전용 시험 스위치)
    localStorage.setItem('booklog.simulate', 'error')
    ```
    👀 목록이 「⚠️ 요청에 실패했습니다. 다시 시도하세요.」와 **[다시 시도]** 버튼으로 바뀐다. 원래대로 돌리려면 아래를 치고 **[다시 시도]** 를 누른다.
    ```js
    // 실패 스위치 끄기
    localStorage.removeItem('booklog.simulate')
    ```
    책을 전부 지운 것처럼 보려면 아래를 치고 `F5` → 「📭 표시할 데이터가 없습니다.」. 예시 4권으로 되돌리려면 `localStorage.clear()` 후 `F5`.
    ```js
    // 저장된 책 목록을 빈 배열로 바꾼다
    localStorage.setItem('booklog.books', '[]')
    ```

    | 요청 실패 | 데이터 없음 | 저장 실패(폼) |
    |:---:|:---:|:---:|
    | <img src="docs/screenshots/11-error.png" width="250"> | <img src="docs/screenshots/10-empty.png" width="250"> | <img src="docs/screenshots/12-submit-error.png" width="250"> |

11. **자동 테스트를 돌린다.** 4단계 서버를 켠 터미널은 그대로 두고, **새 터미널**을 열어 같은 폴더로 들어간 뒤 친다.
    ```bash
    # 저장소·검증·훅·폼·라우트 자동 테스트(브라우저 없이 1~2초)
    npm test
    ```
    👀 마지막에 이렇게 나오면 성공이다.
    ```text
     Test Files  8 passed (8)
          Tests  60 passed (60)
    ```
    💬 무슨 뜻? 사람이 5~10단계에서 눌러 본 것을 컴퓨터가 60가지 경우로 대신 눌러 봤고 전부 기대대로 동작했다.

12. **(확인) 설정 없이 배포용 빌드를 하면 멈추는지 본다.** 배포 환경변수를 빠뜨린 채 올리는 사고를 막는 장치다.
    ```bash
    # Supabase 값 없이 배포용(production) 빌드 — 일부러 실패한다
    npm run build
    ```
    👀 아래처럼 **빌드가 거부되면 정상**이다.
    ```text
    error during build:
    Error: [env 체크] 빌드를 중단합니다(mode=production).
    - VITE_SUPABASE_URL 이 비어 있습니다.
    - VITE_SUPABASE_ANON_KEY 가 비어 있습니다.
    README 「배포」 절의 체크리스트를 확인하세요.
    ```
    memory 모드로 빌드가 되는지만 보려면 `npm run build:memory` 를 친다(끝에 `✓ built in …ms`).

13. **끝!** 서버를 켠 터미널에서 `Ctrl + C` 로 끈다. 여기까지 했으면 이 과제 화면이 하는 일을 다 본 것이다. 진짜 원격 저장소(Supabase)에 붙이는 법은 바로 아래 절에 있다.

## ☁️ Supabase 연결 — 계정 단계
> 🧒 지금까지는 연습용 공책(memory)에 적었다. 이제 인터넷 너머 공용 책장(Supabase)을 하나 만들고, 앱이 그 책장을 쓰게 바꾼다.

> [!NOTE]
> 이 절은 **아직 실행하지 않았다**(계정 단계 전 초안). 절차와 SQL 은 준비돼 있고, 실측 결과는 아래 ⏳ 표에 채워 넣는다.

1. [supabase.com](https://supabase.com/) 에서 가입 → **New project** (이름 예: `booklog`, 지역 `Northeast Asia (Seoul)`).
2. 왼쪽 **SQL Editor** → **New query** → 이 저장소의 [`supabase/schema.sql`](supabase/schema.sql) 전체를 붙여 넣고 **Run**. `books` 테이블·RLS 정책·예시 4권이 생긴다.
3. **Project Settings → API** 에서 `Project URL` 과 `anon public` 키를 복사한다.
4. 예시 파일을 복사해 `.env.local` 을 만들고 두 값을 채운다(`.env.local` 은 `.gitignore` 에 들어 있어 GitHub 에 올라가지 않는다).
   ```bash
   # .env.example → .env.local 복사 (Windows PowerShell 은 copy .env.example .env.local)
   cp .env.example .env.local
   ```
   열어서 이렇게 고친다(자리표시 `<…>` 를 그대로 두면 앱이 「설정이 빠져 있어 앱을 시작할 수 없습니다」 화면을 띄운다).
   ```text
   VITE_DATA_BACKEND=supabase
   VITE_SUPABASE_URL=https://abcdefghijklmn.supabase.co
   VITE_SUPABASE_ANON_KEY=eyJhbGciOi...(복사한 anon 키 전체)
   ```
5. 이번엔 memory 가 아닌 기본 모드로 켠다. 노란 띠가 **없고** 맨 아래가 「데이터 저장소: Supabase」면 원격 저장소에 붙은 것이다.
   ```bash
   # .env.local 의 Supabase 값으로 개발 서버 켜기
   npm run dev
   ```

**원격 CRUD 실측(⏳ Supabase 프로젝트 생성 후 채울 칸)**

| 확인 | 방법 | 결과 |
|---|---|---|
| 목록 조회 | `/items` 에 schema.sql 예시 4권 | ⏳ |
| 상세 조회 | 카드 클릭 → `/items/<id>` | ⏳ |
| 등록 | 새 기록 저장 → Supabase **Table Editor** 에 행이 생겼나 | ⏳ |
| 수정 | 별점 변경 → Table Editor 의 `rating`·`updated_at` 이 바뀌었나 | ⏳ |
| 삭제 | 삭제 → Table Editor 에서 행이 사라졌나 | ⏳ |
| 실패 표시 | `.env.local` 의 anon 키를 일부러 한 글자 바꿔 저장 → 「권한이 없습니다」 | ⏳ |

## 🚀 배포 — GitHub Pages
> 🧒 내 컴퓨터에서만 열리던 앱을 인터넷 주소 하나로 누구나 열 수 있게 올린다. GitHub 가 무료로 웹사이트를 걸어 주는 Pages 를 쓴다.

> [!CAUTION]
> **배포 환경변수 누락 = 불합격.** 과제 원문: 「환경변수 등 설정 누락으로 인해 배포 환경에서 기능이 일부라도 동작하지 않으면 요구사항을 충족하지 못한다.」
> 그래서 이 저장소는 누락을 **세 겹으로** 막는다: ① 워크플로의 `Check deploy secrets` 단계가 Secret 이 비면 실패 → ② `vite.config.js` 가 production 빌드에서 값이 없거나 자리표시면 빌드 중단(따라 하기 12단계) →
> ③ 빌드된 번들에 Supabase 주소가 실제로 들어갔는지 `grep` 으로 확인. 그래도 배포 뒤에는 **아래 체크리스트를 배포 URL 에서 직접** 확인한다.

1. GitHub 에 새 저장소를 만들고 이 폴더를 push 한다(`node_modules`·`dist`·`.env.local` 은 `.gitignore` 라 올라가지 않는다).
2. 저장소 **Settings → Secrets and variables → Actions → New repository secret** 으로 두 개를 등록한다: `VITE_SUPABASE_URL`, `VITE_SUPABASE_ANON_KEY`.
3. **Settings → Pages → Build and deployment → Source** 를 **GitHub Actions** 로 바꾼다.
4. `main` 에 push 하면 [`.github/workflows/pages.yml`](.github/workflows/pages.yml) 이 돈다: Secret 확인 → `npm ci` → `npm test` → `npm run build` → 번들 확인 → 배포.
5. **Actions** 탭의 초록 체크 → `deploy` 단계에 배포 URL(`https://<아이디>.github.io/<저장소>/`)이 나온다.

> **왜 HashRouter 인가?** GitHub Pages 는 정적 파일만 주는 서버라 `/items/2` 라는 파일이 없으면 새로고침 때 404 를 낸다.
> HashRouter 는 주소를 `…/#/items/2` 로 만든다. `#` 뒤는 서버로 가지 않으므로 서버는 늘 `index.html` 하나만 주고, 화면 고르기는 브라우저 안의 React Router 가 한다.
> 같은 이유로 Vite `base` 를 상대 경로 `'./'` 로 두어, 저장소 이름이 무엇이든 `/<저장소>/assets/…` 가 맞게 잡힌다.

**배포 체크리스트(⏳ GitHub·Supabase 단계에서 채울 칸)**

| # | 확인 | 결과 |
|---|---|---|
| 1 | Secrets 2개 등록, Actions 의 `Check deploy secrets` 통과 | ⏳ |
| 2 | Actions 의 `Verify env was baked into bundle` 통과 | ⏳ |
| 3 | 배포 URL 에서 노란 「memory 모드」 띠가 **없다**, 맨 아래 「데이터 저장소: Supabase」 | ⏳ |
| 4 | 배포 URL 에서 목록·상세 조회 | ⏳ |
| 5 | 배포 URL 에서 등록·수정·삭제 → Supabase Table Editor 에 반영 | ⏳ |
| 6 | 배포 URL 에서 `#/items/1` 을 새로고침해도 404 가 아니다 | ⏳ |
| 7 | 다른 컴퓨터(또는 휴대폰)에서 같은 URL 로 같은 데이터가 보인다 | ⏳ |
| 8 | 제출: 배포 URL + GitHub 저장소 URL | ⏳ |

---

## ✅ 최종 결과물 점검
원문 「2. 최종 결과물」 5개 조건과 지금 상태.

| 조건 | 상태 | 근거 |
|---|:---:|---|
| 1. 라우팅이 있는 SPA, 라우트 5개 이상 | ✅ | 7개 — [2. 라우팅](#2-라우팅) |
| 2. 핵심 데이터 CRUD + 목록·상세 | ✅ 화면·코드 / ⏳ 원격 실측 | memory 로 한 바퀴 실측, Supabase 구현은 가짜 fetch 로 요청 모양 검증 — [5. CRUD](#5-crud) |
| 3. 폼 검증 + 에러 표시 + 제출 중 상태 | ✅ | [6. 폼 UX](#6-폼-ux) |
| 4. 로딩/에러/빈 상태 일관 처리, 상태 분리 | ✅ | `AsyncView` 하나로 5개 데이터 화면 — [3](#3-컴포넌트-설계)·[4](#4-상태-관리) |
| 5. 배포 URL + GitHub URL + README(실행법·스택) | ⏳ 배포 / ✅ README | 워크플로·체크리스트 준비 — [8. 배포](#8-배포) |

## 1. 프로젝트 기본 구성
> 🧒 장난감 상자를 「완성된 장면(pages)」 「레고 블록(components)」 「도구(hooks·lib)」 칸으로 나눠 담았다.

- React 19 + Vite 8, JavaScript(JSX). 스타일은 순수 CSS 한 장(`src/styles.css`).
- 주제: **독서 기록**. 핵심 데이터는 「책 기록」 하나 — `{ id, title, author, status(wish·reading·done), rating(0~5), memo, createdAt, updatedAt }` (`src/lib/books.js`).
- 폴더 역할 분리:

| 폴더 | 역할 | 들어 있는 것 |
|---|---|---|
| `src/pages/` | 라우트 하나 = 파일 하나(화면 조립) | `HomePage` `BookListPage` `BookDetailPage` `BookCreatePage` `BookEditPage` `AboutPage` `NotFoundPage` (+ 라우터 밖 `ConfigErrorPage`) |
| `src/components/` | 재사용 UI(데이터를 직접 불러오지 않음) | 18개 — [3절](#3-컴포넌트-설계) |
| `src/hooks/` | 커스텀 훅(상태 + 데이터 흐름) | `useItems` `useItemDetail` `useAsyncAction` `useBookForm` |
| `src/lib/` | React 와 무관한 순수 로직 | `config`(환경변수) · `validateBook`(검증) · `repository/`(저장소) |
| `src/context/` | 전역 상태 | `RepositoryContext`(저장소 주입) · `NotificationContext`(알림) |

- 공통 레이아웃: `src/components/Layout.jsx` — 머리글(로고 + 메뉴 4개) · 본문(`<Outlet/>`) · 꼬리말 · 알림. `App.jsx` 에서 모든 라우트를 이 레이아웃 안에 넣었다(404 포함).

```mermaid
flowchart TD
    main["main.jsx<br/>readConfig(env)"] -->|설정 누락| CE["ConfigErrorPage"]
    main -->|정상| App["App<br/>RepositoryProvider · NotificationProvider · HashRouter"]
    App --> L["Layout<br/>헤더/메뉴 · Outlet · 알림"]
    L --> P1["/ HomePage"] & P2["/items BookListPage"] & P3["/items/new BookCreatePage"] & P4["/items/:id BookDetailPage"] & P5["/items/:id/edit BookEditPage"] & P6["/about AboutPage"] & P7["* NotFoundPage"]
    P2 --> H1(["useItems"])
    P1 --> H1
    P4 --> H2(["useItemDetail(id)"])
    P5 --> H2
    P3 & P4 & P5 --> H3(["useAsyncAction"])
    H1 & H2 & H3 --> R{{"repository<br/>list · get · create · update · remove"}}
    R -->|VITE_DATA_BACKEND=supabase| S[("Supabase books 테이블")]
    R -->|memory 개발·테스트| M[("localStorage")]
```

## 2. 라우팅
> 🧒 주소(쪽 번호)마다 펼칠 화면을 정한 표가 있다. 표에 없는 주소면 「그런 쪽은 없어요(404)」 화면을 편다.

`src/App.jsx` 의 `AppRoutes` — React Router 7, 배포는 `HashRouter`(이유는 [배포 절](#-배포--github-pages)).

| 주소 | 페이지 | 하는 일 |
|---|---|---|
| `/` | `HomePage` | 상태별 권수 + 최근 기록 3권 |
| `/items` | `BookListPage` | **목록** — 필터·검색, 카드 클릭 → 상세 |
| `/items/new` | `BookCreatePage` | 등록 폼 |
| `/items/:id` | `BookDetailPage` | **상세** — `useParams()` 의 `id` 로 1건 조회, 수정·삭제 |
| `/items/:id/edit` | `BookEditPage` | 수정 폼(기존 값 채움) |
| `/about` | `AboutPage` | 소개 · 기술 스택 · 지금 저장소 |
| `*` | `NotFoundPage` | 잘못된 주소 → 404 |

- 네비게이션: 머리글 `NavLink` 4개(홈·내 서재·새 기록·소개), 지금 페이지는 초록 배경(`active`).
- 증거: `tests/App.test.jsx` 「공통 헤더의 메뉴 4개」·「없는 주소는 404」·「/items/:id 는 주소의 id 로 1건」, 스모크 「#/nope → 404」·「딥링크 #/items/1 직접 열기」.
- `/items/abc`·`/items/999` 처럼 형식은 맞는데 없는 책은 404 가 아니라 상세 안의 「…번 기록을 찾을 수 없습니다.」 빈 상태로 보여 준다(주소 자체는 있는 라우트이므로).

## 3. 컴포넌트 설계
> 🧒 같은 모양을 매번 새로 깎지 않고 블록으로 만들어 끼운다. 블록은 이름표(props)에 따라 색·글자·동작이 달라진다.

**재사용 컴포넌트 18개**(`src/components/`) — 각각 prop 으로 표시나 동작이 바뀐다.

| 컴포넌트 | 바뀌게 하는 prop | 어떻게 바뀌나 |
|---|---|---|
| `Button` | `variant` `size` `loading` `disabled` | 색·크기, `loading` 이면 스피너 + 비활성 |
| `TextField` | `label` `value` `error` `maxLength` `multiline` | 한 줄/여러 줄, 오류 글씨·빨간 테두리, 글자수 |
| `SelectField` | `options` `value` `error` | 고를 수 있는 항목 |
| `RatingStars` | `value` `onChange` | `onChange` 있으면 누르는 입력, 없으면 읽기 전용 별 |
| `StatusBadge` | `status` | 글자(읽고 싶음/읽는 중/다 읽음)·색 |
| `Card` | `title` `footer` `className` | 머리말·꼬리말 칸 유무 |
| `Alert` | `tone` | 색, `error` 면 `role="alert"` |
| `Loading` | `message` | 「무엇을」 불러오는 중인지 |
| `ErrorState` | `message` `detail` `onRetry` | 원인 표시, `onRetry` 있으면 [다시 시도] |
| `EmptyState` | `message` `icon` `action` | 문구·아이콘·다음 행동 버튼 |
| `AsyncView` | `status` `isEmpty` `error` … | 로딩/에러/빈/내용 중 하나를 그림 |
| `BookCard` | `book` `compact` | 책 내용, 짧은 카드(홈) |
| `BookList` | `books` `compact` | 카드 목록 |
| `FilterBar` | `status` `query` `counts` | 눌린 버튼·개수 |
| `BookForm` | `initialValues` `submitLabel` `submitting` `submitError` | 등록/수정 겸용, 제출 중·실패 표시 |
| `ConfirmButton` | `label` `confirmMessage` `loading` | 1단계 버튼 ↔ 확인 칸 |
| `Layout` | `backend` | memory 모드면 노란 띠 |
| `NotificationArea` | (Context 구독) | 전역 알림 목록 |

- **페이지 ↔ UI 분리 기준**: 저장소·라우터(`useParams`·`useNavigate`)를 만지는 것은 `pages/` 만. `components/` 는 받은 props 로 그리기만 한다(예외: `BookCard`·`Layout` 의 `<Link>`, `NotificationArea` 의 알림 Context — 표시용).
- **로딩/에러/빈 상태 통일**: `Loading`·`ErrorState`·`EmptyState` 를 `AsyncView` 하나로 묶었다. 데이터를 읽는 5개 화면(홈·목록·상세·수정·그리고 목록의 「조건에 맞는 기록 없음」)이 같은 컴포넌트를 쓴다 — 페이지마다 따로 만든 스피너·에러 문구가 없다.
- 기본 문구는 원문 결과 예시 그대로: 빈 상태 「표시할 데이터가 없습니다.」, 에러 「요청에 실패했습니다. 다시 시도하세요.」

## 4. 상태 관리
> 🧒 「누가 이 메모를 들고 있어야 하나?」를 정했다. 여러 화면이 같이 보는 건 위쪽(공용 칠판)에, 한 화면만 쓰는 건 그 화면 안에 둔다.

| 상태 | 어디에 | 무엇으로 |
|---|---|---|
| 폼 입력값(controlled input) | `BookForm` 안 | `useBookForm` → `useState({title, author, status, rating, memo})`, 칸은 `value`·`onChange` 로만 연결 |
| 목록 데이터 + 로딩/에러 | 목록·홈 페이지 | `useItems()` → `{ items, status, error, reload }` |
| 상세 데이터 + 로딩/에러/없음 | 상세·수정 페이지 | `useItemDetail(id)` → `{ item, status, error, reload }` |
| 저장·삭제 진행 중/실패 | 등록·수정·상세 페이지 | `useAsyncAction(fn)` → `{ run, pending, error }` |
| 필터·검색어 | `BookListPage` | `useState` 2개. 거른 결과는 state 로 따로 두지 않고 `useMemo` 로 계산 |
| 삭제 확인 단계 | `ConfirmButton` 안 | `useState(false)` |
| 알림(전역) | `NotificationContext` | 페이지를 옮겨도 남아야 해서 앱 맨 위 |
| 저장소(Supabase/memory) | `RepositoryContext` | 앱 시작 때 1번 정해 아래로 주입 |

- **커스텀 훅으로 분리한 데이터 흐름**: `useItems()`, `useItemDetail(id)` (원문 예시 이름 그대로) + `useAsyncAction`, `useBookForm`.
- 상태는 한 줄(`status: 'loading' | 'success' | 'error' | 'notfound'`)로 둔다. `isLoading`·`isError` 를 따로 두면 「로딩 중이면서 에러」 같은 불가능한 조합이 생길 수 있어서다.

## 5. CRUD
> 🧒 책장에 책을 꽂고(등록) · 찾아 보고(조회) · 메모를 고치고(수정) · 빼는(삭제) 네 동작. 화면은 「책장이 어디 있는지」 몰라도 되게 창구(repository) 하나만 통한다.

- **저장소 약속(인터페이스)** — `list() · get(id) · create(input) · update(id, input) · remove(id)`, 실패는 전부 `RepositoryError`(사람이 읽을 한국어 `message`).
  - **원격 구현** `src/lib/repository/supabaseRepository.js` — Supabase `books` 테이블. 스키마·RLS 는 [`supabase/schema.sql`](supabase/schema.sql).
  - **개발·테스트 전용** `memoryRepository.js` — localStorage 저장, 원격처럼 400ms 늦게 답하고 실패를 흉내 낼 수 있다. **로컬 검증용이며 제출 기준이 아니다.**
  - 어느 쪽을 쓸지는 `VITE_DATA_BACKEND`(기본 `supabase`)가 정한다 — `src/lib/repository/index.js`.

| 동작 | 화면 흐름 | Supabase 요청(가짜 fetch 테스트로 확인) |
|---|---|---|
| 목록 조회 | `/items` 카드 렌더링 | `GET /rest/v1/books?order=created_at.desc,id.desc` |
| 상세 조회 | `/items/:id` → `useParams` → `get(id)` | `GET /rest/v1/books?id=eq.7` (숫자가 아닌 id 는 요청하지 않고 「없음」) |
| 등록 | 폼 → 제출 → **상세로 이동** + 알림 | `POST /rest/v1/books` (`Prefer: return=representation`) |
| 수정 | 폼(기존 값) → 제출 → **상세로 이동** + 알림 | `PATCH /rest/v1/books?id=eq.7` |
| 삭제 | 확인 → **목록으로 이동**(다시 불러와 갱신) + 알림 | `DELETE /rest/v1/books?id=eq.7` |

- RLS 가 수정·삭제를 막으면 PostgREST 는 오류가 아니라 「0행 처리」로 답한다. 그래서 수정·삭제는 돌려받은 행 수가 0이면 「…권한(RLS)이 없습니다」로 실패 처리한다(조용히 성공한 척하지 않기).
- 실측: memory 모드에서 등록→수정→삭제 한 바퀴(스모크 · `tests/App.test.jsx`), Supabase 쪽은 ⏳ [원격 CRUD 실측 표](#️-supabase-연결--계정-단계).

```mermaid
sequenceDiagram
    actor U as 사용자
    participant F as BookForm
    participant P as BookCreatePage
    participant A as useAsyncAction
    participant R as repository
    participant N as NotificationContext
    U->>F: 입력(onChange)
    F->>F: setValues → 미리보기 다시 그림
    U->>F: [저장] 클릭(onSubmit)
    F->>F: validateBook — 실패면 오류 표시 후 멈춤
    F->>P: onSubmit(다듬은 값)
    P->>A: run(values)
    A->>A: pending=true → 버튼 「저장 중…」 비활성
    A->>R: create(values)
    alt 성공
        R-->>A: 새 기록 {id: 5, …}
        A-->>P: { ok: true, result }
        P->>N: notify("「파친코」 기록을 저장했습니다.")
        P->>P: navigate('/items/5')
    else 실패(네트워크·권한)
        R-->>A: RepositoryError
        A-->>F: error → 「저장에 실패했습니다. …」, 버튼 다시 활성
    end
```

## 6. 폼 UX
> 🧒 빈칸이면 「여기 채워 주세요」라고 칸 바로 밑에 알려 주고, 보내는 중엔 버튼을 잠가 두 번 안 눌리게 하고, 실패하면 실패했다고 말한다.

| 원문 요구 | 구현 | 증거 |
|---|---|---|
| 필수값 검증(비면 제출 불가) | `validateBook` — 제목·지은이 필수(공백만도 거부), 길이 100/50/1000, 「다 읽음」이면 별점 1~5 | `tests/validateBook.test.js`, 스크린샷 05 |
| 에러 메시지를 필드 근처·상단에 | 칸 바로 아래 빨간 글씨(`TextField` `error`) + 폼 맨 위 「입력값을 확인하세요 — N개 항목…」 | `tests/BookForm.test.jsx` |
| 제출 중 「진행 중」 표시 | `Button loading` → 스피너 + 「저장 중…」 + 비활성, 입력칸도 비활성. `useAsyncAction` 이 두 번 클릭을 무시 | 스모크 「제출 중 저장 중… + 버튼 비활성」 |
| 요청 실패를 화면에 | 폼 위 `Alert` 「저장에 실패했습니다. (원인)」, 버튼 다시 활성 · 삭제 실패는 상세 카드 안에 | 스크린샷 12, `tests/App.test.jsx` 「삭제가 실패하면」 |

- 오류는 **한 번 건드린 칸**이나 **제출을 눌러 본 뒤**에만 보여 준다(처음 열자마자 빨간 글씨가 가득하지 않게).
- 같은 `validateBook` 을 저장소도 한 번 더 부른다 — 화면을 우회한 값도 저장되지 않는다. DB 에도 같은 `check` 제약을 걸었다(`schema.sql`).

## 7. React 이벤트 & 렌더링
> 🧒 누르거나(클릭) 치면(입력) → 메모(state)가 바뀌고 → 화면이 따라 바뀐다. 이 앱에서 그게 눈에 보이는 곳을 7군데 골랐다.

| # | 이벤트 | 바뀌는 state | 렌더링 변화 | 위치 |
|---|---|---|---|---|
| 1 | 필터 버튼 클릭 / 검색어 입력 | `statusFilter` · `query` | 카드 목록 · 「N권 표시 중」 · 0건이면 「조건에 맞는 기록이 없습니다.」 | `BookListPage` + `FilterBar` |
| 2 | 폼 칸에 입력 | `values` | 칸 내용 · 글자수 `3/100` · **미리보기 카드** | `BookForm` |
| 3 | 별 클릭 | `values.rating` | 별 색 · 「4 / 5」 · 미리보기 별 | `RatingStars` |
| 4 | [저장] 클릭 | `submitted` · `pending` | 오류 글씨 / 「저장 중…」 비활성 버튼 | `BookForm` · `useAsyncAction` |
| 5 | 저장·삭제 성공 | 전역 `notifications` | 오른쪽 아래 알림(3초 뒤 사라짐) | `NotificationContext` |
| 6 | [삭제] 클릭 | `asking` | 「이 기록을 삭제할까요?」 확인 칸 | `ConfirmButton` |
| 7 | [다시 시도] 클릭 | `reloadKey` → `status` | 에러 → 스피너 → 목록 | `useItems.reload` |

```mermaid
flowchart LR
    E["이벤트<br/>클릭·입력·제출"] --> H["핸들러<br/>onClick / onChange / onSubmit"]
    H --> S["setState<br/>값 교체"]
    S --> R["React 가 그 컴포넌트를<br/>다시 실행(리렌더링)"]
    R --> V["바뀐 부분만<br/>실제 화면에 반영"]
    V -. 사용자가 보고 다음 행동 .-> E
```

## 8. 배포
> 🧒 인터넷 주소에서도 똑같이 되게 올린다. 「열쇠(환경변수)」를 빠뜨리면 그 주소에서는 책장이 안 열리니, 빠뜨리면 아예 못 올리게 막아 두었다.

- 배포 대상: **GitHub Pages**(사용자 결정 — 원문 예시의 Vercel/Netlify 대신). 원문은 「외부에서 접속 가능한 URL」을 요구하므로 Pages URL 로 충족한다.
- 워크플로 `.github/workflows/pages.yml`: Secret 확인 → `npm ci` → `npm test` → `npm run build` → 번들에 Supabase 주소 포함 확인 → Pages 업로드·배포. 환경변수는 Actions secrets 로만 주입(코드·저장소에 키 없음).
  Secret 은 필요한 단계(확인·빌드·번들 확인)에만 넘기고, 배포 권한(`pages: write`·`id-token: write`)은 `deploy` 잡에만 준다 — 의존성 설치·테스트 코드가 배포 토큰을 만질 수 없게.
- 로컬에서 재현해 본 것: Secret 확인 단계의 셸 스크립트를 그대로 떼어 돌려 **누락 → exit 1 / 채움 → exit 0**, 가짜 값으로 `npm run build` 후 `grep` 단계 **통과**, 값 없이 `npm run build` → **빌드 거부**(따라 하기 12단계).
- 원격 동작(목록/상세 조회 · 등록/수정/삭제)은 ⏳ — [배포 체크리스트](#-배포--github-pages).
- `.env` 보안: `.gitignore` 에 `.env` · `.env.local` · `.env.*.local` · `.env.production`. 커밋된 `.env.example` 은 자리표시만, `.env.memory` 는 `VITE_DATA_BACKEND=memory` 한 줄(비밀 없음).

> [!WARNING]
> **anon key 는 「비밀」이 아니다.** Vite 는 `VITE_` 로 시작하는 값을 번들 JS 에 그대로 넣으므로 배포 페이지를 연 누구나 볼 수 있다. 실제 보호는 **RLS 정책**이 한다.
> 이 과제의 `schema.sql` 은 인증 없이 CRUD 를 보이려고 `anon` 에게 `books` 의 읽기·쓰기·수정·삭제를 **모두 허용**했다 — 배포 URL 을 아는 사람은 누구나 모든 행을 바꾸거나 지울 수 있다는 뜻이다.
> 그래서 개인정보·중요 데이터는 넣지 않는다. 막으려면 Auth 를 붙이고 `user_id = auth.uid()` 정책으로 바꾼다(`schema.sql` 주석의 「인증 버전」, 보너스 3).
> 반대로 **`service_role` 키는 절대 프런트엔드·`.env.local`·Secrets(Pages 용)에 넣지 않는다** — RLS 를 무시하는 관리자 키다.

## 🎁 보너스

| 보너스 | 상태 | 구현 |
|---|:---:|---|
| 1. 전역 상태 | ✅ | `NotificationContext` — 저장·수정·삭제 알림을 앱 전체가 공유(페이지 이동 뒤에도 보임). `RepositoryContext` 도 전역 주입 |
| 2. 성능 최적화 | ✅ | `React.memo(BookCard)` — 검색어를 칠 때 책이 그대로인 카드는 건너뜀 · `useMemo`(거른 목록·개수·Context value·검증 결과) · `useCallback`(`reload`·`notify`·저장 함수) · supabase-js 지연 로딩(memory 모드는 216 kB 덜 받음) |
| 3. 인증 + 보호 라우트 | ⏳ 안 함 | Supabase Auth 프로젝트가 필요해 계정 단계로 미룸. RLS 「인증 버전」 SQL 만 `schema.sql` 주석으로 준비 |

## 📝 설명
원문 「3. 과제 목표」 다섯 가지를 이 코드로 답한다.

| 질문 | 답(이 코드의 실제 예) |
|---|---|
| 컴포넌트가 왜 필요하고, 어떤 기준으로 쪼갰나 | 같은 모양·같은 규칙을 한 곳에서 고치려고. 기준은 셋: ① **두 곳 이상에서 쓰이면** 뺀다(`Loading`·`ErrorState`·`EmptyState` 는 5개 화면, `BookForm` 은 등록·수정) ② **하는 일이 다르면** 나눈다 — 데이터를 불러오는 `pages/` 와 받은 props 로 그리기만 하는 `components/` ③ **상태 범위가 다르면** 나눈다 — 삭제 확인(`asking`)은 `ConfirmButton` 안에만 있으면 되니 그 안으로. |
| props 와 state 차이, 상태를 어디에 뒀나 | props 는 부모가 넣어 주는 **읽기 전용 값**(`<StatusBadge status="done"/>`), state 는 컴포넌트가 **스스로 바꾸는 값**(`useState`). 필터는 `BookListPage` 의 state 이고 `FilterBar` 에는 props(`status`, `onStatusChange`)로 **내려 준다(하향)**. `FilterBar` 는 버튼이 눌리면 `onStatusChange('done')` 을 불러 **올려 보낸다(상향)** — 값을 고치는 건 늘 주인(페이지)이다. 여러 페이지가 같이 쓰는 알림만 Context(맨 위)로 올렸다. |
| useEffect 는 언제·어떤 의존성으로 실행되고 데이터 요청과 무슨 관계인가 | 컴포넌트가 **화면에 그려진 뒤** 실행되고, 의존성 배열 값이 바뀌었을 때만 다시 실행된다. `useItemDetail` 은 `[repository, id, reloadKey]` — 처음 그릴 때 1번, 주소의 `id` 가 바뀌면(다른 책으로 이동) 1번, [다시 시도]로 `reloadKey` 가 오르면 1번 요청한다. 정리 함수에서 `ignore = true` 로 해 두어 **늦게 도착한 옛 응답이 새 화면을 덮지 않게** 한다(`tests/hooks.test.jsx` 「늦게 도착한 옛 응답은 버린다」). 요청을 렌더링 중에 바로 하지 않는 이유는 렌더링마다 요청이 무한히 반복되기 때문이다. |
| 비동기 흐름의 로딩/성공/실패/빈 상태를 UI 로 어떻게 표현했나 | 훅이 `status` 하나(`loading → success / error / notfound`)를 주고, `AsyncView` 가 그걸 보고 `Loading`(스피너) · `ErrorState`(원문 문구 + 원인 + [다시 시도]) · `EmptyState`(「표시할 데이터가 없습니다.」) · 내용 중 하나만 그린다. 버튼으로 시작하는 저장·삭제는 `useAsyncAction` 의 `pending`(버튼 「저장 중…」 비활성) · `error`(폼 위 빨간 상자)로 보인다. 스크린샷 01·10·11·12. |
| 「하나의 기능」에서 라우팅 → 컴포넌트 → 상태 → 이벤트 → 렌더링 연결 | 「새 기록 저장」: ① **라우팅** `/items/new` → `BookCreatePage` ② **컴포넌트** 페이지가 `BookForm` 을 `initialValues={EMPTY_BOOK}` 로 그림 ③ **상태** `useBookForm` 의 `values`, `useAsyncAction` 의 `pending` ④ **이벤트** 입력(`onChange` → `setField`) · 제출(`onSubmit` → 검증 → `run(create)`) ⑤ **렌더링** 미리보기·오류·「저장 중…」이 바뀌고, 성공하면 `navigate('/items/5')` → 다시 ① 라우팅으로 돌아가 `BookDetailPage` 가 `useItemDetail('5')` 로 새 기록을 그린다. 위 [시퀀스 다이어그램](#5-crud) 참고. |

## 🤔 이렇게 해석했다
원문이 정하지 않았거나 이 저장소 사정으로 정한 것.

- **배포처**: 원문 예시는 Vercel/Netlify 지만 「외부에서 접속 가능한 URL」이 요건이라 **GitHub Pages** 로 했다(사용자 결정). Pages 는 SPA 경로 새로고침을 몰라서 `HashRouter` + `base: './'` 로 맞췄다. 그래서 주소에 `#` 이 붙는다(`/items` → `#/items`) — 원문의 `/items`, `/items/:id` 라우트와 같은 것으로 본다.
- **「CRUD 는 반드시 원격 기준」 vs 계정 없는 초안**: 데이터 계층을 저장소 인터페이스로 나눠 **Supabase 구현이 기본값**이고, memory 구현은 개발·테스트 전용으로만 쓴다. 배포 빌드(production)는 memory 를 쓸 수 없게 막았다. 원격 실측은 ⏳.
- **「재사용 컴포넌트」**: 「prop 1개 이상으로 동작·표시가 바뀌는 것」으로 셌다 → 18개 중 17개가 직접 prop 을 받고, `NotificationArea` 는 Context 로 바뀐다.
- **라우트 수**: `*`(NotFound)도 라우트로 세면 7개, 빼도 6개로 5개 이상.
- **React 버전**: 「React 18 이상」 → 지금 최신 안정판 19.3 을 썼다. 쓰는 API(`useState`·`useEffect`·`useMemo`·`useCallback`·`memo`·`useId`·Context)는 18 에도 다 있다.
- **별점 규칙**: 원문은 필수값만 요구하지만, 검증이 「필드끼리 엮이는」 예를 보이려고 「다 읽음이면 별점 필수」를 넣었다.
- **삭제 확인**: `window.confirm` 대신 화면 안 2단계 버튼 — 브라우저 팝업은 자동 테스트에서 따로 처리해야 하고 모양을 바꿀 수 없어서.

## 🧪 테스트
- 단위·컴포넌트 테스트: `npm test` → **8 파일 60개 통과**(Vitest 5 + Testing Library + jsdom).

| 파일 | 확인하는 것 |
|---|---|
| `tests/config.test.js` | 환경변수 해석, 자리표시 거부, production+memory 빌드 차단 |
| `tests/validateBook.test.js` | 필수값·길이·상태·별점 규칙 |
| `tests/memoryRepository.test.js` | CRUD 한 바퀴, 복사본 반환, localStorage 유지·깨진 값 복구, 실패 시뮬레이션 |
| `tests/supabaseRepository.test.js` | 가짜 fetch 로 실제 HTTP 요청(경로·`id=eq.7`·메서드·본문·헤더), RLS 0행 → 실패, 401/42501/PGRST205/네트워크 오류 문구 |
| `tests/hooks.test.jsx` | `useItems` 로딩→성공/실패→재시도, `useItemDetail` id 변경·없는 id·늦은 응답 무시 |
| `tests/BookForm.test.jsx` | 오류 표시 시점, controlled input·미리보기, 별점 규칙, 제출 중 비활성, 실패 표시 |
| `tests/App.test.jsx` | 메뉴·404·상세 라우트, 로딩/에러/빈 상태, 필터, 등록→수정→삭제, 삭제 실패 |
| `tests/ocr-regressions.test.jsx` | 코드 리뷰(OCR) 1·2차가 찾은 문제 재현 — 고치기 전엔 실패, 지금은 통과(아래 표) |

- headless 브라우저 스모크: `npm run smoke`(`scripts/smoke.mjs`, playwright-core + 이미 설치된 Chrome/Chromium — 브라우저를 따로 내려받지 않는다). memory 모드 **배포용 빌드**를 띄워 17개 확인 + 스크린샷 12장(`docs/screenshots/`).
  먼저 빌드해 서버를 띄우고(터미널 1), 다른 터미널에서 스모크를 돌린다.
  ```bash
  # 터미널 1: memory 빌드 → 미리보기 서버(http://localhost:5175/)
  npm run build:memory && npm run preview
  # 터미널 2: 스모크(Chrome 경로가 다르면 CHROME_PATH=… 를 앞에 붙인다)
  npm run smoke
  ```
  👀 실제 실행 결과(Linux, Chromium headless).
  <details>
  <summary><b>스모크 출력 펼치기</b> — 17개 확인</summary>

  ```text
  ✓ /items 로딩 중 스피너 표시
  ✓ /items 카드 4장 렌더링
  ✓ 필터 「다 읽음」 → 2장, 검색 「어린」 → 1장
  ✓ 카드 클릭 → #/items/2 상세
  ✓ 빈 폼 제출 → 필수값 오류, 이동 없음
  ✓ 입력 → 미리보기 카드 즉시 갱신, 상태 「다 읽음」이면 별점 필수
  ✓ 제출 중 「저장 중…」 + 버튼 비활성
  ✓ 저장 성공 → #/items/5 이동 + 알림
  ✓ 수정 → 별점 5점으로 갱신 후 상세로 이동
  ✓ 삭제 확인 → #/items 이동, 목록 4장으로 갱신
  ✓ #/nope → 404, #/items/999 → 「찾을 수 없습니다」
  ✓ 데이터 0건 → 「표시할 데이터가 없습니다.」
  ✓ 요청 실패 → 「요청에 실패했습니다. 다시 시도하세요.」
  ✓ 「다시 시도」 → 재요청 성공
  ✓ 저장 실패 → 「저장에 실패했습니다」 표시, 버튼 다시 활성
  ✓ 딥링크 #/items/1 직접 열기
  ✓ 페이지 JS 오류 0건

  스모크 17개 확인 통과 (http://localhost:5175/)
  ```

  </details>

- 실행 환경: Arch Linux(커널 7.2), Node.js 26.12, npm 11.20, Chromium(시스템).

### 코드 리뷰(OCR)로 고친 것
> 🧒 다른 눈(자동 코드 리뷰)에게 보여 주고, 지적마다 **직접 재현해 본 뒤 맞는 것만** 고쳤다.

1차 리뷰(데이터 계층·훅·컴포넌트·페이지 커밋 범위) 지적 11건 중 6건을 재현해 고쳤다(`31d4baa`).

| 지적 | 재현 | 고친 내용 |
|---|---|---|
| 상세에서 주소 id 가 바뀐 **첫 렌더**에 옛 책이 「성공」으로 남음 → 그 순간 [삭제]가 새 id 를 지울 수 있음 | 렌더마다 기록해 `id=2` 인데 `item.id=1`·`success` 인 렌더 확인 | 결과에 요청 key(id·재시도 번호)를 붙여 key 가 다르면 loading(`useItemDetail`·`useItems`) |
| memory 저장소가 localStorage 쓰기 실패를 성공으로 숨김 → 다음 조회에서 방금 만든 기록이 사라짐 | 용량 초과를 흉내 낸 storage 로 등록 → 성공했는데 목록 4권 | 쓰기 실패면 `RepositoryError`, 메모리 값 그대로 |
| 시뮬레이션 스위치 `getItem` 이 예외를 던지면 모든 요청 실패 | 예외 storage 로 `list()` 거부 | 스위치 읽기를 `try/catch` |
| `https://x.supabase.co:abc` 가 설정 검사 통과 | `readConfig` 문제 0건 | 정규식 → `URL` 파서, 경로 붙은 주소도 거부 |
| `SelectField` 오류가 select 와 연결 안 됨 · 읽기 전용 별점에 접근 가능한 이름 없음 | `aria-invalid` 없음 · `role=img` 없음 | 둘 다 추가 |

1차 반려 5건: ① 서버 오류 원문을 화면에 보임 — 작은 글씨 `detail` 로 일부러 보여 주는 진단 정보(학습용, 비밀값 없음) ② 소개 페이지 「localStorage」 문구 — 저장소 접근이 막힌 드문 브라우저만 해당, 그때도 같은 탭에선 동작 ③ 라우트 경로 상수화 — 7개 라우트 규모에선 과함 ④ supabase-js 받는 동안 빈 화면 — 첫 JS 를 받는 동안과 같은 종류의 순간(56 kB gzip) ⑤ anon 전체 허용 RLS — 원문이 RLS 를 필수로 두지 않았고, [배포 절 경고](#8-배포)와 `schema.sql` 에 의미·대안을 적은 의도된 선택.

**2차 리뷰**(워크플로·스모크·1차 수정 범위) 지적 7건 중 6건 반영(1건은 다른 지적과 같은 내용, `6878dfb`).

| 지적 | 재현·확인 | 고친 내용 |
|---|---|---|
| `useItemDetail` 결과 꼬리표에 저장소가 빠짐 → 저장소가 바뀐 첫 렌더에 옛 저장소 기록이 「성공」 | 저장소를 바꿔 다시 그려 success 렌더 확인 | 꼬리표에 `repository` 추가(2건이 같은 지적) |
| `https://x.supabase.co?`·`…#` 가 설정 검사 통과 | `readConfig` 문제 0건 | 빈 `?`·`#` 도 거부 |
| 워크플로 전체에 배포 권한 · 모든 단계에 Secret | YAML 확인 | 권한은 `deploy` 잡에만, Secret 은 필요한 단계에만, 잡 `timeout-minutes` |
| 딥링크 새 탭의 JS 오류를 스모크가 안 봄 | 코드 확인 | 새 탭에도 `pageerror` 수집 |

## 📁 파일 구성
아래는 저장소에 커밋된 파일만 적은 것이다(`node_modules`·`dist`·`.env.local` 은 `.gitignore`).

```text
.
├── .github/workflows/pages.yml   # GitHub Pages 배포(Secret 확인 → 테스트 → 빌드 → 배포)
├── supabase/schema.sql           # books 테이블 · updated_at 트리거 · RLS 정책 · 예시 4권
├── .env.example                  # .env.local 만들 때 복사할 자리표시
├── .env.memory                   # memory 모드 스위치(비밀 없음)
├── index.html  vite.config.js    # Vite 진입 HTML · 설정(빌드 env 관문, base './', 포트 5175)
├── package.json  package-lock.json
├── scripts/smoke.mjs             # headless 브라우저 스모크
├── docs/screenshots/             # 스모크가 찍은 화면 12장
├── src/
│   ├── main.jsx  App.jsx  styles.css
│   ├── pages/        # 라우트 화면 7 + ConfigErrorPage
│   ├── components/   # 재사용 UI 18
│   ├── hooks/        # useItems · useItemDetail · useAsyncAction · useBookForm
│   ├── context/      # RepositoryContext · NotificationContext
│   └── lib/          # books(도메인) · validateBook · config · repository/(supabase · memory · errors · index)
└── tests/            # Vitest 7 파일 + setup · helpers
```

## 📖 용어 사전
쉬운 말 순서로 적었다. 모르는 말이 나오면 여기서 찾는다.

- **터미널**: 마우스 대신 글자로 컴퓨터에 일을 시키는 창. 명령을 치고 Enter 를 누르면 실행된다.
- **Node.js / npm**: Node.js 는 브라우저 밖에서 JavaScript 를 돌리는 프로그램, npm 은 그 위에서 라이브러리를 받아 주는 「앱 스토어」. `npm install` = 「필요한 부품 다 받아 줘」.
- **`node_modules`**: `npm install` 이 받은 부품을 쌓아 두는 폴더. 크고 다시 받을 수 있어서 GitHub 에 올리지 않는다.
- **`package.json` / `package-lock.json`**: 필요한 부품 목록 / 그 부품의 정확한 버전 기록. lock 파일 덕분에 누가 받아도 같은 버전이 깔린다.
- **개발 서버(`npm run dev`)**: 내 컴퓨터 안에서만 열리는 임시 웹사이트. 코드를 고치면 화면이 바로 바뀐다.
- **`localhost:5175`**: 「내 컴퓨터의 5175번 창구」라는 주소. 다른 컴퓨터에서는 안 열린다.
- **빌드(`npm run build`)**: 개발용 코드를 배포용 파일(`dist/`) 몇 개로 꾹 눌러 담는 일.
- **React**: 화면을 블록(컴포넌트)으로 조립하고, 값(state)이 바뀌면 화면을 알아서 다시 그려 주는 라이브러리.
- **Vite**: React 코드를 브라우저가 읽을 수 있게 바꾸고 개발 서버를 띄워 주는 도구.
- **SPA(Single Page Application)**: 페이지를 옮겨도 HTML 을 새로 받지 않고 JavaScript 가 화면만 바꿔 그리는 웹앱. 깜빡임이 없다.
- **컴포넌트**: 화면 조각을 만드는 함수. `<Button>` 처럼 태그 모양으로 쓴다.
- **props**: 부모가 컴포넌트에 넘기는 값(이름표). 받은 쪽은 고치지 않고 읽기만 한다.
- **state**: 컴포넌트가 기억하고 스스로 바꾸는 값. 바꾸면(`setState`) 화면이 다시 그려진다.
- **controlled input**: 입력칸의 글자를 칸이 아니라 React state 가 쥐고 있는 방식. 칸은 state 를 보여 주기만 한다.
- **Hook(훅)**: `use` 로 시작하는 React 기능 함수(`useState`, `useEffect` …). **커스텀 훅**은 그걸 묶어 내가 만든 것(`useItems`).
- **useEffect**: 「화면을 그린 다음에 할 일」(데이터 요청 등)을 적는 훅. 의존성 배열 값이 바뀔 때만 다시 실행된다.
- **의존성 배열**: `useEffect(…, [id])` 의 `[id]`. 「이 값이 바뀌면 다시 해」라는 목록.
- **리렌더링**: state·props 가 바뀌어 React 가 컴포넌트를 다시 실행해 화면을 맞추는 일.
- **Context**: 여러 층 아래 컴포넌트까지 props 없이 값을 나눠 주는 공용 칠판. 여기서는 알림·저장소.
- **useMemo / useCallback / React.memo**: 같은 입력이면 지난 결과를 다시 쓰는 「메모해 두기」. 쓸데없는 다시 계산·다시 그리기를 줄인다.
- **라우트 / 라우팅**: 주소와 화면을 짝지은 것 / 주소에 맞는 화면을 고르는 일.
- **React Router**: React 용 라우팅 라이브러리. `<Route path="items/:id">` 처럼 적는다.
- **`:id`(라우트 파라미터)**: 주소 안의 빈칸. `/items/2` 면 `id` 가 `2` 다. `useParams()` 로 꺼낸다.
- **HashRouter**: 주소를 `#/items` 처럼 `#` 뒤에 두는 라우터. 서버가 SPA 를 몰라도 새로고침이 된다.
- **404 / NotFound**: 「그런 페이지 없음」. 표에 없는 주소를 열면 나온다.
- **CRUD**: Create(등록)·Read(조회)·Update(수정)·Delete(삭제). 데이터를 다루는 네 동작.
- **비동기**: 결과가 나중에 오는 일(인터넷 요청). 기다리는 동안 화면은 「로딩 중」을 보여 준다.
- **로딩 / 에러 / 빈 상태**: 기다리는 중 / 실패함 / 성공했지만 보여 줄 게 0개.
- **Supabase**: 데이터베이스(PostgreSQL)와 그걸 다루는 인터넷 창구(REST API)를 빌려주는 서비스.
- **supabase-js**: 브라우저에서 Supabase 를 부르는 공식 JavaScript 라이브러리.
- **anon key**: Supabase 의 「손님용」 공개 키. 브라우저에 실려도 되며, 실제 허락 범위는 RLS 가 정한다.
- **RLS(Row Level Security)**: 「누가 어떤 줄(행)을 읽고 고칠 수 있나」를 데이터베이스가 줄마다 검사하는 규칙.
- **PostgREST**: Supabase 가 테이블을 인터넷 주소(`/rest/v1/books`)로 열어 주는 프로그램. `?id=eq.7` = 「id 가 7 인 것」.
- **저장소(repository)**: 이 앱에서 데이터 창구 역할을 하는 객체. 화면은 창구만 부르고 뒤가 Supabase 인지 memory 인지 모른다.
- **memory 모드**: Supabase 대신 이 브라우저 localStorage 에 저장하는 개발·테스트 전용 저장소.
- **localStorage**: 브라우저가 사이트마다 작은 글자 데이터를 저장해 두는 칸. 그 브라우저에서만 보인다.
- **환경변수(`VITE_…`)**: 코드 밖에서 넣는 설정값(서버 주소·키). `.env.local` 파일이나 GitHub Secrets 로 넣는다.
- **`.env` / `.gitignore`**: 비밀 설정 파일 / 「이 파일은 GitHub 에 올리지 마」 목록.
- **GitHub Actions / Secrets**: push 하면 GitHub 컴퓨터가 대신 테스트·빌드·배포하는 자동화 / 거기에 몰래 넘겨주는 비밀값.
- **GitHub Pages**: GitHub 가 정적 웹사이트를 무료로 걸어 주는 서비스.
- **Vitest / Testing Library / jsdom**: 자동 테스트 도구 / 사람처럼 「글자로 버튼 찾아 누르기」 도우미 / 브라우저 없이 화면을 흉내 내는 가짜 브라우저.
- **headless 브라우저 / 스모크 테스트**: 창을 띄우지 않고 도는 진짜 브라우저 / 앱을 처음부터 끝까지 한 바퀴 눌러 보며 「연기 나는 곳 없나」 보는 빠른 점검.
- **F12 / Console**: 브라우저 개발자 도구를 여는 키 / 그 안에서 JavaScript 한 줄을 바로 실행하는 칸.
- **Ctrl + C**: 터미널에서 돌고 있는 프로그램(개발 서버)을 멈추는 단축키.
