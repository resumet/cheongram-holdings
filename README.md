# 주식회사 청람홀딩스 홈페이지

빌드 과정이 없는 정적 페이지입니다. `main` 브랜치에 올리면 GitHub Pages에 자동으로 반영됩니다.
주소: https://resumet.github.io/cheongram-holdings/

| 파일 | 내용 |
| --- | --- |
| `index.html` | 문구와 화면 구성 |
| `styles.css` | 색상, 글자 크기, 배치 |
| `main.js` | 상담 신청 보내기 |
| `apps-script/Code.gs` | 상담 신청을 구글 시트에 저장하고 이메일로 알리는 코드 |
| `img/` | 사진 (AI로 만든 예시 이미지이며 실제 고객 매장이 아닙니다) |
| `og.jpg` | 카카오톡 등에 링크를 보낼 때 뜨는 이미지 |
| `fonts/` | Pretendard, Noto Sans SC (SIL Open Font License 1.1, `fonts/OFL.txt`) |

## 상담 신청 연결

연결하기 전에는 문의하기 섹션에 양식 대신 이메일 주소만 보입니다.

1. 신청을 모을 구글 계정으로 [새 구글 시트](https://sheets.new)를 만들고 이름을 "청람홀딩스 상담신청"으로 바꿉니다.
2. 메뉴에서 **확장 프로그램 → Apps Script**를 엽니다.
3. 편집기에 있던 내용을 지우고 `apps-script/Code.gs` 전체를 붙여 넣은 뒤 저장합니다.
4. 위쪽 함수 목록에서 `setup`을 고르고 **실행**을 누릅니다. 권한 승인 창이 뜨면 본인 계정으로 승인합니다.
   - "확인되지 않은 앱" 화면이 나오면 **고급 → (프로젝트 이름)으로 이동**을 누릅니다. 직접 붙여 넣은 본인의 코드라서 나오는 안내입니다.
   - `narasysj@gmail.com`으로 확인 메일이 오면 정상입니다.
5. **배포 → 새 배포**에서 유형을 **웹 앱**으로 고르고 아래처럼 설정한 뒤 배포합니다.
   - 다음 사용자 인증 정보로 실행: **나**
   - 액세스 권한이 있는 사용자: **모든 사용자**
6. 나온 **웹 앱 URL**(`https://script.google.com/macros/s/.../exec`)을 `index.html`의 `data-endpoint=""` 따옴표 안에 넣고 올립니다.

`Code.gs`를 나중에 고치면 **배포 → 배포 관리 → 수정(연필) → 버전: 새 버전**으로 다시 배포해야 반영됩니다.

신청 기록은 1년(`KEEP_DAYS`)이 지나면 매일 새벽 자동으로 삭제됩니다. 기간을 바꾸면 `index.html`의 개인정보 안내에 적힌 보관 기간도 함께 바꾸세요.

## cheongramholdings.com 연결

1. 도메인 구입처의 DNS 설정에 아래 레코드를 추가합니다.
   - `A` 레코드 `@`: `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`
   - `CNAME` 레코드 `www`: `resumet.github.io`
2. 저장소 Settings → Pages → Custom domain에 `cheongramholdings.com`을 입력합니다.
3. 확인이 끝나면 **Enforce HTTPS**를 켭니다.
