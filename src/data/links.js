const PAGE_TITLE = 'รวมลิงก์ สภ.กระทุ่มแบน';

const LINKS_DATA = [
  {
    title: 'แบบสำรวจข้อมูลบุคคลจิตเวช / บุคคลคลุ้มคลั่ง',
    note: 'ส่วนบนของฟอร์ม / ส่วนล่างของฟอร์ม  (สำหรับสายตรวจสร้างแบบสำรวจเท่านั้น)',
    url: 'https://script.google.com/macros/s/AKfycbx4NvZjGnNqu83vDZalHam69BiLTS7femI34a212SbHL7YMFwoiz6EtT0eeDiamScxDwQ/exec',
    icon: 'fa-clipboard-list',
    theme: 'card-theme-blue',
  },
  {
    title: 'คลังข้อมูลฝู้ป่วยจิตเวช (สำหรับเจ้าหน้าที่)',
    note: 'ฐานข้อมูลผู้ป่วยจิตเวช',
    url: 'https://script.google.com/macros/s/AKfycbzKibhMn1D4NuxT6LUaGhjmswn7x7HY12ouOI3aBzdkj8qnHIyVh65cMNg_EBoM7Wez/exec',
    icon: 'fa-notes-medical',
    theme: 'card-theme-purple',
  },
  {
    title: 'สร้าง OnePage R-วุโส OK : Krathumbaen N@Tive',
    note: 'ระบบสร้าง OnePage',
    url: 'https://script.google.com/macros/s/AKfycbwaXvyOVyH63o7rLVPFrsdEBUwyqM0D8D3Iq03jDAPP9X5sk09DGBTDM2ybsyueCCHw/exec',
    icon: 'fa-file-lines',
    theme: 'card-theme-pink',
  },
  {
    title: 'ระบบบริหารจัดการขอสนับสนุนวันเด็ก',
    note: 'บริหารจัดการคำขอสนับสนุน',
    url: 'https://script.google.com/macros/s/AKfycbwJgLoL6KCcD4pkpYYZIRV9sXhJPATGAqX5U58uI7ituNXOHtqO3iuWFAlioBBm_SkFfQ/exec',
    icon: 'fa-gift',
    theme: 'card-theme-blue',
  },
  {
    title: 'คำสั่งแต่งตั้งประจำปี 2569 สภ.กระทุ่มแบน',
    note: 'เอกสารคำสั่งแต่งตั้ง',
    url: 'https://script.google.com/macros/s/AKfycbxxZh5NiumUBgqgAIFex4UFD0OhGeFgFC3S5UuEqqDIbDIcgD9STLJdNw2FueeHZqQ6ow/exec',
    icon: 'fa-file-signature',
    theme: 'card-theme-purple',
  },
  {
    title: 'ข้อมูลโรงงานในเขตกระทุ่มแบน',
    note: 'ฐานข้อมูลสถานประกอบการ',
    url: 'https://script.google.com/macros/s/AKfycbz58UAlWp9ZSbcdyDLFYmsG2eSM_2P3s7K3ETZ0utUqR538sT7hSGtAfGl8WuQpojta/exec',
    icon: 'fa-industry',
    theme: 'card-theme-pink',
  },
  {
    title: 'เงินรางวัลผลการจับกุม',
    note: 'ข้อมูลเงินรางวัลจับกุม',
    url: 'https://script.google.com/macros/s/AKfycbzSfxAYtUhaXhwS9yEhZQj_Kd2V1iqVQ8p0ZgK-vHXSScpUydYGpyWWOcUz3V3J0n6F0g/exec',
    icon: 'fa-award',
    theme: 'card-theme-blue',
  },
  {
    title: 'ปฏิทิน-กิจกรรมหัวหน้าสถานี',
    note: 'ตารางนัดหมายและกิจกรรม',
    url: 'https://script.google.com/macros/s/AKfycbzpGaWjrfd3gCt1FLzABr7Done8Y8S8xVr8LD7fN1o88Ss9rg1GuaIusJdJHkTOODGYXQ/exec',
    icon: 'fa-calendar-days',
    theme: 'card-theme-purple',
  },
  {
    title: 'ระบบข้อมูลสถานี',
    note: 'ศูนย์ข้อมูลภายในสถานี',
    url: 'https://script.google.com/macros/s/AKfycbze1beKhGXMXWaKJtgieFBXj6uOuDkRP3sE5pn0hs9nOzJcEZnn2-KRRRJZTUxOeEJN/exec',
    icon: 'fa-database',
    theme: 'card-theme-pink',
  },
  {
    title: 'สร้างรายงานป้องกันเหตุ',
    note: 'ส่วนบนของฟอร์ม / ส่วนล่างของฟอร์ม',
    url: 'https://script.google.com/macros/s/AKfycbwtEkgrtWiVVPfO_4b9EzcdcoDw9QCe7awQ2apqUBWe1cnY1-WTjrimLIjAo32ITxoW5w/exec',
    icon: 'fa-shield-halved',
    theme: 'card-theme-blue',
  },
  {
    title: 'เมนูการรายงานตัวเลือก',
    note: 'ตัวเลือกรายงาน',
    url: 'https://script.google.com/macros/s/AKfycbxmoucNkzWy41RDHsQtDnBhEw2hepFo-ob9UhbXY4aNzgEIq7UOd5l66aR6Qm6AENKCzA/exec',
    icon: 'fa-list-check',
    theme: 'card-theme-purple',
  },
  {
    title: 'ข้อมูลร้านรับซื้อของเก่า : สภ.กระทุ่มแบน',
    note: 'ทะเบียนร้านรับซื้อของเก่า',
    url: 'https://script.google.com/macros/s/AKfycbyOkkotpMSRw-cO_1k0ro_gxYOhCT7NJgYrwQawm3mSu-jUYR8uwLdeAUsTtcMIstbGYw/exec',
    icon: 'fa-store',
    theme: 'card-theme-pink',
  },
  {
    title: 'KTB QR Code Generator',
    note: 'สร้างคิวอาร์โค้ดไทย',
    url: 'https://script.google.com/macros/s/AKfycbwDpOuT49GrMb66AoCn3Ekwv6ngO8QNMbosyHcEaFJB-lJJIELPLljPUlWQ5pjGBqTPag/exec',
    icon: 'fa-qrcode',
    theme: 'card-theme-blue',
  },
  {
    title: 'เช็คชื่อเข้าประชุมออนไลน์',
    note: 'บันทึกการเข้าร่วมประชุม',
    url: 'https://script.google.com/macros/s/AKfycbz9EVdNQzYGVVy82I5ycnOaUI_GeFN9w_jKz9IG9C83Lm7CteOzU3wicTZkHXv0UnId_g/exec',
    icon: 'fa-user-check',
    theme: 'card-theme-purple',
  },
  /*
  {
    title: 'NIGHT B.I.G. DATA',
    note: 'ข้อมูลปฏิบัติการกลางคืน',
    url: 'https://script.google.com/macros/s/AKfycbzuhqX5mWDU4VqjEqpepF3zS9mNHrWU4glt5wXJ19GHYGTwt7srM7219IQRUOFSpHIPnw/exec',
    icon: 'fa-moon',
    theme: 'card-theme-pink',
  },
  {
    title: 'ระบบบริหารจัดการกำลังเจ้าหน้าที่กำกับดูแลกิจกรรม B.I.G.',
    note: 'จัดสรรกำลังเจ้าหน้าที่กำกับดูแล',
    url: 'https://script.google.com/macros/s/AKfycbwGW5Hdjwh7uYfQFX-jO2zi6zC5pv0JT15gNoXm6-e3W4Fm89UGSKq3wgX2MNEOgcqNCg/exec',
    icon: 'fa-users-gear',
    theme: 'card-theme-blue',
  },
  */
];

module.exports = {
  PAGE_TITLE,
  LINKS_DATA,
};