# 푸드로또 · Food Lotto

[foodlotto.dayrvia.com](https://foodlotto.dayrvia.com/)에서 24가지 세계 요리 중 한 접시를 뽑고 7개 언어로 레시피를 읽는 정적 웹사이트입니다.

`node build.cjs`로 정적 페이지를 만든 다음 `dist` 디렉터리를 정적 웹 서버로 제공하면 로컬에서 확인할 수 있습니다. 메뉴 추천, 언어 선택, 가격 계산은 브라우저에서 실행됩니다.

`node build.cjs`를 실행하면 공개 파일이 `dist/`에 모입니다. Cloudflare 대시보드에서 직접 업로드할 때 이 폴더를 사용하세요. 저장소의 Wrangler 설정도 같은 폴더를 정적 자산으로 사용합니다.

빌드는 7개 언어의 메뉴 뽑기, 재료비 계산기, 실제 레시피 페이지와 사이트맵을 생성합니다. 레시피와 번역은 `recipes.js`, 인터페이스 문구는 `labels.js`, 검색용 페이지 문구와 생성 규칙은 `generate-pages.cjs`에서 관리합니다.

Google Search Console 도메인 속성은 DNS로 소유권을 확인할 수 있습니다. URL 접두어 속성에서 HTML 태그 방식으로 확인하려면 빌드 환경 변수 `GOOGLE_SITE_VERIFICATION`에 Google이 제공한 content 값을 설정하고 다시 빌드 및 배포하세요. Search Console에서 `https://foodlotto.dayrvia.com/sitemap.xml`을 제출합니다. 인증 값이 없으면 Google 인증 메타 태그는 생성되지 않습니다.

방문자 분석은 기본적으로 활성화되지 않습니다. Cloudflare 대시보드의 분석 기능이나 별도 분석 서비스를 선택하고 개인정보 안내 및 해당 지역의 동의 요구사항을 확인한 뒤 연결하세요. 외부 스크립트를 직접 추가하려면 `_headers`의 콘텐츠 보안 정책도 해당 서비스에 맞게 설정해야 합니다.
