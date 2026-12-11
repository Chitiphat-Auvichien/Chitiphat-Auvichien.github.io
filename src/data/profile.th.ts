// Thai version of profile.ts. Email and links are shared with the English file.
import { profile } from './profile';

// Thai spellings, given by the owner (2026-12-11). Every Thai page reads them from here.
export const nameTh = 'ชิติพัทธ์ อู่วิเชียร';
export const advisorTh = 'ดร.ณัฐพงศ์ ไพบูลย์วรชาติ';

export const profileTh = {
  ...profile,
  name: nameTh,
  position: 'นิสิตปริญญาโท สาขาวิชาเคมี',
  affiliation: 'ภาควิชาเคมี คณะวิทยาศาสตร์ จุฬาลงกรณ์มหาวิทยาลัย',
  location: 'กรุงเทพฯ ประเทศไทย',
  description: `${nameTh} นิสิตปริญญาโทด้านเคมีทฤษฎีและเคมีคำนวณ จุฬาลงกรณ์มหาวิทยาลัย`,
};

// Same pages and order as `nav` in profile.ts; the hrefs are given the /th prefix by the layout.
export const navTh = [
  { href: '/', label: 'เกี่ยวกับ' },
  { href: '/research/', label: 'งานวิจัย' },
  { href: '/talks/', label: 'การนำเสนอ' },
  { href: '/teaching/', label: 'การสอน' },
  { href: '/blog/', label: 'บล็อก' },
  { href: '/cv/', label: 'ประวัติ' },
];
