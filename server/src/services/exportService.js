import ExcelJS from 'exceljs';

const STATUS_LABELS = {
  new: 'Mới tiếp nhận',
  contacted: 'Đã liên hệ',
  trial_scheduled: 'Đã hẹn học thử',
  enrolled: 'Đã nhập học',
  closed: 'Đóng / Không nhu cầu',
};

const EMAIL_STATUS_LABELS = {
  pending: 'Đang chờ',
  sent: 'Đã gửi email',
  failed: 'Gửi lỗi (đã lưu DB)',
  unconfigured: 'Chưa cấu hình SMTP',
};

function formatDateVN(dateValue) {
  if (!dateValue) return '';
  return new Intl.DateTimeFormat('vi-VN', {
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    timeZone: 'Asia/Ho_Chi_Minh',
  }).format(new Date(dateValue));
}

function mapLeadToRow(lead, index) {
  return {
    stt: index + 1,
    submittedAt: formatDateVN(lead.submittedAt || lead.createdAt),
    parentName: lead.parentName,
    phone: lead.phone,
    studentName: lead.studentName,
    studentAgeOrBirthYear: lead.studentAgeOrBirthYear,
    programInterest: lead.programInterest,
    need: lead.need,
    status: STATUS_LABELS[lead.status] || lead.status,
    emailStatus: EMAIL_STATUS_LABELS[lead.emailStatus] || lead.emailStatus,
    utmSource: lead.tracking?.utmSource || '',
    utmCampaign: lead.tracking?.utmCampaign || '',
    notes: lead.notes || '',
  };
}

export async function generateLeadsExcelBuffer(leads) {
  const workbook = new ExcelJS.Workbook();
  workbook.creator = 'MindX Cần Thơ';
  workbook.created = new Date();

  const sheet = workbook.addWorksheet('Danh sách Lead MindX Cần Thơ');

  sheet.columns = [
    { header: 'STT', key: 'stt', width: 7 },
    { header: 'Thời gian gửi', key: 'submittedAt', width: 22 },
    { header: 'Họ tên phụ huynh', key: 'parentName', width: 24 },
    { header: 'Số điện thoại', key: 'phone', width: 16 },
    { header: 'Họ tên học viên', key: 'studentName', width: 24 },
    { header: 'Năm sinh / Tuổi', key: 'studentAgeOrBirthYear', width: 18 },
    { header: 'Chương trình quan tâm', key: 'programInterest', width: 24 },
    { header: 'Nhu cầu', key: 'need', width: 26 },
    { header: 'Trạng thái tư vấn', key: 'status', width: 20 },
    { header: 'Trạng thái email', key: 'emailStatus', width: 22 },
    { header: 'UTM Source', key: 'utmSource', width: 16 },
    { header: 'UTM Campaign', key: 'utmCampaign', width: 20 },
    { header: 'Ghi chú tư vấn', key: 'notes', width: 32 },
  ];

  const headerRow = sheet.getRow(1);
  headerRow.height = 28;
  headerRow.eachCell((cell) => {
    cell.fill = {
      type: 'pattern',
      pattern: 'solid',
      fgColor: { argb: 'FFE53935' },
    };
    cell.font = { bold: true, color: { argb: 'FFFFFFFF' }, size: 11 };
    cell.alignment = { vertical: 'middle', horizontal: 'center' };
  });

  leads.forEach((lead, index) => {
    sheet.addRow(mapLeadToRow(lead, index));
  });

  sheet.views = [{ state: 'frozen', ySplit: 1 }];
  return workbook.xlsx.writeBuffer();
}

function escapeCsvCell(value) {
  const str = String(value ?? '');
  if (/[",\n\r]/.test(str)) {
    return `"${str.replace(/"/g, '""')}"`;
  }
  return str;
}

export function generateLeadsCsvString(leads) {
  const headers = [
    'STT',
    'Thời gian gửi',
    'Họ tên phụ huynh',
    'Số điện thoại',
    'Họ tên học viên',
    'Năm sinh / Tuổi',
    'Chương trình quan tâm',
    'Nhu cầu',
    'Trạng thái tư vấn',
    'Trạng thái email',
    'UTM Source',
    'UTM Campaign',
    'Ghi chú tư vấn',
  ];

  const rows = leads.map((lead, idx) => {
    const r = mapLeadToRow(lead, idx);
    return [
      r.stt,
      r.submittedAt,
      r.parentName,
      `'${r.phone}`, // Preserve leading 0 in Excel CSV import
      r.studentName,
      r.studentAgeOrBirthYear,
      r.programInterest,
      r.need,
      r.status,
      r.emailStatus,
      r.utmSource,
      r.utmCampaign,
      r.notes,
    ]
      .map(escapeCsvCell)
      .join(',');
  });

  // Prepend UTF-8 BOM so Excel / Google Sheets opens Vietnamese characters properly
  return '\uFEFF' + [headers.map(escapeCsvCell).join(','), ...rows].join('\r\n');
}
