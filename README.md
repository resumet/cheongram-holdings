# 주식회사 청람홀딩스 홈페이지

빌드 과정이 없는 정적 페이지입니다. `main` 브랜치에 올리면 GitHub Pages에 바로 반영됩니다.

| 파일 | 내용 |
| --- | --- |
| `index.html` | 문구와 그림 |
| `styles.css` | 색상과 배치 (색상은 맨 위 `:root`에서 수정) |
| `og.png` | 카카오톡 등에 링크를 보낼 때 뜨는 이미지 |
| `fonts/` | Wanted Sans (SIL Open Font License 1.1, `fonts/OFL.txt`) |

## 배포 설정

Settings → Pages → Source: `Deploy from a branch`, Branch: `main` / `/ (root)`

## cheongramholdings.com 연결

1. 도메인 구입처의 DNS 설정에 아래 레코드를 추가합니다.
   - `A` 레코드 `@`: `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`
   - `CNAME` 레코드 `www`: `resumet.github.io`
2. Settings → Pages → Custom domain에 `cheongramholdings.com`을 입력합니다.
3. 확인이 끝나면 `Enforce HTTPS`를 켭니다.
