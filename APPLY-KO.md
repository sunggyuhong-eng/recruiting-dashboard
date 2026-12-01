# 적용 방법

이 ZIP은 빌드가 끝난 화면 적용용 파일입니다.

1. 압축을 풉니다.
2. index.html, assets, data, recruiting 등 압축 안의 모든 내용을 recruiting-dashboard 저장소 최상위에 업로드합니다. ZIP 파일 자체를 올리거나 폴더를 한 겹 추가하지 마세요.
3. 기존 index.html을 반드시 덮어씁니다. App.tsx만 업로드하면 이 정적 페이지에는 적용되지 않습니다.
4. GitHub Pages가 브랜치에서 배포되는 경우 main / (root)를 사용합니다.
5. 배포 완료 후 새 탭에서 사이트를 열어 확인합니다.

시작 주소: https://sunggyuhong-eng.github.io/recruiting-dashboard/
흐름: 기존 비밀번호 로그인 → 서비스 선택 → 게임잡 채용 데이터 / 새 채용 대시보드
새 채용 화면 위치: recruiting/
기존 비밀번호와 게임잡 화면·데이터를 사용합니다. 채용 화면의 공개 웹 앱 주소도 현재 사이트와 같습니다. Apps Script를 새로 배포할 필요는 없습니다.

이 묶음은 사이트에서 바로 읽는 배포 파일입니다. 기존 저장소에 GitHub Actions가 켜져 있어 별도 소스를 다시 빌드하는 경우, 그 빌드가 이 파일을 덮어쓰지 않도록 Pages 배포 방식을 먼저 확인하세요. 게임잡 데이터 수집 소스는 별도 소스 묶음에 보관되어 있습니다.
