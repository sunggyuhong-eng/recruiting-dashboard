# KONGSTUDIOS 채용 대시보드

GitHub Pages에 바로 올릴 수 있는 정적 사이트입니다. 최상위 화면은 새 Google Sheets 채용 대시보드이며, 상단의 **게임잡 채용 데이터**에서 기존 게임잡 공고 스냅샷을 확인할 수 있습니다.

## 구성

- `index.html`, `config.js`, `kong-studios-logo.png`: 새 채용 대시보드. Google Sheets 공개 웹 앱의 실시간 응답을 읽습니다.
- `gamejob/index.html`: 보관된 게임잡 공고의 기간 선택, 회사/공고명 검색, 대분류·세부 직무 필터, 원문 링크.
- `gamejob/data/`: 첨부 파일에서 추출한 실제 게임잡 2026년 8월·9월 공고 스냅샷과 기존 비교·추이·기업 메타데이터. 9월 자료의 수집 시각은 2026-09-15 14:06 KST입니다. `2026-09.json`은 첨부 ZIP의 `latest.json`과 같은 공고 자료이며 별도의 실시간 자료가 아닙니다.
- `apps-script/PublicDashboard.gs`: 새 채용 대시보드의 공개 데이터 API 코드. 이미 사용 중인 Google Apps Script 프로젝트에 적용할 때 참고합니다.

이 ZIP에는 예전 비밀번호 화면, 예전 `Dashboard_TO` 기반 채용 화면, 그 화면의 지원자 JSON·스크립트·빌드 파일, 테스트용 예시 데이터가 포함되지 않습니다. 게임잡 페이지는 보관된 스냅샷을 보여 줍니다. 신규 게임잡 수집이나 월간 자동 갱신 작업은 이 배포 파일에 포함되지 않습니다.

## 업로드

1. ZIP을 풀고 **`dashboard-main` 폴더 안의 파일과 폴더**를 GitHub 저장소 최상위에 올립니다. ZIP 파일 자체만 올리면 페이지가 열리지 않습니다.
2. GitHub Pages에서 브랜치 배포를 선택했다면 `main` 브랜치의 `/ (root)`를 사용합니다. 기존 GitHub Actions 배포가 켜져 있다면 이전 채용 화면을 다시 생성하는 워크플로를 중지하거나 브랜치 배포로 바꿔야 합니다.
3. 사이트 루트는 `index.html`, 게임잡 자료는 `gamejob/`에서 열립니다. 상대 경로로 작성되어 GitHub Pages 저장소의 하위 경로에서도 작동합니다.

채용 화면은 `config.js`에 이전에 사용한 공개 웹 앱 `/exec` URL을 넣어 두었습니다. 공개 API가 새 응답을 반환하지 않는다면 기존 Apps Script 프로젝트에서 `apps-script/PublicDashboard.gs`를 적용하고 **현재 배포를 새 버전으로 업데이트**하세요. 기존 배포를 수정하면 웹 앱 주소는 그대로 사용할 수 있습니다. Google Sheets와 Apps Script의 현재 배포 설정은 이 파일 작업에서 변경하지 않았습니다.

`file://`로 HTML을 열면 브라우저가 게임잡 JSON 요청을 막을 수 있습니다. 로컬 확인 시 `dashboard-main` 폴더에서 `python -m http.server 8000`을 실행하고 `http://localhost:8000/`으로 접속하세요.

## 데이터 기준

게임잡 공고 수는 선택한 스냅샷의 `jobs` 목록 길이, 회사 수는 회사명 고유 개수, 전월 대비는 2026년 8월과 9월 공고 수 차이입니다. 스냅샷을 최신 채용 현황으로 해석하지 않도록 화면에 수집 시점을 표시합니다. 새 공고 데이터를 추가할 때는 `gamejob/data/2026-MM.json`과 기간 선택 옵션을 함께 갱신해야 합니다.
