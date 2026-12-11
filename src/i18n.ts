// English/Thai support. English pages live at /..., Thai pages at /th/... with the same layout.
// Page text lives in the views (src/views/); CV and profile data in src/data/*.ts (English) and
// src/data/*.th.ts (Thai). When English content changes, update the Thai file too.
import { profile, links, nav } from './data/profile';
import { profileTh, navTh } from './data/profile.th';
import * as cvEn from './data/cv';
import * as cvTh from './data/cv.th';

export type Lang = 'en' | 'th';

/** Prefix an internal link with /th when the page is Thai. */
export function localize(href: string, lang: Lang): string {
  if (lang === 'en' || !href.startsWith('/')) return href;
  return href === '/' ? '/th/' : `/th${href}`;
}

/** The language of a URL path and the same path without the /th prefix. */
export function splitPath(pathname: string): { lang: Lang; path: string } {
  const m = pathname.match(/^\/th(\/.*|$)/);
  return m ? { lang: 'th', path: m[1] || '/' } : { lang: 'en', path: pathname };
}

export function getData(lang: Lang) {
  return lang === 'th'
    ? { profile: profileTh, links, nav: navTh, cv: cvTh }
    : { profile, links, nav, cv: cvEn };
}

/** Joins "event" and "place": a comma in English, a space in Thai. */
export const joinPlace = (lang: Lang, ...parts: string[]) => parts.join(lang === 'th' ? ' ' : ', ');

// Text used by the layout and shared components.
export const ui = {
  en: {
    skip: 'Skip to content',
    profile: 'Profile',
    home: 'Home',
    menu: 'Menu',
    mainMenu: 'Main',
    cvPdf: 'CV (PDF)',
    cv: 'CV',
    switchLabel: 'ไทย',
    switchAria: 'อ่านหน้านี้เป็นภาษาไทย',
    themeToDark: 'Switch to dark mode',
    themeToLight: 'Switch to light mode',
    writePost: 'Write a blog post',
    allPosts: 'All posts',
    draft: 'draft',
    draftNote: 'draft (not published)',
    postLangTag: { en: 'English', th: 'ไทย' },
  },
  th: {
    skip: 'ข้ามไปยังเนื้อหา',
    profile: 'ข้อมูลส่วนตัว',
    home: 'หน้าแรก',
    menu: 'เมนู',
    mainMenu: 'เมนูหลัก',
    cvPdf: 'ประวัติ (PDF ภาษาอังกฤษ)',
    cv: 'ประวัติ',
    switchLabel: 'EN',
    switchAria: 'Read this page in English',
    themeToDark: 'เปลี่ยนเป็นโหมดมืด',
    themeToLight: 'เปลี่ยนเป็นโหมดสว่าง',
    writePost: 'เขียนบทความ',
    allPosts: 'บทความทั้งหมด',
    draft: 'ฉบับร่าง',
    draftNote: 'ฉบับร่าง (ยังไม่เผยแพร่)',
    postLangTag: { en: 'English', th: 'ไทย' },
  },
} as const;
