// [steph-ebook] 카탈로그 위치.
// 스테파니 전용 포크 — 프랑스어 책 + 네이버 웹툰 중심 카탈로그.
// 카탈로그: 포크 리포의 catalog/update.json (GitHub raw)
// 서명: ~/Work/steph-ebook/keys/catalog-signing.pem (오프라인 보관)
export const CATALOG_URL =
    'https://raw.githubusercontent.com/oulico/steph-ebook/main/catalog/update.json';

export const CATALOG_FALLBACK_URLS = [];

// 우리집 도서관 (seojae) — KOReader OPDS + KOSync 서버
export const HOME_LIBRARY_NAME = '우리집 도서관';
export const HOME_LIBRARY_URL = 'https://books.kazmatincal.me';
export const HOME_LIBRARY_OPDS_URL = 'https://books.kazmatincal.me/opds/';
export const HOME_LIBRARY_USER = 'stephanie';
// 테일스케일 VPN 안에서만: 비번 없이 기기 승인으로 접속 (관리자 승인 필요)
export const HOME_LIBRARY_TAILNET_OPDS_URL = 'http://100.117.237.18:8084/opds/';
export const HOME_LIBRARY_TAILNET_URL = 'http://100.117.237.18:8084';

export default {
    CATALOG_URL,
    CATALOG_FALLBACK_URLS,
    HOME_LIBRARY_NAME,
    HOME_LIBRARY_URL,
    HOME_LIBRARY_OPDS_URL,
    HOME_LIBRARY_USER,
    HOME_LIBRARY_TAILNET_OPDS_URL,
    HOME_LIBRARY_TAILNET_URL,
};
