# KOSME 신규 업무 프로젝트 개발 지침

> 원본 위치: `kosme-template/templates/admin/AGENTS.md`
> CLI 생성 후 위치: `kosme-<업무코드>/AGENTS.md`
> 기준: 2026-12-04 제공 소스 및 KOSME 개발 방향. 생성 후에는 해당 업무 프로젝트의 최신 구현을 확인한다.

## 1. 개발 방향

- 중진공 차세대 Nexacro 기반 내부 업무시스템을 React 기반 웹 표준 환경으로 전환한다. 대민 사이트 및 SSR은 현재 범위가 아니다.
- React 19, TypeScript, Vite, pnpm 기반 CSR SPA를 사용한다. 업무 단위 Multi-repo, 독립 빌드·배포 구조를 유지한다.
- `kosme-main`은 로그인 및 메인 포털, `kosme-common`은 공통 UI 및 기능, 본 프로젝트는 해당 업무 화면·API·업무 로직을 담당한다.
- 다른 업무 프로젝트의 내부 소스를 직접 import하지 않는다. 여러 업무에서 재사용할 기능은 공통화 필요성을 먼저 검토한다.
- 상위 KOSME 개발 지침이 적용되는 환경에서는 함께 따른다. 과거 문서와 현재 소스가 충돌하면 임의로 변경하지 말고 사용자에게 보고한다.
- 기존 `vue-app`은 컴포넌트 기능과 UX의 읽기 전용 참고 대상이다. Vue 구현을 그대로 복사하거나 수정하지 않는다.

## 2. 기술 스택과 구조

- UI: Ant Design 6 기반 `@kosme/common`, AG Grid Community 기반 CommonGrid.
- API 및 상태: Axios, TanStack Query(서버 상태), Zustand(클라이언트 상태).
- 폼: Ant Design Form 및 공통 입력 컴포넌트. 날짜: 공통 dayjs. 스타일: Sass/SCSS. 라우팅: React Router.
- 실제 버전은 `package.json`과 lockfile을 기준으로 한다. 신규 라이브러리, 유료 Grid 기능 및 다른 UI/상태/폼 프레임워크를 임의 도입하지 않는다.

```text
src/
├── main.tsx                 # CommonProvider, QueryClient, 공통 CSS
├── App.tsx
├── api/
│   ├── index.ts             # 공통 API client/methods 연결
│   ├── queryKeys.ts
│   └── services/            # 업무별 API 함수
├── assets/styles/           # 업무 전용 스타일
├── hooks/                   # 업무별 Hooks
├── layouts/                 # 공통 레이아웃 연결부
├── pages/                   # 업무별 화면 및 하위 components/
├── router/
│   ├── guards/
│   └── routes/              # default, main, 업무별 route
├── stores/                  # 업무별 클라이언트 상태
└── types/                   # 업무별 공용 타입
mocks/                       # 개발용 업무 Mock API
```

- 기존 `src/services/` 등 이전 예제가 남아 있다면 신규 업무 API는 `src/api/services/`를 우선 사용한다. 기존 예제는 요청 없이 삭제하지 않는다.
- 같은 기능의 파일 구조, 명명, Props와 이벤트 계약을 유지한다. TypeScript 제네릭과 `import type`을 활용하고 불필요한 `any`는 피한다.
- 업무 프로젝트의 `@/`는 해당 프로젝트의 `src`를 의미한다. 같은 기능 내부 파일은 기존 상대 경로 규칙을 따른다.

## 3. 공통 패키지 사용

- 공통 Button, Form, Select, Radio, Checkbox, DatePicker, DateRangePicker, CommonSearchForm, CommonGrid, MainLayout 및 Hooks를 먼저 확인한다. 기존 공통 기능을 화면마다 다시 구현하지 않는다.
- 제공 템플릿의 공개 서브패스 import 예시는 다음과 같다.

```tsx
import {
  Button, CommonGrid, CommonSearchForm, DateRangePicker,
  Form, Select, type CommonColDef,
} from "@kosme/common/components";
import { useApiQuery, useApiMutation } from "@kosme/common/hooks";
import { dayjs } from "@kosme/common/utils";
```

- 루트 import(`@kosme/common`)와 서브패스 방식의 통일은 실제 common의 공개 export 및 최신 사용자 결정을 확인한다. 확정 전에는 일괄 변경하지 않는다. 패키지 내부 파일을 직접 import하지 않는다.
- 생성 시 `@kosme/common`은 `link:../kosme-common`으로 설정된다. 사내 패키지 저장소 전환이 확정되기 전에는 임의로 변경하지 않는다.
- 공통 기능의 수정은 `kosme-common`에 대한 별도 작업으로 관리한다. 업무 화면 요청을 이유로 다른 저장소를 무단 수정하지 않는다.

## 4. Provider, Layout, Router, 인증

- `src/main.tsx`에서 `createAppQueryClient()`를 한 번 호출하고 `CommonProvider`로 전체 앱을 감싼다. `@kosme/common/style.css`는 진입점에서 한 번 로딩한다.
- 공통 MainLayout의 Header, Sidebar, TabBar, Footer를 재사용한다. 로컬 MainLayout은 Outlet, 로그아웃 등 연결부만 관리한다.
- `createBrowserRouter`/`RouterProvider`, `default.routes.tsx`, `main.routes.tsx`, 업무별 route 모듈의 명시적 등록을 유지한다. 필요 시 lazy/Suspense를 사용하고 404 처리를 유지한다.
- 초기 진입에 특정 메뉴나 탭을 임의 강제하지 않는다. 메뉴/탭 상태와 실제 URL 연동은 현재 구현을 확인한다.
- 업무 시스템 간 이동은 독립 사이트 이동이며 앱 내부 라우팅과 구분한다. 메인 포털 주소는 `VITE_MAIN_URL`을 사용한다.
- SSO는 목표 구조다. `test-user`, 임시 authStore, `getAccessToken: () => null`, 401 로그는 PoC 구현이며 운영 인증이 아니다. 실제 인증 방식은 서버 계약 확정 후 적용한다.
- AuthGuard의 인증 검사 생략은 `import.meta.env.DEV && VITE_AUTH_ENABLED === "false"` 조건에서만 허용한다. 운영 인증을 우회하지 않는다.
- 로그아웃 및 사용자 변경 시 query 캐시, 영속 캐시, 사용자별 메뉴·상태 초기화를 검토한다. 서버 권한 검사를 UI 권한으로 대체하지 않는다.

## 5. API 및 상태관리

- `src/api/index.ts`에서 `createApiClient`, `createApiMethods`, `createMenuApi`를 사용한다. 업무 API는 `src/api/services/`, queryKey는 `src/api/queryKeys.ts`에 정의한다.
- 공통 응답 계약은 `ApiResponse<T>`의 `success`, `code`, `message`, `data`다. `createApiMethods`는 Axios의 응답 본문을 반환하므로 실제 업무 데이터는 응답의 `.data`로 읽는다.
- GET 검색 조건은 `api.get<ApiResponse<T>>(url, { params })` 형태로 전달한다.
- 조회는 `useApiQuery`, 등록·수정·삭제는 `useApiMutation`을 우선 사용한다. 조회 결과에 영향을 주는 검색 조건과 페이지를 queryKey에 포함한다.
- 공통 QueryClient 및 전역 오류 처리를 재사용한다. 화면에서 별도 오류 처리가 필요한 경우 `meta.skipGlobalError`, mutation 성공 알림은 `meta.successMessage`를 사용한다. 변경 후 필요한 query만 invalidate한다.
- 서버 데이터를 Zustand에 중복 저장하지 않는다. query 영속화는 필요한 경우에 한해 `meta.persist: true`를 검토한다. 사용자 간 캐시 혼용을 방지한다.
- 공통 메뉴와 공통코드는 common에서 제공하는 Provider, Hook, Store를 사용한다. 코드값과 업무 데이터 형식을 임의 변경하지 않는다.

## 6. 업무 화면 및 공통 UI

- 검색조건 영역은 `CommonSearchForm<T>`와 `Form.Item`을 우선 사용한다. 폼 초기값은 `initialValues`에서 한 번만 정의한다.
- 입력 중인 검색값과 실제 조회 파라미터를 분리한다. 조회 버튼에서 검증된 값을 조회 파라미터로 반영한다. 동일 조건 재조회 및 초기화 후 조회 여부는 화면 요구에 맞춘다.
- 공통코드 입력은 `code` 옵션을 활용한다. 전체 선택의 빈 문자열 등 기존 값의 의미를 유지한다.
- 날짜는 공통 날짜 문자열 계약을 따른다. Form 안의 DateRangePicker는 `startName`, `endName`으로 각각 등록하며 기본값은 `startDate`, `endDate`다. 기간 역전 방지 등 미완성 기능은 구현 상태를 확인한다.
- 목록은 `CommonGrid<T>` 및 `CommonColDef<T>`를 우선 사용한다. 로딩 상태와 빈 배열을 명시한다.

```tsx
const { data, isLoading } = useApiQuery({
  queryKey: queryKeys.sample.list1(searchParams),
  queryFn: () => sampleApi.getList1(searchParams),
});

<CommonGrid<Sample1>
  rowData={data?.data ?? []}
  columnDefs={columnDefs}
  loading={isLoading}
  showRowNumber={true}
/>;
```

- Grid 예시는 제공된 샘플 패턴이며 실제 화면에서는 해당 업무 타입과 필수 Props를 적용한다.
- 제목 등 텍스트 컬럼은 필요 시 `cellStyle: { textAlign: "left" }`를 사용한다. `width`, `flex`, formatter, 선택 이벤트는 CommonGrid의 계약을 따른다.
- 기존 디자인 요구는 홀짝 행 배경을 동일하게 유지하고 선택 상태를 강조하는 것이다. 업무 화면에서 공통 Grid 색상이나 행 높이를 임의로 덮어쓰지 않는다.
- 그리드 기능, 날짜 제한, Button 권한 등 검토 중인 기능을 완료된 것으로 가정하지 않는다. 필요한 기능은 common 구현을 확인한다.

## 7. 스타일 및 Mock

- 공통 `.kosme-page`, `.kosme-page-heading`, `.kosme-page-actions`, `.kosme-page-section-heading`, `.kosme-page-count` 등 기존 클래스를 먼저 사용한다.
- 업무에만 필요한 스타일은 SCSS Module 등으로 분리한다. 공통 SCSS, 디자인 토큰, Ant Design 스타일을 중복 정의하지 않는다.
- 공통 UI 변경은 common의 Storybook 및 소비 앱을 함께 검증하는 방식으로 진행한다.
- `vite.config.ts`의 `commonMockApi()`와 업무 `mockApi()`를 구분한다. 업무 Mock 데이터·핸들러는 해당 프로젝트 `mocks/`에 둔다.
- Mock은 개발용이며 실제 API/인증 규격이 아니다. 운영 연동 시 활성화 조건 및 서버 연결 방식을 확인한다.
- `.env.development`/`.env.production`의 기존 환경 설정을 활용한다. `VITE_` 변수는 브라우저에 노출될 수 있으므로 비밀번호/토큰 등의 비밀정보를 넣지 않는다.

## 8. 작업 방식 및 검증

- 작업 전에 적용되는 AGENTS.md, 관련 소스, Git 상태, 실제 의존성을 확인한다. 기존 사용자 변경을 되돌리지 않는다.
- 사용자 요청 범위만 수정한다. 아키텍처, 인증, 공개 API, 라이브러리, 공통 디자인, 주요 리팩터링은 사용자와 먼저 협의한다.
- 공통 컴포넌트 또는 템플릿에 필요한 변경은 영향 범위를 보고한다. 기존 생성 프로젝트에 자동 일괄 적용하지 않는다.
- 의존성 설치가 완료된 환경에서 변경 후 관련 명령을 실행한다.

```bash
pnpm lint
pnpm exec tsc -b
pnpm build
# 필요한 경우 화면 동작 확인
pnpm dev
```

- 현재 `pnpm build`는 `vite build`만 실행하므로 TypeScript 검사를 별도 수행한다. common을 변경한 경우 먼저 common 빌드 후 업무 앱을 검증한다.
- 요청 없는 Git commit/push, 다른 저장소 수정, 파일 삭제, 운영 서비스 접근, 비밀정보 출력 및 전역 설정 변경은 하지 않는다.
- 결과는 한국어로 간결하게 보고한다. 변경 파일, 검증 성공/실패, 실행하지 못한 검증, 미결 사항을 명시한다.
