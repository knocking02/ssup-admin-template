# KOSME CLI 및 표준 템플릿 관리 지침

> 배치 위치: `kosme-template/AGENTS.md`
> 적용 범위: 신규 업무 프로젝트 생성 CLI와 표준 템플릿 관리.
> 기준: 2026-12-04 제공 소스 및 KOSME 개발 방향. 최신 로컬 소스와 다르면 차이를 보고한다.

## 1. 목적 및 책임

- 중진공 차세대 내부 업무시스템의 신규 React 프로젝트를 동일한 구조와 개발 표준으로 생성한다.
- React + TypeScript + Vite + pnpm 기반 CSR SPA, 업무별 Multi-repo 및 독립 빌드·배포 구조를 유지한다.
- `kosme-template`은 CLI 및 업무 중립적인 표준 템플릿 관리 저장소다. 특정 업무의 실제 비즈니스 로직을 포함하지 않는다.
- 공통 UI 및 기능은 `@kosme/common`을 사용한다. 공통 구현을 템플릿에 복제하지 않는다.
- 상위 `kosme/AGENTS.md`가 적용되는 환경에서는 전체 아키텍처 및 공통 개발 표준도 따른다. 과거 문서를 근거로 현재 구조를 되돌리지 않는다.
- `vue-app`은 기존 Vue3 컴포넌트 참조용이며 수정하지 않는다.

## 2. 디렉터리와 파일 역할

```text
kosme-template/
├── AGENTS.md                # CLI 및 템플릿 관리 지침 (이 파일)
├── package.json             # create-kosme CLI 패키지 설정
├── bin/
│   └── index.js             # Node.js ESM CLI 진입점
└── templates/
    └── admin/
        ├── AGENTS.md        # 생성되는 업무 프로젝트의 개발 지침
        ├── package.json     # 업무 프로젝트 의존성 및 실행 명령
        ├── .env.development
        ├── .env.production
        ├── vite.config.ts
        ├── pnpm-workspace.yaml
        ├── mocks/
        ├── public/
        └── src/
```

- CLI 패키지명과 실행 명령은 `create-kosme`다. 저장소명 `kosme-template`과 구분한다. 별도의 CLI 저장소가 있다고 가정하지 않는다.
- `templates/admin/AGENTS.md`는 생성된 업무 프로젝트에 복사되는 파일이다. CLI 내부 관리 규칙을 이 파일에 넣지 않는다.
- 상위 `kosme/AGENTS.md`, 현재 파일, 업무 프로젝트용 지침은 역할별로 관리하고 중복 내용은 최소화한다. 생성 프로젝트용 지침은 상위 작업 폴더 없이도 이해할 수 있어야 한다.

## 3. CLI 동작 계약

- Node.js ESM과 표준 모듈(`fs`, `path`, `util.parseArgs`, `readline/promises`) 기반의 기존 구현을 유지한다. 외부 CLI 라이브러리를 임의 도입하지 않는다.
- `bin/index.js`의 shebang `#!/usr/bin/env node` 및 package.json의 `bin` 매핑을 유지한다.
- 업무 코드가 없으면 대화형으로 입력받는다. 업무 코드는 `^[a-z][a-z0-9-]*$`에 맞아야 한다.
- 업무 코드는 하나만 허용한다. 포트는 `--port` 옵션 또는 대화형 입력으로 받으며 기본값은 8081, 허용 범위는 1~65535다.
- 잘못된 업무 코드/포트와 중복 프로젝트명은 한국어 오류 메시지로 안내한다. 기존 프로젝트를 덮어쓰거나 삭제하지 않는다.
- 생성 위치는 CLI 실행 당시의 작업 디렉터리 아래 `kosme-<업무코드>`다. 원본 템플릿 위치는 CLI 파일을 기준으로 해석한다.
- 복사 제외 대상: `node_modules`, `dist`, `.git`, `pnpm-lock.yaml`, `.env.local`, `.env.development.local`, `.env.production.local`.
- 복사 후 생성 프로젝트의 `package.json`에 다음 내용을 반영한다.
  - `name`: `kosme-<업무코드>`
  - `dependencies["@kosme/common"]`: `link:../kosme-common`
- `.env.development`, `.env.production`의 `VITE_APP_CODE`를 업무 코드로 변경한다. `VITE_PORT`는 개발 환경 파일에서만 지정한 포트로 변경한다. 다른 환경변수 값은 임의 변경하지 않는다.
- 생성 성공 후 `cd`, `pnpm install`, `pnpm dev` 및 접속 주소를 안내한다. 현재 CLI는 설치와 실행까지 자동 수행하지 않는다.
- 예외 발생 시 오류를 출력하고 실패 종료 코드를 유지한다. 생성 도중 실패한 폴더의 처리 정책은 현재 구현을 확인하고 별도 결정한다.

## 4. 실행 및 로컬 링크

KOSME 상위 작업 폴더에서 로컬 CLI를 직접 실행하는 예:

```bash
node ./kosme-template/bin/index.js funds --port 8081
cd kosme-funds
pnpm install
pnpm dev
```

CLI 배포 또는 로컬 등록이 준비된 환경에서는 `pnpm create kosme funds --port 8081` 형태로 사용할 수 있다. 현재 배포·등록 여부는 실제 환경에서 확인한다.

- 원본 `templates/admin/package.json`의 common 링크는 `link:../../../kosme-common`이다.
- 생성 프로젝트의 링크는 `link:../kosme-common`이다. 실행 위치와 형제 폴더 배치가 맞는지 확인한다.
- 현재 로컬 링크를 유지하며 사내 npm 저장소, 패키지 배포 방식, workspace/monorepo 전환은 사용자와 협의한다.
- 공통 패키지 변경 시 먼저 `kosme-common`을 빌드하고 템플릿/생성 앱을 검증한다.

## 5. 표준 템플릿 관리

- `CommonProvider`, QueryClient, 공통 CSS, 공통 MainLayout, AuthGuard, 업무별 라우터 등록 구조를 유지한다.
- 업무 API, queryKey, 검색폼, Grid, 등록·수정 예제는 생성 앱의 개발 기준으로 관리한다. 회계·자금 등 특정 업무에 종속시키지 않는다.
- 공통 Mock과 업무 Mock을 구분하고 운영 인증 및 실제 API 연동과 혼동하지 않는다.
- `@kosme/common` 공개 export와 템플릿 import를 일치시킨다. 루트 import 통일 여부는 최신 common 소스와 사용자 결정을 확인한 뒤 적용한다. 내부 파일 경로를 직접 import하지 않는다.
- Vite `@/` alias 및 React/React DOM/React Query dedupe를 유지한다. TypeScript 설정도 함께 확인한다.
- 템플릿 의존성 및 개발 표준 변경 시 `templates/admin/AGENTS.md`, 필요 시 README와 CLI 복사·치환 규칙도 확인한다.
- 템플릿 변경은 이후 생성되는 프로젝트에 적용된다. 기존 생성 프로젝트를 자동으로 일괄 갱신하지 않는다.
- 이전 SSUP 명칭이나 오래된 문서의 구조를 현재 기준으로 사용하지 않는다. 문서와 소스가 충돌하면 보고하고 승인된 방향에 따라 갱신한다.

## 6. 작업 및 검증

- 변경 전에 관련 소스, Git 상태 및 실제 의존성을 확인한다. 사용자 미커밋 변경을 보존한다.
- CLI 수정 시 별도 임시 작업 경로에서 정상 생성, 입력 생략, 포트 기본값/범위, 잘못된 코드, 중복 폴더 보호, 환경변수 치환, common 링크, AGENTS.md 복사를 확인한다. 기존 업무 폴더를 테스트 대상으로 덮어쓰지 않는다.
- 생성 테스트 앱은 common 링크가 정상 연결되는 배치에서 `pnpm install`, `pnpm lint`, `pnpm exec tsc -b`, `pnpm build` 및 필요 시 `pnpm dev`로 검증한다. 현재 업무 앱의 `build`는 Vite 빌드만 실행하므로 타입 검사를 별도로 수행한다.
- 배포 변경 시 실제 패키지에 `bin`, `templates`가 포함되는지도 확인한다.
- 인증/SSO, 공개 API, 라이브러리, 프로젝트 생성 계약 등 주요 변경은 사용자 승인 후 수행한다.
- 승인 없이 Git commit/push, 운영 접근, 비밀정보 출력, 기존 프로젝트 삭제, 전역 설정 변경을 하지 않는다. `VITE_` 변수에 비밀정보를 넣지 않는다.
- 결과는 한국어로 간결하게 보고하며 변경 파일, 검증 결과, 미검증 항목을 구분한다.
