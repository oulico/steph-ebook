// [steph-ebook] 기기 언어에 따라 한국어/프랑스어 문구를 고른다.
// 우선순위: 네이티브 로케일(react-native-device-info) → Intl → 기본 'ko'
function detectLocale() {
  try {
    const DeviceInfo = require('react-native-device-info');
    if (typeof DeviceInfo.getDeviceLocales === 'function') {
      const locs = DeviceInfo.getDeviceLocales();
      if (Array.isArray(locs) && locs[0]) {
        return String(locs[0].languageTag || locs[0].languageCode || '').toLowerCase();
      }
    }
    if (typeof DeviceInfo.getDeviceLocale === 'function') {
      return String(DeviceInfo.getDeviceLocale() || '').toLowerCase();
    }
  } catch (e) {}
  try {
    const loc = Intl.DateTimeFormat().resolvedOptions().locale;
    if (loc) return String(loc).toLowerCase();
  } catch (e) {}
  return 'ko';
}

export const LOCALE = detectLocale();
export const IS_FRENCH = LOCALE.indexOf('fr') === 0;

const KO = {
  appName: '스테파니의 이북',
  libraryName: '우리집 도서관',
  menuOpen: '우리집 도서관 열기',
  menuGuide: '우리집 도서관 연결 안내',
  guideTitle: '우리집 도서관 (KOReader)',
  guideOpen: '도서관 열기',
  close: '닫기',
  toastOpenFail: '웹 페이지를 열 수 없습니다.',
  guide:
    '우리집 도서관 연결 방법 (KOReader)\n\n' +
    '1) 앱 목록에서 KOReader를 설치합니다.\n' +
    '2) KOReader 실행 → ☰ 메뉴 → OPDS 카탈로그(돋보기/구름 아이콘) → "+" 새 카탈로그\n' +
    '   · 이름: 우리집 도서관\n' +
    '   · 주소: https://books.kazmatincal.me/opds/\n' +
    '   · 사용자: stephanie\n' +
    '   · 비밀번호: 본인 가족 비밀번호\n' +
    '3) 목록에서 책을 받아 읽으면 진행률·하이라이트가 자동 저장됩니다.\n' +
    '4) 진행률 동기화: KOReader → ☰ → 설정 → 진행 동기화\n' +
    '   · 서버: https://books.kazmatincal.me\n' +
    '   · 사용자/비밀번호: 위와 동일\n\n' +
    '집 Wi-Fi에서 테일스케일을 켜 두면 비밀번호 없이도 됩니다:\n' +
    '   · OPDS: http://100.117.237.18:8084/opds/\n' +
    '   · 서버: http://100.117.237.18:8084\n' +
    '   (처음 한 번 관리자 승인이 필요합니다. 웹에서도 열려면 앱 메뉴의 "우리집 도서관 열기"를 누르세요.)',
};

const FR = {
  appName: "L'ebook de Stéphanie",
  libraryName: 'Notre bibliothèque',
  menuOpen: 'Ouvrir la bibliothèque de la maison',
  menuGuide: 'Guide de connexion à la bibliothèque',
  guideTitle: 'Notre bibliothèque (KOReader)',
  guideOpen: 'Ouvrir la bibliothèque',
  close: 'Fermer',
  toastOpenFail: "Impossible d'ouvrir la page web.",
  guide:
    'Connecter notre bibliothèque (KOReader)\n\n' +
    "1) Installez KOReader depuis la liste des applications.\n" +
    '2) Ouvrez KOReader → ☰ → Catalogues OPDS → "+" Ajouter un catalogue\n' +
    '   · Nom : Notre bibliothèque\n' +
    '   · Adresse : https://books.kazmatincal.me/opds/\n' +
    "   · Nom d'utilisateur : stephanie\n" +
    '   · Mot de passe : votre mot de passe famille\n' +
    "3) Téléchargez un livre depuis la liste : progression et annotations sont enregistrées automatiquement.\n" +
    '4) Synchro de progression : KOReader → ☰ → Paramètres → Synchronisation de progression\n' +
    '   · Serveur : https://books.kazmatincal.me\n' +
    "   · Nom d'utilisateur / mot de passe : les mêmes qu'au-dessus\n\n" +
    'À la maison, avec Tailscale activé, pas besoin de mot de passe :\n' +
    '   · OPDS : http://100.117.237.18:8084/opds/\n' +
    '   · Serveur : http://100.117.237.18:8084\n' +
    "(première connexion : approbation par l'administrateur. Pour lire dans le navigateur, menu de l'app → « Ouvrir la bibliothèque de la maison ».)",
};

export const T = IS_FRENCH ? FR : KO;

export default T;
