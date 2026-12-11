// Thai version of cv.ts: same lists, same order, same shapes. Keep it in step with cv.ts.
// Style agreed with the owner (2026-12-11): Thai terms with the English term in brackets the first time
// it appears on a page; official Thai names for awards and scholarships; event brand names (Chem Challenge,
// Hitachi Trophy, ...) and presentation titles stay in English. Years are in the Buddhist era (CE + 543).
// The owner confirmed the official Thai names on 2026-12-11. Course names stay in English.
import type { Entry } from './cv';
import { teaching as teachingEn } from './cv';
import { advisorTh } from './profile.th';

// Published papers keep their original (English) citation.
export { publications } from './cv';

const CU = 'จุฬาลงกรณ์มหาวิทยาลัย กรุงเทพฯ';

export const education: Entry[] = [
  {
    period: 'ส.ค. 2568 – 2569 (คาดว่าจะสำเร็จการศึกษา)',
    title: 'วิทยาศาสตรมหาบัณฑิต สาขาวิชาเคมี',
    org: CU,
  },
  {
    period: 'ส.ค. 2564 – พ.ค. 2568',
    title: 'วิทยาศาสตรบัณฑิต สาขาวิชาเคมี',
    org: CU,
    detail: 'โปรแกรมเกียรตินิยม (Honors Program) · เกรดเฉลี่ย 3.98/4.00 (เกียรตินิยมอันดับหนึ่ง)',
  },
];

export const research: Entry[] = [
  {
    period: 'ก.ย. 2567 – ปัจจุบัน',
    title: 'นิสิตนักวิจัย',
    org: `ภาควิชาเคมี คณะวิทยาศาสตร์ ${CU}`,
    detail: `อาจารย์ที่ปรึกษา: ${advisorTh}`,
    bullets: [
      'วิจัยวิทยานิพนธ์เรื่องโหมดการเคลื่อนที่ของโมเลกุลที่ได้จากเทนเซอร์โมเมนต์ความเฉื่อยแบบขยาย (expanded moment of inertia tensor, EMIT) และการเปรียบเทียบกับโหมดปกติ (normal mode) แบบดั้งเดิม',
    ],
  },
  {
    period: 'ก.ค. 2567 – ส.ค. 2567',
    title: 'นักศึกษาฝึกงานวิจัย',
    org: 'International Internship Pilot Program (IIPP) ภาควิชาเคมี มหาวิทยาลัยแห่งชาติชิงหัว (National Tsing Hua University) เมืองซินจู๋ ไต้หวัน',
    detail: 'อาจารย์ที่ปรึกษา: Dr. Tzu-Hsiung Yang',
    bullets: [
      'พัฒนาโครงข่ายประสาทเทียม (neural network) แบบการเรียนรู้ถ่ายโอน (transfer learning) ที่ทำนายศักย์ครึ่งคลื่น (half-wave potential) ของสารเชิงซ้อนของโลหะทรานซิชัน จากตัวแปรแฝง (latent variable) ของลิแกนด์ที่ได้จากออโตเอนโคเดอร์แบบแปรผันกึ่งมีผู้สอน (semi-supervised variational autoencoder) เป็นส่วนหนึ่งของกระบวนการออกแบบย้อนกลับ (inverse design)',
      'เตรียมข้อมูลเคมีไฟฟ้าและข้อมูลโครงสร้าง ฝึกและปรับแต่งแบบจำลองด้วยการตรวจสอบไขว้แบบ k-fold (k-fold cross-validation) และต่อยอดแบบจำลองด้วยตัวบรรยายตัวทำละลาย (solvent descriptor) และการเชื่อมต่อแบบเรซิดิวล์ (residual connection)',
    ],
  },
  {
    period: 'ม.ค. 2566 – พ.ค. 2567',
    title: 'นิสิตวิจัยระดับปริญญาตรี',
    org: `โปรแกรมเกียรตินิยม ระดับปริญญาตรี ${CU}`,
    detail: `อาจารย์ที่ปรึกษา: ${advisorTh}`,
    bullets: [
      'Individual Study I: เปรียบเทียบวิธีอธิบายโหมดการสั่น (vibrational mode) ของโมเลกุลในวัฏภาคควบแน่น (condensed phase) ทั้งในเชิงทฤษฎีและเชิงคำนวณ',
      'Undergraduate Research Project I: พัฒนาพารามิเตอร์เฉพาะ (characteristic parameter) สำหรับจำแนกโหมดการสั่นของโมเลกุล',
      'Individual Study II: ทบทวนรูปแบบทางคณิตศาสตร์และอัลกอริทึมของเทนเซอร์โมเมนต์ความเฉื่อยแบบขยาย (EMIT)',
    ],
  },
  {
    period: 'มิ.ย. 2565 – ก.ค. 2565',
    title: 'นิสิตฝึกวิจัยระดับปริญญาตรี',
    org: `โครงการ Summer Chemist Training Program ${CU}`,
    detail: `อาจารย์ที่ปรึกษา: ${advisorTh}`,
    bullets: [
      'คำนวณโหมดการสั่นของโมเลกุลด้วยโปรแกรม Gaussian บนระบบปฏิบัติการ Linux และแปลงผลลัพธ์เป็นข้อมูลที่มีโครงสร้าง',
      'ทบทวนวรรณกรรมเรื่องการจำแนกโหมดการสั่น',
    ],
  },
];

export const awards: Entry[] = [
  { period: '2568', title: 'รางวัลชนะเลิศ สาขาวิทยาศาสตร์กายภาพและคณิตศาสตร์ Hitachi Trophy งาน Science Forum: Final Day' },
  { period: '2568', title: 'รางวัลการนำเสนอดีเด่น (Outstanding Presentation Award) งาน Chem Senior Project Exhibition' },
  { period: '2568', title: 'รางวัลสำหรับนิสิตที่บำเพ็ญตนเป็นประโยชน์แก่ภาควิชาเคมี ปีการศึกษา 2567' },
  { period: '2567', title: 'รางวัลสำหรับนิสิตที่บำเพ็ญตนเป็นประโยชน์แก่ภาควิชาเคมี ปีการศึกษา 2566' },
  { period: '2567', title: 'ทุน International Internship Pilot Program (IIPP) ไต้หวัน' },
  { period: '2565 – ปัจจุบัน', title: 'ทุนการศึกษาสำหรับนิสิตปริญญาตรีโปรแกรมเกียรตินิยม' },
  { period: '2564 – 2568', title: 'ทุนโครงการโอลิมปิกวิชาการ (สอวน.)' },
  { period: '2562', title: 'เหรียญเงิน การแข่งขันเคมีโอลิมปิกระดับชาติ ครั้งที่ 15' },
  { period: '2561 – 2564', title: 'ทุนโรงเรียนวิทยาศาสตร์จุฬาภรณราชวิทยาลัย' },
];

// Presentation titles stay in English (they are the titles of the works).
export const talks: { title: string; event: string; place: string; date: string; award?: string }[] = [
  {
    title: 'Investigating Modes of Molecular Motion Derived from Expanded Moment of Inertia Tensor',
    event: 'การแข่งขัน Hitachi Trophy งาน Science Forum: Final Day',
    place: CU,
    date: 'พ.ค. 2568',
    award: 'รางวัลชนะเลิศ สาขาวิทยาศาสตร์กายภาพและคณิตศาสตร์',
  },
  {
    title: 'Investigating Modes of Molecular Motion Derived from Expanded Moment of Inertia Tensor',
    event: 'Chem Senior Project Exhibition ปีการศึกษา 2567',
    place: CU,
    date: 'พ.ค. 2568',
    award: 'รางวัลการนำเสนอดีเด่น',
  },
  {
    title: 'Expanded Moment of Inertia Tensor: Formulation and Algorithm for Computing Modes of Motion',
    event: 'รายวิชา Individual Study II',
    place: CU,
    date: 'พ.ค. 2567',
  },
  {
    title: 'Developing Characteristic Parameters to Classify Vibrational Modes of Molecules',
    event: 'การประชุมวิชาการ The 16th Eurasia Conference on Chemical Science (EuAsC2S-16)',
    place: 'กรุงเทพฯ',
    date: 'ธ.ค. 2566',
  },
  {
    title: 'Investigation of Various Methods Depicting Vibrational Modes for Molecular Motion',
    event: 'รายวิชา Individual Study I',
    place: CU,
    date: 'พ.ค. 2566',
  },
];

export const workshops: { title: string; detail: string; date: string }[] = [
  {
    title:
      'From Atoms to Systems: Unveiling the World of Matter with Quantum Chemistry and Statistical Mechanics',
    detail:
      'Prof. Norio Yoshida และ Prof. Hisashi Okumura · Molecular and Materials Science Academy (MMSA) มหาวิทยาลัยเกษตรศาสตร์ กรุงเทพฯ',
    date: 'ต.ค. 2567',
  },
];

export const teaching = {
  // Course names stay in English (owner's choice), so the list is shared with cv.ts.
  ta: teachingEn.ta,
  olympiad: [
    'ชั้นเรียนโจทย์เตรียมความพร้อม (Preparatory Problems) ของการแข่งขันเคมีโอลิมปิกระหว่างประเทศ (IChO) 2026',
  ],
};

export const outreach: Entry[] = [
  {
    period: 'ส.ค. 2568',
    title: 'ผู้ช่วยจัดเวิร์กช็อป',
    org: 'International Chemistry Workshop ภาควิชาเคมี จุฬาฯ',
    bullets: [
      'ช่วยดำเนินการอภิปรายกลุ่ม ประสานกิจกรรมภาคปฏิบัติ ดูแลการมีส่วนร่วมของนักเรียน และเตรียมความพร้อมด้านเทคนิค',
    ],
  },
  {
    period: 'ธ.ค. 2567',
    title: 'ทีมงานประจำบูธ',
    org: 'Night Museum at Chula คณะวิทยาศาสตร์ จุฬาฯ',
    bullets: [
      'จัดทำอินโฟกราฟิกเรื่องสเปกตรัมของแสง และใช้สเปกโทรสโคป (spectroscope) อธิบายการดูดกลืนแสงและการเปล่งแสงให้ผู้เข้าชม',
    ],
  },
  {
    period: 'พ.ย. 2567',
    title: 'ฝ่ายวิชาการ',
    org: 'Chem Challenge ครั้งที่ 12 ภาควิชาเคมี จุฬาฯ',
    bullets: ['ดูแลทีมงานหลัก ออกข้อสอบภาคทฤษฎี คุมสอบภาคปฏิบัติ และตรวจให้คะแนน'],
  },
  {
    period: 'พ.ย. 2566',
    title: 'หัวหน้าฝ่ายวิชาการ',
    org: 'Chem Challenge ครั้งที่ 11 ภาควิชาเคมี จุฬาฯ',
    bullets: [
      'ออกแบบรูปแบบการแข่งขัน ได้แก่ การสอบภาคทฤษฎี การสอบภาคปฏิบัติ และการบรรยายพิเศษโดยอาจารย์ในภาควิชา',
      'บริหารทีม เอกสาร การจัดสอบภาคปฏิบัติ และเกณฑ์การให้คะแนน รวมทั้งประสานงานกับทีมผู้จัด',
    ],
  },
  {
    period: 'ส.ค. 2566',
    title: 'หัวหน้าฝ่ายปฏิบัติการ',
    org: 'Chem CU Mobile Lab โรงเรียนแกลง "วิทยสถาวร" จังหวัดระยอง',
    bullets: [
      'ออกแบบการทดลองเคมีสีเขียว (green chemistry) โดยใช้สารเคมีในครัวเรือน',
      'ดูแลคู่มือปฏิบัติการ การขนส่งสารเคมีและอุปกรณ์ และเนื้อหาโดยรวม',
    ],
  },
  {
    period: 'เม.ย. 2566',
    title: 'หัวหน้าฝ่ายเวิร์กช็อป',
    org: 'Chem CU Open House คณะวิทยาศาสตร์ จุฬาฯ',
    bullets: [
      'ออกแบบเวิร์กช็อปการทดลองเคมีขนาดเล็กที่ดำเนินเรื่องแบบนิติวิทยาศาสตร์ (forensic science)',
      'วางแผนการดำเนินงาน จัดเตรียมการทดลอง และกำหนดบทบาทของทีมงาน',
    ],
  },
  {
    period: 'ธ.ค. 2565',
    title: 'หัวหน้าฝ่ายบูธเคมีและผู้สอนปฏิบัติการ',
    org: 'Chem CU Camp ภาควิชาเคมี จุฬาฯ',
    bullets: [
      'ดูแลรูปแบบและเนื้อหาของแต่ละบูธ',
      'ดูแลบูธเคมีเชิงฟิสิกส์ (physical chemistry) รวมถึงวิดีโอแนะนำสาขาแบบสนุกสนานสำหรับนักเรียนมัธยมปลาย และการทดลองจลนพลศาสตร์เคมี (chemical kinetics) ขนาดเล็ก',
    ],
  },
  {
    period: 'ก.พ. 2565',
    title: 'ฝ่ายวิชาการ',
    org: 'Chem Challenge ครั้งที่ 10 ภาควิชาเคมี จุฬาฯ',
    bullets: ['ออกโจทย์เคมีระดับมัธยมปลาย จัดรูปแบบเอกสารข้อสอบ คุมสอบและตรวจให้คะแนนการสอบภาคปฏิบัติ'],
  },
];

export const skills: { area: string; items: string }[] = [
  { area: 'เคมีคำนวณ', items: 'Linux, Gaussian, Open Babel, RDKit, CSD Python API' },
  { area: 'การวิเคราะห์ข้อมูล', items: 'Python (NumPy, pandas, Matplotlib), Excel (ตาราง, PivotTable, XLOOKUP, สูตรอาร์เรย์)' },
  { area: 'การเรียนรู้ของเครื่อง', items: 'PyTorch: โครงข่ายประสาทเทียม การเรียนรู้ถ่ายโอน ออโตเอนโคเดอร์แบบแปรผัน' },
  { area: 'ภาษา', items: 'ภาษาไทย (ภาษาแม่), ภาษาอังกฤษ (ใช้ได้ดี, IELTS 7.5)' },
];
