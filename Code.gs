const CONFIG = {
  SHEET_NAME: 'Training Responses',
  TITLE: 'Panda Express Training Daily Tracking Form'
};

function doGet() {
  return HtmlService.createTemplateFromFile('Index')
    .evaluate()
    .setTitle(CONFIG.TITLE)
    .setXFrameOptionsMode(HtmlService.XFrameOptionsMode.ALLOWALL);
}

function setupSheet() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sheet = ss.getSheetByName(CONFIG.SHEET_NAME);
  if (!sheet) sheet = ss.insertSheet(CONFIG.SHEET_NAME);

  const headers = [
    'Timestamp', 'Trainee Name', 'Trainer Name', 'Store',
    'Training Date', 'Week', 'Focus Area',
    'Completed Tasks', 'Tasks Completed', 'Total Tasks',
    'Progress %', 'Confidence', 'Notes / Reflection',
    'Manager Follow-up Required'
  ];

  if (sheet.getLastRow() === 0) {
    sheet.appendRow(headers);
    sheet.getRange(1, 1, 1, headers.length)
      .setFontWeight('bold')
      .setBackground('#D71920')
      .setFontColor('#FFFFFF');
    sheet.setFrozenRows(1);
  }

  sheet.autoResizeColumns(1, headers.length);
  return 'Sheet is ready.';
}

function submitTrainingForm(payload) {
  if (!payload || !payload.trainee || !payload.week || !payload.trainingDate) {
    throw new Error('Please complete the trainee name, date, and training week.');
  }

  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sheet = ss.getSheetByName(CONFIG.SHEET_NAME);
  if (!sheet) {
    setupSheet();
    sheet = ss.getSheetByName(CONFIG.SHEET_NAME);
  }

  const completedTasks = Array.isArray(payload.completedTasks)
    ? payload.completedTasks
    : [];

  const totalTasks = Number(payload.totalTasks || 0);
  const completedCount = completedTasks.length;
  const progress = totalTasks > 0
    ? Math.round((completedCount / totalTasks) * 100)
    : 0;

  sheet.appendRow([
    new Date(),
    payload.trainee || '',
    payload.trainer || '',
    payload.store || '',
    payload.trainingDate || '',
    payload.week || '',
    payload.focusArea || '',
    completedTasks.join(' | '),
    completedCount,
    totalTasks,
    progress,
    payload.confidence || '',
    payload.notes || '',
    payload.followUp ? 'Yes' : 'No'
  ]);

  return {
    ok: true,
    completedCount,
    totalTasks,
    progress,
    message: 'Training progress submitted successfully.'
  };
}
