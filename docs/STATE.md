# steph-ebook — 스테파니 전용 "스테파니의 이북" (SEM 포크)

- 포크 원본: github.com/oulico/SEM (upstream nerious2/SEM)
- 패키지: com.se.ebookmanager.steph · 앱 이름 "스테파니의 이북" · versionName 1.0.00
- 카탈로그: catalog/update.json (Ed25519 서명, catalog/update.json.sig)
  앱 내장 공개키: src/CatalogSigning.js PUBLIC_KEY_B64
  개인키: ~/Work/steph-ebook/keys/catalog-signing.pem (저장소 밖, 오프라인)
- 카탈로그 URL: https://raw.githubusercontent.com/oulico/steph-ebook/main/catalog/update.json
- 미러: Cloudflare R2 sem-mirror 버킷, 공개 https://pub-4e222128379e4d34bbb7d072d7235dd6.r2.dev
  ⚠️ r2_publish.sh 는 반드시 `rclone copy` (sync 금지 — 같은 버킷을 SEM과 공유하므로 다른 앱 파일이 지워진다)
- 앱 목록(프랑스 책 + 네이버 웹툰 중심):
  네이버 웹툰 2.47.2 (minSdk 28, APK 28MB — 2.48+는 Android 12 필요라 제외)
  Kobo by Fnac 10.8.2.39915 (minSdk 29, XAPK 242MB)
  Vivlio 3.8.1 (minSdk 24, XAPK 187MB)
  Kindle 14.146.100 (minSdk 28, APK 153MB, armeabi-v7a)
  Google Play 도서 2026.11.27.0 (minSdk 24, APK 24MB)
  YouScribe 7.7.7 (minSdk 24, XAPK 71MB, armeabi-v7a)
  ReadEra 26.12.04 (minSdk 23, XAPK 19MB)
  KOReader v2026.07.1 (minSdk 18, APK 30MB arm64) — 우리집 도서관 OPDS/KOSync 리더
- 서명키: android/app/steph-release.jks (+ android/keystore.properties, gitignored; 백업 ~/Work/steph-ebook/keys/)
- 빌드: source scripts/env.sh && cd android && ./gradlew assembleRelease --offline
  산출물: android/app/build/outputs/apk/release/app-arm64-v8a-release.apk
- 카탈로그 갱신: scripts/mirror_stage.py → catalog/apps.json → export_legacy.py --update-version 1.0.00 --api 30
  → sign_catalog.py --key ~/Work/steph-ebook/keys/catalog-signing.pem → r2 copy 앱파일/ histories → git push

- 우리집 도서관(seojae): 공개 https://books.kazmatincal.me (OPDS /opds/, KOSync /kosync/) · 테일넷 http://100.117.237.18:8084
  앱 메뉴: 우리집 도서관 열기 / 우리집 도서관 연결 안내 · 안내 문서 docs/HOME_LIBRARY.md
- 다국어: src/I18n.js — 기기 언어(fr)면 프랑스어, 아니면 한국어. 런처 이름도 res/values-fr/strings.xml (L'ebook de Stéphanie)
- v1.0.02 (versionCode 3): i18n
