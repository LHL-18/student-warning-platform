/**

 * app.js — 学业预警帮扶平台 前端逻辑

 * 布局：顶部导航 + 左侧班级-学生树 + 右侧Tab内容区

 */

(function () {

  'use strict';



  // ================================================================

  //  DOM 引用

  // ================================================================

  var studentForm = document.getElementById('studentForm');

  var submitBtn = document.getElementById('submitBtn');

  var submitBtnText = document.getElementById('submitBtnText');

  var clearBtn = document.getElementById('clearBtn');

  var formError = document.getElementById('formError');



  var contentEmpty = document.getElementById('contentEmpty');

  var contentDetail = document.getElementById('contentDetail');

  var resultLoading = document.getElementById('resultLoading');

  var resultContent = document.getElementById('resultContent');

  var resultError = document.getElementById('resultError');

  var resultErrorText = document.getElementById('resultErrorText');

  var retryBtn = document.getElementById('retryBtn');

  var exportBtn = document.getElementById('exportBtn');

  var newAnalysisBtn = document.getElementById('newAnalysisBtn');



  var apiModeBadge = document.getElementById('apiModeBadge');

  var historyList = document.getElementById('historyList');

  var clearHistoryBtn = document.getElementById('clearHistoryBtn');



  var step1 = document.getElementById('step1');

  var step2 = document.getElementById('step2');

  var step3 = document.getElementById('step3');

  var stepLines = document.querySelectorAll('.step-line');



  var riskBadge = document.getElementById('riskBadge');

  var riskBody = document.getElementById('riskBody');

  var supportBody = document.getElementById('supportBody');

  var auditBadge = document.getElementById('auditBadge');

  var auditBody = document.getElementById('auditBody');



  var ocrImageBtn = document.getElementById('ocrImageBtn');

  var ocrFileInput = document.getElementById('ocrFileInput');

  var ocrPreviewBar = document.getElementById('ocrPreviewBar');

  var ocrPreviewImg = document.getElementById('ocrPreviewImg');

  var ocrBarStatus = document.getElementById('ocrBarStatus');

  var ocrBarFill = document.getElementById('ocrBarFill');

  var dropOverlay = document.getElementById('dropOverlay');



  var sidebarTree = document.getElementById('sidebarTree');

  var sidebarSearch = document.getElementById('sidebarSearch');

  var addStudentBtn = document.getElementById('addStudentBtn');

  var studentModal = document.getElementById('studentModal');

  var modalTitle = document.getElementById('modalTitle');

  var modalCloseBtn = document.getElementById('modalClose');



  var studentAvatar = document.getElementById('studentAvatar');

  var studentInfoName = document.getElementById('studentInfoName');

  var studentInfoId = document.getElementById('studentInfoId');

  var studentInfoClass = document.getElementById('studentInfoClass');

  var studentInfoRisk = document.getElementById('studentInfoRisk');

  var infoGrades = document.getElementById('infoGrades');

  var infoHomework = document.getElementById('infoHomework');

  var infoAttendance = document.getElementById('infoAttendance');



  var editStudentBtn = document.getElementById('editStudentBtn');

  var analyzeStudentBtn = document.getElementById('analyzeStudentBtn');



  var tabItems = document.querySelectorAll('.tab-item');

  var tabDetail = document.getElementById('tabDetail');

  var tabHistory = document.getElementById('tabHistory');



  var studentClassField = document.getElementById('studentClass');

  var studentLabField = document.getElementById('studentLab');

  var studentCodeQualityField = document.getElementById('studentCodeQuality');

  var studentLabReportField = document.getElementById('studentLabReport');

  var infoLab = document.getElementById('infoLab');

  var infoCodeQuality = document.getElementById('infoCodeQuality');

  var infoLabReport = document.getElementById('infoLabReport');

  var exportReportBtn = document.getElementById('exportReportBtn');

  var studentInfoStatus = document.getElementById('studentInfoStatus');

  var supportActions = document.getElementById('supportActions');

  var auditActions = document.getElementById('auditActions');

  var operationLogList = document.getElementById('operationLogList');



  var importModal = document.getElementById('importModal');

  var importFileInput = document.getElementById('importFileInput');

  var importDropZone = document.getElementById('importDropZone');

  var importPreviewWrap = document.getElementById('importPreviewWrap');

  var importPreviewTable = document.getElementById('importPreviewTable');

  var importStats = document.getElementById('importStats');

  var importConfirmBtn = document.getElementById('importConfirmBtn');

  var importResult = document.getElementById('importResult');

  var importCancelBtn = document.getElementById('importCancelBtn');

  var ledgerBody = document.getElementById('ledgerBody');

  var filterClass = document.getElementById('filterClass');

  var filterRisk = document.getElementById('filterRisk');

  var filterSearch = document.getElementById('filterSearch');

  var exportLedgerBtn = document.getElementById('exportLedgerBtn');

  var importModalCloseBtn = document.getElementById('importModalClose');



  var contentDashboard = document.getElementById('contentDashboard');

  var statCards = document.getElementById('statCards');

  var chartPie = document.getElementById('chartPie');

  var chartBar = document.getElementById('chartBar');

  var chartLine = document.getElementById('chartLine');

  var pieLegend = document.getElementById('pieLegend');

  var dashboardTableBody = document.getElementById('dashboardTableBody');

  var knowledgeTree = document.getElementById('knowledgeTree');

  var knowledgeDetail = document.getElementById('knowledgeDetail');

  var tabKnowledge = document.getElementById('tabKnowledge');

  var knowledgeSearch = document.getElementById('knowledgeSearch');

  var highlightedKnowledgeId = null;
  var btnStartDemo = document.getElementById('btnStartDemo');


  var ticketCard = document.getElementById('ticketCard');
  var ticketIdEl = document.getElementById('ticketId');
  var ticketTimeEl = document.getElementById('ticketTime');
  var ticketReasonEl = document.getElementById('ticketReason');
  var ticketStatusEl = document.getElementById('ticketStatus');
  var btnUpgrade = document.getElementById('btnUpgrade');
  var btnResolve = document.getElementById('btnResolve');
  var sidebarStatusFilter = document.getElementById('sidebarStatusFilter');
  var tabPlan = document.getElementById('tabPlan');
  var planHeader = document.getElementById('planHeader');
  var planContent = document.getElementById('planContent');
  var planHistory = document.getElementById('planHistory');
  var planStatus = document.getElementById('planStatus');
  var planCreatedAt = document.getElementById('planCreatedAt');
  var planActions = document.getElementById('planActions');
  var btnApprovePlan = document.getElementById('btnApprovePlan');
  var btnRejectPlan = document.getElementById('btnRejectPlan');
  var btnEditPlan = document.getElementById('btnEditPlan');



  // ================================================================

  //  状态

  // ================================================================

  var isMock = CONFIG.apiMode === 'mock';

  var currentResult = null;

  var lastSubmittedData = null;

  var ocrProcessing = false;

  var selectedStudentId = null;

  var editingStudentId = null;

  var selectedTab = 'detail';



  // ================================================================

  //  模拟数据

  // ================================================================

  var mockStudents = [

    { id: '2024100101', name: '张三', className: '软件工程2101', grades: '高数 85 分，英语 72 分，编程 90 分', homework: '本学期作业按时提交，完成质量中等', attendance: '全勤' },

    { id: '2024100102', name: '李四', className: '软件工程2101', grades: '高数 58 分，英语 65 分，编程 70 分', homework: '本学期有3次作业未交', attendance: '迟到2次' },

    { id: '2024100103', name: '王五', className: '软件工程2101', grades: '高数 92 分，英语 88 分，编程 95 分', homework: '作业全部按时提交，质量优秀', attendance: '全勤' },

    { id: '2024100201', name: '赵六', className: '软件工程2102', grades: '高数 45 分，英语 50 分，编程 55 分', homework: '多次未交作业，缺交率超过40%', attendance: '旷课5次' },

    { id: '2024100202', name: '孙七', className: '软件工程2102', grades: '高数 78 分，英语 80 分，编程 75 分', homework: '按时提交，质量良好', attendance: '全勤' },

    { id: '2024100301', name: '周八', className: '数据科学2101', grades: '高数 60 分，英语 70 分，编程 65 分', homework: '偶尔迟交，完成质量中等', attendance: '请假2次' },

    { id: '2024100302', name: '吴九', className: '数据科学2101', grades: '高数 88 分，英语 90 分，编程 92 分', homework: '优秀', attendance: '全勤' },

    { id: '2024100303', name: '郑十', className: '数据科学2101', grades: '高数 40 分，英语 55 分，编程 60 分', homework: '作业质量差，经常不交', attendance: '旷课8次，迟到多次' }

  ];



  for (var si = 0; si < mockStudents.length; si++) {

    mockStudents[si].status = mockStudents[si].status || 'pending';

    mockStudents[si].operationLog = mockStudents[si].operationLog || [];

  }



  function computeMockRisk(student) {

    if (student.status === 'resolved') return '\u4f4e';

    if (!student.grades && !student.homework && !student.attendance) return 'none';

    var analysis = analyzeRiskLevel(student.grades || '', student.homework || '', student.attendance || '');

    return analysis.level;

  }



  function getClassGroups() {

    var groups = {};

    for (var i = 0; i < mockStudents.length; i++) {

      var cn = mockStudents[i].className || '\u672a\u5206\u73ed';

      if (!groups[cn]) groups[cn] = [];

      groups[cn].push(mockStudents[i]);

    }

    return groups;

  }



  // ================================================================

  //  侧栏渲染

  // ================================================================

  function renderSidebar(filterText) {

    if (!sidebarTree) return;

    var groups = getClassGroups();

    var classNames = Object.keys(groups).sort();

    var html = '';

    var filterLower = (filterText || '').toLowerCase().trim();

    for (var c = 0; c < classNames.length; c++) {

      var cn = classNames[c];

      var students = groups[cn];

      var visibleCount = 0;

      var studentItems = '';

      for (var s = 0; s < students.length; s++) {

        var st = students[s];

        var risk = st._riskLevel || computeMockRisk(st);

        st._riskLevel = risk;

        var dotClass = 'risk-dot';

        if (risk === '\u9ad8') dotClass += ' risk-dot-high';

        else if (risk === '\u4e2d') dotClass += ' risk-dot-medium';

        else if (risk === '\u4f4e') dotClass += ' risk-dot-low';

        else dotClass += ' risk-dot-none';

        var nameLower = st.name.toLowerCase();

        var idLower = st.id.toLowerCase();

        var hidden = false;
        // Status filter
        var sFilter = sidebarStatusFilter ? sidebarStatusFilter.value : '';
        if (sFilter === 'pending' && st.status !== 'pending') hidden = true;
        else if (sFilter === 'processing' && st.status !== 'supporting' && st.status !== 'reviewing') hidden = true;
        else if (sFilter === 'resolved' && st.status !== 'resolved') hidden = true;

        if (filterLower) {

          if (nameLower.indexOf(filterLower) === -1 && idLower.indexOf(filterLower) === -1) hidden = true;

        }

        var activeClass = (selectedStudentId === st.id) ? ' active' : '';

        var filteredClass = hidden ? ' filtered-out' : '';

        if (!hidden) visibleCount++;

        studentItems += '<li class="student-item' + activeClass + filteredClass + '" data-student-id="' + st.id + '"><span class="' + dotClass + '"></span><span class="student-item-name">' + escapeHtml(st.name) + '</span><span class="student-item-id">' + escapeHtml(st.id) + '</span></li>';

      }

      html += '<div class="class-group"><div class="class-group-header" data-class="' + escapeHtml(cn) + '"><span class="class-group-arrow expanded">\u25b6</span><span>' + escapeHtml(cn) + '</span><span class="class-group-count">' + visibleCount + '/' + students.length + '</span></div><ul class="student-list" style="max-height:' + (students.length * 40) + 'px;">' + studentItems + '</ul></div>';

    }

    sidebarTree.innerHTML = html;

    var headers = sidebarTree.querySelectorAll('.class-group-header');

    for (var h = 0; h < headers.length; h++) {

      headers[h].addEventListener('click', function () {

        var arrow = this.querySelector('.class-group-arrow');

        var list = this.nextElementSibling;

        if (list.classList.contains('collapsed')) { list.classList.remove('collapsed'); arrow.classList.add('expanded'); }

        else { list.classList.add('collapsed'); arrow.classList.remove('expanded'); }

      });

    }

    var items = sidebarTree.querySelectorAll('.student-item:not(.filtered-out)');

    for (var i2 = 0; i2 < items.length; i2++) {

      items[i2].addEventListener('click', function () { selectStudent(this.getAttribute('data-student-id')); });

    }

  }



  function filterSidebar() { renderSidebar(sidebarSearch ? sidebarSearch.value : ''); }



  // ================================================================

  //  选择学生

  // ================================================================

  function selectStudent(studentId) {

    selectedStudentId = studentId;

    var student = null;

    for (var i = 0; i < mockStudents.length; i++) { if (mockStudents[i].id === studentId) { student = mockStudents[i]; break; } }

    if (!student) return;

    renderSidebar(sidebarSearch ? sidebarSearch.value : '');

    if (contentDashboard) contentDashboard.style.display = 'none';

    if (contentEmpty) contentEmpty.style.display = 'none';

    if (contentDetail) contentDetail.style.display = '';

    if (studentAvatar) studentAvatar.textContent = student.name.charAt(0);

    if (studentInfoName) studentInfoName.textContent = student.name;

    if (studentInfoId) studentInfoId.textContent = student.id;

    if (studentInfoClass) studentInfoClass.textContent = student.className || '\u672a\u5206\u73ed';

    var risk = student._riskLevel || computeMockRisk(student);

    student._riskLevel = risk;

    var card = contentDetail ? contentDetail.querySelector('.student-info-card') : null;

    if (studentInfoRisk) {

      if (risk === '\u9ad8') { studentInfoRisk.textContent = '\u9ad8\u98ce\u9669'; studentInfoRisk.className = 'risk-badge risk-high'; }

      else if (risk === '\u4e2d') { studentInfoRisk.textContent = '\u4e2d\u98ce\u9669'; studentInfoRisk.className = 'risk-badge risk-medium'; }

      else if (risk === '\u4f4e') { studentInfoRisk.textContent = '\u4f4e\u98ce\u9669'; studentInfoRisk.className = 'risk-badge risk-low'; }

      else { studentInfoRisk.textContent = '\u672a\u8bc4\u4f30'; studentInfoRisk.className = 'risk-badge'; }

    }

    if (card) { card.className = 'student-info-card risk-' + (risk === '\u9ad8' ? 'high' : risk === '\u4e2d' ? 'medium' : 'low'); }

    if (infoGrades) infoGrades.textContent = student.grades || '\u2014';

    if (infoHomework) infoHomework.textContent = student.homework || '\u2014';

    if (infoAttendance) infoAttendance.textContent = student.attendance || '\u2014';

    if (infoLab) infoLab.textContent = student.lab || '\u2014';

    if (infoCodeQuality) infoCodeQuality.textContent = student.codeQuality || '\u2014';

    if (infoLabReport) infoLabReport.textContent = student.labReport || '\u2014';

    // Render ticket card
    if (ticketCard && student.ticketId) {
      ticketCard.style.display = '';
      ticketIdEl.textContent = student.ticketId || '--';
      ticketTimeEl.textContent = student.ticketTime || '--';
      ticketReasonEl.textContent = student.ticketReason || '--';
      var ts = student.status || 'pending';
      var tsLabel = ts === 'pending' ? '待干预' : (ts === 'supporting' || ts === 'reviewing') ? '处理中' : '已办结';
      var tsCls = ts === 'pending' ? 'status-pending' : (ts === 'supporting' || ts === 'reviewing') ? 'status-supporting' : 'status-resolved';
      ticketStatusEl.textContent = tsLabel;
      ticketStatusEl.className = 'status-badge ' + tsCls;
      if (btnUpgrade) btnUpgrade.style.display = ts === 'resolved' ? 'none' : '';
      if (btnResolve) btnResolve.style.display = ts === 'resolved' ? 'none' : '';
    } else if (ticketCard) {
      ticketCard.style.display = 'none';
    }
    var st = student.status || 'pending';

    updateStatusDisplay(st);

    renderOperationLog(studentId);

    var ring = document.getElementById('studentRiskRing');

    if (ring) ring.style.display = 'none';

    switchTab('detail');

    showResultUI('empty');

    currentResult = null;

  }





  // ================================================================

  //  Tab 切换

  // ================================================================

  var STATUS_LABELS = { pending: '待干预', supporting: '帮扶中', reviewing: '核查中', resolved: '已解除' };

  var STATUS_CLASSES = { pending: 'status-pending', supporting: 'status-supporting', reviewing: 'status-reviewing', resolved: 'status-resolved' };



  function updateStatusDisplay(status) {

    if (!studentInfoStatus) return;

    studentInfoStatus.textContent = STATUS_LABELS[status] || '待干预';

    studentInfoStatus.className = 'status-badge ' + (STATUS_CLASSES[status] || 'status-pending');

    if (supportActions) supportActions.style.display = (status === 'pending' || status === 'supporting') ? '' : 'none';

    if (auditActions) auditActions.style.display = (status === 'reviewing' || (currentResult && currentResult.auditResult)) ? '' : 'none';

  }



  function switchTab(tabName) {

    for (var i = 0; i < tabItems.length; i++) {

      if (tabItems[i].getAttribute('data-tab') === tabName) tabItems[i].classList.add('active');

      else tabItems[i].classList.remove('active');

    }

    if (tabName === 'kbadmin') { selectedTab='kbadmin'; if(tabKbAdmin)tabKbAdmin.style.display=''; if(tabDetail)tabDetail.style.display='none'; if(tabHistory)tabHistory.style.display='none'; if(contentDashboard)contentDashboard.style.display='none'; if(tabKnowledge)tabKnowledge.style.display='none'; if(tabPlan)tabPlan.style.display='none'; if(tabCheckin)tabCheckin.style.display='none'; renderKbAdmin(); return; }
    if (tabName === 'checkin') { selectedTab='checkin'; if(tabCheckin)tabCheckin.style.display=''; if(tabDetail)tabDetail.style.display='none'; if(tabHistory)tabHistory.style.display='none'; if(contentDashboard)contentDashboard.style.display='none'; if(tabKnowledge)tabKnowledge.style.display='none'; if(tabPlan)tabPlan.style.display='none'; renderCheckinTable(); return; }
    if (tabName === 'plan') {
      selectedTab = 'plan';
      if (tabPlan) { tabPlan.style.display = 'block'; tabPlan.classList.add('active'); }
      if (tabDetail) { tabDetail.style.display = 'none'; tabDetail.classList.remove('active'); }
      if (tabHistory) { tabHistory.style.display = 'none'; tabHistory.classList.remove('active'); }
      if (contentDashboard) contentDashboard.style.display = 'none';
      if (tabKnowledge) { tabKnowledge.style.display = 'none'; tabKnowledge.classList.remove('active'); }
      renderSupportPlan();
      return;
    }
    if (tabName === 'knowledge') {

      if (tabKnowledge) tabKnowledge.style.display = '';

      if (tabDetail) tabDetail.style.display = 'none';

      if (tabHistory) tabHistory.style.display = 'none';

      if (contentDashboard) contentDashboard.style.display = 'none';

      renderKnowledgeTree();

      return;

    }

    if (tabName === 'dashboard') { showDashboard(); return; }

    if (tabDetail) {

      tabDetail.style.display = tabName === 'detail' ? '' : 'none';

      if (tabName === 'detail') tabDetail.classList.add('active');

      else tabDetail.classList.remove('active');

    }

    if (tabHistory) {

      tabHistory.style.display = tabName === 'history' ? '' : 'none';

      if (tabName === 'history') tabHistory.classList.add('active');

      else tabHistory.classList.remove('active');

    }

  }



  function showResultUI(state) {

    if (resultLoading) resultLoading.style.display = state === 'loading' ? '' : 'none';

    if (resultContent) resultContent.style.display = state === 'result' ? '' : 'none';

    if (resultError) resultError.style.display = state === 'error' ? '' : 'none';

  }



  // ================================================================

  //  弹窗

  // ================================================================

  function openModal(isEdit) {

    editingStudentId = isEdit ? selectedStudentId : null;

    if (modalTitle) modalTitle.textContent = isEdit ? '\u7f16\u8f91\u5b66\u751f' : '\u65b0\u589e\u5b66\u751f';

    if (submitBtnText) submitBtnText.textContent = isEdit ? '\ud83d\udcbe \u4fdd\u5b58\u4fee\u6539' : '\ud83d\udd0d \u63d0\u4ea4\u5206\u6790';

    if (isEdit && selectedStudentId) {

      var student = null;

      for (var i = 0; i < mockStudents.length; i++) { if (mockStudents[i].id === selectedStudentId) { student = mockStudents[i]; break; } }

      if (student) {

        document.getElementById('studentName').value = student.name || '';

        document.getElementById('studentId').value = student.id || '';

        if (studentClassField) studentClassField.value = student.className || '';

        document.getElementById('studentGrades').value = student.grades || '';

        document.getElementById('studentHomework').value = student.homework || '';

        document.getElementById('studentAttendance').value = student.attendance || '';

      }

    } else { studentForm.reset(); hideFormError(); }

    if (studentModal) studentModal.style.display = '';

    document.getElementById('studentName').focus();

  }



  function closeModal() { if (studentModal) studentModal.style.display = 'none'; hideFormError(); }



  function showFormError(msg) { formError.textContent = msg; formError.style.display = ''; }

  function hideFormError() { formError.style.display = 'none'; }



  // ================================================================

  //  初始化 + 事件绑定

  // ================================================================

  // 持久化学生状态

  function saveStudentStates() {

    var states = {};

    for (var i = 0; i < mockStudents.length; i++) {

      var s = mockStudents[i];

      states[s.id] = { riskLevel: s._riskLevel || '', status: s.status || 'pending', ticketId: s.ticketId || '', ticketTime: s.ticketTime || '', ticketReason: s.ticketReason || '', supportPlan: s.supportPlan || null };

    }

    localStorage.setItem('studentWarningStates', JSON.stringify(states));

  }



  function loadStudentStates() {

    // Clear cached risk levels for fresh recalculation

    localStorage.removeItem('studentWarningStates');

    var raw = localStorage.getItem('studentWarningStates');

    if (!raw) return;

    try {

      var states = JSON.parse(raw);

      for (var i = 0; i < mockStudents.length; i++) {

        var s = mockStudents[i];

        if (states[s.id]) {

          if (states[s.id].riskLevel) s._riskLevel = states[s.id].riskLevel;

          if (states[s.id].status) s.status = states[s.id].status;

        }

      }

    } catch(e) {}

  }





  // 设置面板

  var settingsPanel = document.getElementById('settingsPanel');

  var ruleSelector = document.getElementById('ruleSelector');

  var applyRuleBtn = document.getElementById('applyRuleBtn');

  var currentRuleLabel = document.getElementById('currentRuleLabel');

  var scoreDetail = document.getElementById('scoreDetail');



  function initSettings() {

    if (!ruleSelector) return;

    var names = RiskPluginManager.getNames();

    ruleSelector.innerHTML = names.map(function(n) {

      return '<option value="' + n.id + '"' + (n.id === RiskPluginManager.getActive() ? ' selected' : '') + '>' + n.name + '</option>';

    }).join('');

    updateRuleLabel();

  }



  function updateRuleLabel() {

    var active = RiskPluginManager.getActive();

    var plugin = RiskPluginManager.plugins[active];

    if (currentRuleLabel) currentRuleLabel.textContent = plugin ? '(' + plugin.name + ')' : '';

  }



  function applyRule() {

    if (!ruleSelector) return;

    var newRule = ruleSelector.value;

    RiskPluginManager.setActive(newRule);

    updateRuleLabel();

    // Recalculate all students

    for (var i = 0; i < mockStudents.length; i++) {

      var s = mockStudents[i];

      var result = RiskPluginManager.score({

        name: s.name, studentId: s.id, grades: s.grades || '',

        homework: s.homework || '', attendance: s.attendance || '',

        lab: s.lab || '', codeQuality: s.codeQuality || '', labReport: s.labReport || ''

      });

      s._riskLevel = result.level;

    }

    saveStudentStates();

    renderSidebar(sidebarSearch ? sidebarSearch.value : '');

    if (selectedStudentId) selectStudent(selectedStudentId);

    showToast('已切换为：' + (RiskPluginManager.plugins[newRule] ? RiskPluginManager.plugins[newRule].name : newRule));

    if (settingsPanel) settingsPanel.style.display = 'none';

  }



  function renderScoreDetail(scoringResult) {

    if (!scoreDetail || !scoringResult || !scoringResult.details) return;

    scoreDetail.style.display = '';

    var activePlugin = RiskPluginManager.plugins[RiskPluginManager.getActive()];

    var ruleName = activePlugin ? activePlugin.name : '加权综合版';

    var levelText = scoringResult.level === '高' ? '高风险' : scoringResult.level === '中' ? '中风险' : '低风险';

    var levelCls = scoringResult.level === '高' ? 'risk-high' : scoringResult.level === '中' ? 'risk-medium' : 'risk-low';

    var html = '';

    // 总分概览

    html += '<div class="score-overview">';

    html += '<div class="score-overview-left"><span class="score-big">' + scoringResult.score + '</span><span class="score-unit">分</span></div>';

    html += '<div class="score-overview-right"><span class="risk-badge ' + levelCls + '">' + levelText + '</span><span class="score-rule-name">' + ruleName + '</span></div>';

    html += '</div>';

    // 明细表格

    html += '<table class="score-table"><thead><tr><th>考核指标</th><th>单项得分</th><th>权重占比</th><th>扣分说明</th></tr></thead><tbody>';

    scoringResult.details.forEach(function(d) {

      var penalty = (d.maxScore && d.score < d.maxScore) || (d.score < 60) || (d.penalty && d.penalty > 0);

      var rowCls = penalty ? ' score-row-penalty' : ' score-row-ok';

      var penaltyNote = penalty ? (d.penalty ? '-' + d.penalty : '-' + (100 - (d.score || 0))) : '正常';

      html += '<tr class="' + rowCls + '"><td>' + d.field + '</td><td>' + (d.score || 0) + '</td><td>' + (d.weight ? (d.weight * 100).toFixed(0) + '%' : '-') + '</td><td>' + penaltyNote + '</td></tr>';

    });

    html += '</tbody></table>';

    // 规则说明按钮

    html += '<div class="score-footer"><button class="btn btn-text" id="viewRuleBtn">查看评分规则</button></div>';

    scoreDetail.innerHTML = html;

    // Bind rule view button

    var btn = document.getElementById('viewRuleBtn');

    if (btn) {

      btn.addEventListener('click', function() {

        var desc = activePlugin ? activePlugin.description : '';

        if (!desc) { showToast('暂无规则说明'); return; }

        // Create simple alert/modal

        var ruleModal = document.getElementById('ruleDescModal');

        if (!ruleModal) {

          ruleModal = document.createElement('div');

          ruleModal.id = 'ruleDescModal';

          ruleModal.className = 'modal-overlay';

          ruleModal.style.display = '';

          ruleModal.innerHTML = '<div class="modal-panel" style="max-width:480px;"><div class="modal-header"><h2 class="modal-title">' + ruleName + ' - 评分标准</h2><button class="modal-close" id="ruleModalClose">&times;</button></div><div class="modal-body" style="font-size:13px;line-height:1.8;">' + desc + '</div></div>';

          document.body.appendChild(ruleModal);

          document.getElementById('ruleModalClose').addEventListener('click', function() { ruleModal.remove(); });

          ruleModal.addEventListener('click', function(e) { if (e.target === ruleModal) ruleModal.remove(); });

        }

      });

    }

  }



  function initDemoPlans() {
    for (var ip = 0; ip < mockStudents.length; ip++) {
      var s = mockStudents[ip];
      if (s.supportPlan && s.supportPlan.weeks && s.supportPlan.weeks.length > 0) continue;
      // Generate demo plan: 2 weeks, 3 days each
      var items1 = [];
      for (var d = 0; d < 3; d++) {
        var kb = knowledgeBase[d % knowledgeBase.length];
        items1.push({ day: d+1, task: '学习《' + kb.title + '》', resource: (kb.resources||['讲义'])[0], duration: '2h', knowledgeId: kb.id, item: kb });
      }
      var items2 = [];
      for (var d2 = 0; d2 < 3; d2++) {
        var kb2 = knowledgeBase[(d2+3) % knowledgeBase.length];
        items2.push({ day: d2+1, task: '复习《' + kb2.title + '》并完成习题', resource: '习题集', duration: '1.5h', knowledgeId: kb2.id, item: kb2 });
      }
      s.supportPlan = { status: 'draft', createdAt: formatTime(new Date()), weeks: [
        { week: 1, title: '第 1 周', items: items1 },
        { week: 2, title: '第 2 周', items: items2 }
      ], history: [{action:'系统初始化',time:formatTime(new Date()),operator:'系统'}] };
    }
  }

  function init() { initDemoPlans(); updateApiBadge(); initSettings(); loadStudentStates(); loadHistory(); renderSidebar(); bindEvents(); setupOcrEvents(); setupDropEvents(); switchTab('detail'); showDashboard(); }



  function updateApiBadge() { if (!apiModeBadge) return;

    if (isMock) { apiModeBadge.textContent = '\u6a21\u62df\u6a21\u5f0f'; apiModeBadge.className = 'badge badge-mock'; }

    else { apiModeBadge.textContent = '\u771f\u5b9e\u6a21\u5f0f'; apiModeBadge.className = 'badge badge-real'; }

  }



  function bindEvents() {

    if (studentForm) studentForm.addEventListener('submit', handleSubmit);

    if (clearBtn) clearBtn.addEventListener('click', function () { studentForm.reset(); hideFormError(); });

    if (retryBtn) retryBtn.addEventListener('click', handleRetry);

    exportBtn.addEventListener('click', function() { handleExport(false); });

    if (exportReportBtn) exportReportBtn.addEventListener('click', handleExportReport);

    if (newAnalysisBtn) newAnalysisBtn.addEventListener('click', handleNewAnalysis);

    if (clearHistoryBtn) clearHistoryBtn.addEventListener('click', handleClearHistory);

    if (addStudentBtn) addStudentBtn.addEventListener('click', function () { openModal(false); });

    if (modalCloseBtn) modalCloseBtn.addEventListener('click', closeModal);

    if (editStudentBtn) editStudentBtn.addEventListener('click', function () { openModal(true); });

    if (analyzeStudentBtn) analyzeStudentBtn.addEventListener('click', function () {

      openModal(false);

      if (selectedStudentId) {

        var student = null;

        for (var i = 0; i < mockStudents.length; i++) { if (mockStudents[i].id === selectedStudentId) { student = mockStudents[i]; break; } }

        if (student) {

          document.getElementById('studentName').value = student.name || '';

          document.getElementById('studentId').value = student.id || '';

          if (studentClassField) studentClassField.value = student.className || '';

          document.getElementById('studentGrades').value = student.grades || '';

          document.getElementById('studentHomework').value = student.homework || '';

          document.getElementById('studentAttendance').value = student.attendance || '';

          if (studentLabField) studentLabField.value = student.lab || '';

          if (studentCodeQualityField) studentCodeQualityField.value = student.codeQuality || '';

          if (studentLabReportField) studentLabReportField.value = student.labReport || '';

        }

      }

    });

    if (studentModal) { studentModal.addEventListener('click', function (e) { if (e.target === studentModal) closeModal(); }); }

    if (sidebarSearch) sidebarSearch.addEventListener('input', filterSidebar);
    if (sidebarStatusFilter) sidebarStatusFilter.addEventListener('change', function() {
      renderSidebar(sidebarSearch ? sidebarSearch.value : '');
    });

    if (knowledgeSearch) knowledgeSearch.addEventListener('input', function() { var q = this.value; var results = searchKnowledge(q); highlightedKnowledgeId = null; renderKnowledgeTreeFiltered(results); });

    for (var t = 0; t < tabItems.length; t++) {

      tabItems[t].addEventListener('click', function () {

        var tabName = this.getAttribute('data-tab');

        switchTab(tabName);

        selectedTab = tabName;

        if (tabName === 'history') { loadHistory(); if (selectedStudentId) renderOperationLog(selectedStudentId); renderLedger(); }

      });

    }

    var navItems = document.querySelectorAll('.nav-item');

    for (var n = 0; n < navItems.length; n++) {

      navItems[n].addEventListener('click', function () {

        for (var j = 0; j < navItems.length; j++) navItems[j].classList.remove('active');

        var nav = this.getAttribute('data-nav');

        if (nav === 'classroom') { this.classList.add('active'); openImportModal(); }

        else if (nav === 'knowledge') { this.classList.add('active'); switchTab('knowledge'); }

        else if (nav === 'settings') { if (settingsPanel) { var sp = settingsPanel; sp.style.display = sp.style.display === 'none' ? '' : 'none'; } this.classList.add('active'); }

        else if (nav !== 'warning') { showToast('\u6a21\u5757\u5f00\u53d1\u4e2d'); this.classList.add('active'); }

        else { this.classList.add('active'); }

      });

    }

    if (importModalCloseBtn) importModalCloseBtn.addEventListener('click', closeImportModal);

    if (importCancelBtn) importCancelBtn.addEventListener('click', closeImportModal);

    if (importModal) importModal.addEventListener('click', function(e) { if (e.target === importModal) closeImportModal(); });

    if (importDropZone) {

      importDropZone.addEventListener('click', function() { if (importFileInput) importFileInput.click(); });

      importDropZone.addEventListener('dragover', function(e) { e.preventDefault(); });

      importDropZone.addEventListener('drop', function(e) { e.preventDefault(); var files = e.dataTransfer.files; if (files && files.length > 0) handleImportFile(files[0]); });

    }

    if (importFileInput) importFileInput.addEventListener('change', function() { if (this.files && this.files[0]) handleImportFile(this.files[0]); });

    if (importConfirmBtn) importConfirmBtn.addEventListener('click', confirmImport);

    if (filterClass) filterClass.addEventListener('change', applyLedgerFilters);

    if (filterRisk) filterRisk.addEventListener('change', applyLedgerFilters);

    if (filterSearch) filterSearch.addEventListener('input', function() { currentLedgerFilters.search = this.value.toLowerCase(); renderLedger(); });

    if (exportLedgerBtn) exportLedgerBtn.addEventListener('click', exportLedger);

    if (applyRuleBtn) applyRuleBtn.addEventListener('click', applyRule);
    if (btnUpgrade) btnUpgrade.addEventListener('click', function() {
      if (!selectedStudentId) return;
      var student = null;
      for (var i = 0; i < mockStudents.length; i++) { if (mockStudents[i].id === selectedStudentId) { student = mockStudents[i]; break; } }
      if (!student) return;
      var newLevel = student._riskLevel === '低' ? '中' : '高';
      student._riskLevel = newLevel;
      changeStudentStatus(selectedStudentId, 'pending');
      addOperationLog(selectedStudentId, 'manual_upgrade', '手动升级预警为' + (newLevel === '高' ? '高风险' : '中风险'));
      selectStudent(selectedStudentId);
      saveStudentStates();
      renderSidebar();
      showToast('预警已升级为' + (newLevel === '高' ? '高风险' : '中风险'));
    });
    if (btnApprovePlan) btnApprovePlan.addEventListener('click', approvePlan);
    if (btnRejectPlan) btnRejectPlan.addEventListener('click', rejectPlan);
    if (btnEditPlan) btnEditPlan.addEventListener('click', editPlan);
    if (ckDateFilter) ckDateFilter.addEventListener('change', renderCheckinTable);
    if (ckStatusFilter) ckStatusFilter.addEventListener('change', renderCheckinTable);
    if (ckVerifyFilter) ckVerifyFilter.addEventListener('change', renderCheckinTable);
    if (ckSearch) ckSearch.addEventListener('input', renderCheckinTable);
    if (ckSelectAll) ckSelectAll.addEventListener('change', function() { var cbs = ckTableBody.querySelectorAll('.ck-checkbox'); cbs.forEach(function(cb) { cb.checked = this.checked; }.bind(this)); });
    if (btnBatchApprove) btnBatchApprove.addEventListener('click', function() { batchVerify('approved'); });
    if (btnBatchReject) btnBatchReject.addEventListener('click', function() { batchVerify('rejected'); });
    if (document.getElementById('btnOcrDemo')) document.getElementById('btnOcrDemo').addEventListener('click', realOcrWithImage);
    if (document.getElementById('btnAsrDemo')) document.getElementById('btnAsrDemo').addEventListener('click', simAsr);
    if (document.getElementById('btnQaDemo')) document.getElementById('btnQaDemo').addEventListener('click', simQa);
    if (document.getElementById('btnAgentConfig')) document.getElementById('btnAgentConfig').addEventListener('click', openAgentConfig);
    if (document.getElementById('agentModalClose')) document.getElementById('agentModalClose').addEventListener('click', function() { agentModal.style.display = 'none'; saveAgentConfig(); });
    if (agentModal) agentModal.addEventListener('click', function(e) { if (e.target === agentModal) { agentModal.style.display = 'none'; saveAgentConfig(); } });
    var agentTabs = agentModal ? agentModal.querySelectorAll('.tab-item') : [];
    agentTabs.forEach(function(t) { t.addEventListener('click', function() { currentAgent = this.getAttribute('data-agent'); renderAgentTab(); }); });
    if (document.getElementById('agentTemp')) document.getElementById('agentTemp').addEventListener('input', function() { document.getElementById('tempVal').textContent = this.value; });
    if (document.getElementById('agentTokens')) document.getElementById('agentTokens').addEventListener('input', function() { document.getElementById('tokenVal').textContent = this.value; });
    if (document.getElementById('btnResetPrompt')) document.getElementById('btnResetPrompt').addEventListener('click', resetAgentPrompt);
    if (document.getElementById('btnTestAgent')) document.getElementById('btnTestAgent').addEventListener('click', testAgent);
    if (exportDropdownWrap) {
      document.getElementById('btnExportDropdown').addEventListener('click', toggleExportMenu);
      exportDropdownMenu.querySelectorAll('.dropdown-item').forEach(function(item) {
        item.addEventListener('click', function() {
          var type = this.getAttribute('data-export');
          if (type === 'students') exportStudentsXLSX();
          else if (type === 'tickets') exportTicketsXLSX();
          else if (type === 'checkin') exportCheckinXLSX();
          exportDropdownMenu.style.display = 'none';
          showToast('报表已导出');
        });
      });
    }
    if (ckDetailClose) ckDetailClose.addEventListener('click', function() { ckDetailModal.style.display = 'none'; });
    if (ckDetailModal) ckDetailModal.addEventListener('click', function(e) { if (e.target === ckDetailModal) ckDetailModal.style.display = 'none'; });
    if (kbAdminSearch) kbAdminSearch.addEventListener('input', renderKbAdmin);
    if (document.getElementById('btnAddKb')) document.getElementById('btnAddKb').addEventListener('click', function() { openKbEdit(null); });
    if (document.getElementById('btnSimUpload')) document.getElementById('btnSimUpload').addEventListener('click', simUpload);
    if (document.getElementById('btnKbTest')) document.getElementById('btnKbTest').addEventListener('click', kbTestSearch);
    if (document.getElementById('btnKbSave')) document.getElementById('btnKbSave').addEventListener('click', saveKbEntry);
    if (document.getElementById('kbEditClose')) document.getElementById('kbEditClose').addEventListener('click', function() { kbEditModal.style.display = 'none'; });
    if (kbEditModal) kbEditModal.addEventListener('click', function(e) { if (e.target === kbEditModal) kbEditModal.style.display = 'none'; });
    if (btnResolve) btnResolve.addEventListener('click', function() {
      if (!selectedStudentId) return;
      if (!confirm('确认标记为已办结？')) return;
      changeStudentStatus(selectedStudentId, 'resolved');
      addOperationLog(selectedStudentId, 'manual_resolve', '手动标记已办结');
      selectStudent(selectedStudentId);
      saveStudentStates();
      renderSidebar();
      showToast('工单已办结');
    });

    if (resultContent) {

      resultContent.addEventListener('click', function (e) {

        var btn = e.target.closest('[data-action]');

        if (btn) { e.preventDefault(); handleCardAction(btn.getAttribute('data-action')); }

      });

    }

    document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && studentModal && studentModal.style.display !== 'none') closeModal(); });

  }



  // ================================================================

  //  表单处理

  // ================================================================

  function validateFormInput() {

    var errors = [];

    var id = document.getElementById('studentId').value.trim();

    if (id && !/^\d{6,12}$/.test(id)) errors.push('学号格式不正确（6-12位数字）');

    var grades = document.getElementById('studentGrades').value.trim();

    var scores = grades.match(/(\d+)\s*分/g);

    if (scores) {

      for (var i = 0; i < scores.length; i++) {

        var s = parseInt(scores[i].match(/\d+/)[0]);

        if (s < 0 || s > 100) { errors.push('成绩分数应在0-100之间（发现: ' + s + '）'); break; }

      }

    }

    return errors;

  }



    function handleSubmit(e) {

    e.preventDefault();

    var name = document.getElementById('studentName').value.trim();

    var id = document.getElementById('studentId').value.trim();

    if (!name) { showFormError('\u8bf7\u8f93\u5165\u5b66\u751f\u59d3\u540d'); return; }

    if (!id) { showFormError('\u8bf7\u8f93\u5165\u5b66\u53f7'); return; }

    hideFormError();

    var className = studentClassField ? studentClassField.value.trim() : '';

    var data = {

      name: name, studentId: id, className: className,

      grades: document.getElementById('studentGrades').value.trim(),

      homework: document.getElementById('studentHomework').value.trim(),

      attendance: document.getElementById('studentAttendance').value.trim(),

      lab: studentLabField ? studentLabField.value.trim() : '',

      codeQuality: studentCodeQualityField ? studentCodeQualityField.value.trim() : '',

      labReport: studentLabReportField ? studentLabReportField.value.trim() : ''

    };

    lastSubmittedData = data;

    if (editingStudentId) {

      for (var i = 0; i < mockStudents.length; i++) {

        if (mockStudents[i].id === editingStudentId) { mockStudents[i].name = name; mockStudents[i].id = id; mockStudents[i].className = className; mockStudents[i].grades = data.grades; mockStudents[i].homework = data.homework; mockStudents[i].attendance = data.attendance; delete mockStudents[i]._riskLevel; break; }

      }

    } else {

      var exists = false;

      for (var j = 0; j < mockStudents.length; j++) {

        if (mockStudents[j].id === id) { mockStudents[j].name = name; mockStudents[j].className = className; mockStudents[j].grades = data.grades; mockStudents[j].homework = data.homework; mockStudents[j].attendance = data.attendance;

          mockStudents[j].lab = data.lab || '';

          mockStudents[j].codeQuality = data.codeQuality || '';

          mockStudents[j].labReport = data.labReport || ''; delete mockStudents[j]._riskLevel; exists = true; break; }

      }

      if (!exists) mockStudents.push({ id: id, name: name, className: className || '\u672a\u5206\u73ed', grades: data.grades, homework: data.homework, attendance: data.attendance, lab: data.lab||'', codeQuality: data.codeQuality||'', labReport: data.labReport||'' });

    }

    closeModal();

    selectedStudentId = id;

    renderSidebar(sidebarSearch ? sidebarSearch.value : '');

    selectStudent(id);

    showResultUI('loading');

    setSubmitting(true);

    runStepper(function () {});

    callAPI(data).then(function (result) { finishStepper(); setTimeout(function () { handleResult(result); }, 600); }).catch(function (err) { handleError(err); });

  }



  function handleRetry() {

    if (lastSubmittedData) {

      showResultUI('loading'); setSubmitting(true); runStepper(function () {});

      callAPI(lastSubmittedData).then(function (result) { finishStepper(); setTimeout(function () { handleResult(result); }, 600); }).catch(function (err) { handleError(err); });

    }

  }



  function handleNewAnalysis() { showResultUI('empty'); currentResult = null; }



  function setSubmitting(disabled) { submitBtn.disabled = disabled; submitBtnText.textContent = disabled ? '\u5206\u6790\u4e2d...' : '\ud83d\udd0d \u63d0\u4ea4\u5206\u6790'; }



  // ================================================================

  //  步进器

  // ================================================================

  function resetStepper() { [step1, step2, step3].forEach(function (s) { s.className = 'step'; }); stepLines.forEach(function (l) { l.className = 'step-line'; }); }

  function activateStep(stepIndex, callback) { var steps = [step1, step2, step3]; var step = steps[stepIndex]; step.className = 'step active'; setTimeout(function () { step.className = 'step done'; if (stepIndex < 2) stepLines[stepIndex].className = 'step-line done'; if (callback) callback(); }, 400); }

  function runStepper(finalCallback) { resetStepper(); setTimeout(function () { activateStep(0, function () { setTimeout(function () { activateStep(1, function () { if (finalCallback) finalCallback(); }); }, 300); }); }, 200); }

  function finishStepper() { step3.className = 'step active'; setTimeout(function () { step3.className = 'step done'; stepLines[1].className = 'step-line done'; }, 400); }



  // ================================================================

  //  结果渲染

  // ================================================================

  function handleResult(result) {

    currentResult = result; setSubmitting(false); showResultUI('result');

    if (supportActions) supportActions.style.display = '';

    if (auditActions) auditActions.style.display = '';

    if (exportReportBtn) exportReportBtn.style.display = '';
    // Generate ticket ID if first analysis
    if (!result.ticketId) {
      for (var ti = 0; ti < mockStudents.length; ti++) {
        if (mockStudents[ti].id === result.studentId) {
          if (!mockStudents[ti].ticketId) {
            mockStudents[ti].ticketId = 'WT-' + result.studentId + '-' + new Date().toISOString().slice(2,10).replace(/-/g,'');
            mockStudents[ti].ticketTime = result.timestamp;
            mockStudents[ti].ticketReason = (result.riskAnalysis.factors || []).slice(0,3).join('；');
          }
          result.ticketId = mockStudents[ti].ticketId;
          result.ticketTime = mockStudents[ti].ticketTime;
          result.ticketReason = mockStudents[ti].ticketReason;
          break;
        }
      }
    }

    renderResultCards(result); addToHistory(result); updateStudentRiskInSidebar(result);
    // Generate support plan from knowledge matches
    var factors = result.riskAnalysis.factors || [];
    var matchedKb = typeof matchKnowledge !== 'undefined' ? matchKnowledge(factors) : [];
    // Fallback: always include at least 5 knowledge items
    if (matchedKb.length < 3 && typeof knowledgeBase !== 'undefined') {
      for (var fbi = 0; fbi < Math.min(5, knowledgeBase.length); fbi++) {
        var alreadyIn = false;
        for (var mbi = 0; mbi < matchedKb.length; mbi++) {
          if (matchedKb[mbi].id === knowledgeBase[fbi].id) { alreadyIn = true; break; }
        }
        if (!alreadyIn) matchedKb.push(knowledgeBase[fbi]);
      }
    }
    if (matchedKb.length > 0 && typeof generateLearningPath !== 'undefined') {
      var lp = generateLearningPath(matchedKb);
      for (var wi = 0; wi < lp.length; wi++) {
        for (var di = 0; di < lp[wi].items.length; di++) {
          lp[wi].items[di].duration = '2h';
          lp[wi].items[di].knowledgeId = lp[wi].items[di].item ? lp[wi].items[di].item.id : '';
        }
      }
      for (var si = 0; si < mockStudents.length; si++) {
        if (mockStudents[si].id === result.studentId) {
          mockStudents[si].supportPlan = mockStudents[si].supportPlan || {};
          mockStudents[si].supportPlan.status = mockStudents[si].supportPlan.status || 'draft';
          mockStudents[si].supportPlan.createdAt = formatTime(new Date());
          mockStudents[si].supportPlan.weeks = lp;
          if (!mockStudents[si].supportPlan.history) mockStudents[si].supportPlan.history = [];
          mockStudents[si].supportPlan.history.unshift({action:'created',time:formatTime(new Date()),operator:'系统'});
          break;
        }
      }
    }
    saveStudentStates();

  }



  function handleError(err) { setSubmitting(false); showResultUI('error'); resultErrorText.textContent = err.message || '\u5206\u6790\u8bf7\u6c42\u5931\u8d25'; console.error('[API Error]', err); }



  function updateStudentRiskInSidebar(result) {

    var risk = result.riskAnalysis.level;

    for (var i = 0; i < mockStudents.length; i++) { if (mockStudents[i].id === result.studentId) { mockStudents[i]._riskLevel = risk; break; } }

    var card = contentDetail ? contentDetail.querySelector('.student-info-card') : null;

    if (studentInfoRisk) {

      if (risk === '\u9ad8') { studentInfoRisk.textContent = '\u9ad8\u98ce\u9669'; studentInfoRisk.className = 'risk-badge risk-high'; }

      else if (risk === '\u4e2d') { studentInfoRisk.textContent = '\u4e2d\u98ce\u9669'; studentInfoRisk.className = 'risk-badge risk-medium'; }

      else { studentInfoRisk.textContent = '\u4f4e\u98ce\u9669'; studentInfoRisk.className = 'risk-badge risk-low'; }

    }

    if (card) { card.className = 'student-info-card risk-' + (risk === '\u9ad8' ? 'high' : risk === '\u4e2d' ? 'medium' : 'low'); }

    if (result && result.riskAnalysis && result.riskAnalysis.score !== undefined) updateRiskRing(result.riskAnalysis.score);

  }







  function renderResultCards(result) {
    var risk = result.riskAnalysis;
    var support = result.supportPlan;
    var audit = result.auditResult;
    var riskCardEl = document.getElementById('riskCard');
    var supportCardEl = document.getElementById('supportCard');
    var auditCardEl = document.getElementById('auditCard');
    if (riskCardEl) riskCardEl.className = 'card card-warning';
    if (supportCardEl) supportCardEl.className = 'card card-support';
    if (auditCardEl) auditCardEl.className = 'card card-audit';
    var levelClass = '';
    var levelText = '';
    if (risk.level === '高') { levelClass = 'risk-high'; levelText = '高风险'; }
    else if (risk.level === '中') { levelClass = 'risk-medium'; levelText = '中风险'; }
    else { levelClass = 'risk-low'; levelText = '低风险'; }
    riskBadge.textContent = levelText;
    riskBadge.className = 'risk-badge ' + levelClass;
    var riskHtml = '';
    if (risk.score !== undefined) riskHtml += '<p><strong>风险评分：</strong><span class="highlight-num">' + risk.score + '</span> / 100</p>';
    if (risk.details) riskHtml += '<p>' + risk.details + '</p>';
    if (risk.factors && risk.factors.length > 0) {
      riskHtml += '<p style="margin-top:8px;"><strong>风险因素：</strong></p><ul class="result-list result-list-warn">';
      risk.factors.forEach(function (f) { riskHtml += '<li>' + f + '</li>'; });
      riskHtml += '</ul>';
    }
    riskBody.innerHTML = riskHtml;
    var supportHtml = '';
    if (support.summary) supportHtml += '<p>' + support.summary + '</p>';
    if (support.recommendations && support.recommendations.length > 0) {
      supportHtml += '<p style="margin-top:8px;"><strong>帮扶措施：</strong></p><ul class="result-list result-list-measure">';
      support.recommendations.forEach(function (r) { supportHtml += '<li>' + r + '</li>'; });
      supportHtml += '</ul>';
    }
    var auditClass = audit.status === 'pass' ? 'audit-pass' : 'audit-fail';
    var auditText = audit.status === 'pass' ? '核查通过' : '核查未通过';
    auditBadge.textContent = auditText;
    auditBadge.className = 'audit-badge ' + auditClass;
    var auditHtml = '<p>' + audit.message + '</p>';
    if (audit.details) auditHtml += '<p style="margin-top:4px;color:#5f6368;font-size:12px;">' + audit.details + '</p>';
    auditBody.innerHTML = auditHtml;
  }

  var riskRingEl = document.getElementById('studentRiskRing');
  var riskRingFill = document.getElementById('riskRingFill');
  var riskRingText = document.getElementById('riskRingText');
  var CIRCUMFERENCE = 2 * Math.PI * 30;

  function updateRiskRing(score) {
    if (!riskRingEl || !riskRingFill || !riskRingText) return;
    riskRingEl.style.display = '';
    var offset = CIRCUMFERENCE - (score / 100) * CIRCUMFERENCE;
    riskRingFill.style.strokeDasharray = CIRCUMFERENCE;
    riskRingFill.style.strokeDashoffset = offset;
    riskRingText.textContent = score;
    riskRingFill.setAttribute('class', 'risk-ring-fill');
    if (score < 40) riskRingFill.setAttribute('class', riskRingFill.getAttribute('class') + ' score-high');
    else if (score < 80) riskRingFill.setAttribute('class', riskRingFill.getAttribute('class') + ' score-medium');
    else riskRingFill.setAttribute('class', riskRingFill.getAttribute('class') + ' score-low');
  }



  // ================================================================

  //  导出报告

  // ================================================================

  function handleExport() {

    var includePath = arguments[0] === true;

    if (!currentResult) return;

    var text = buildExportText(currentResult, includePath);

    if (window.electronAPI && window.electronAPI.exportToFile) {

      window.electronAPI.exportToFile(text).then(function (res) { if (res.success) showToast('报告已保存'); else showToast('保存失败'); });

    } else { navigator.clipboard.writeText(text).then(function () { showToast('报告已复制到剪贴板'); }).catch(function () { showToast('导出失败'); }); }

  }



  function handleExportReport() {

    handleExport(true);

  }



    function handleExport() {

    if (!currentResult) return;

    var text = buildExportText(currentResult);

    if (window.electronAPI && window.electronAPI.exportToFile) {

      window.electronAPI.exportToFile(text).then(function (res) { if (res.success) showToast('\u62a5\u544a\u5df2\u4fdd\u5b58'); else showToast('\u4fdd\u5b58\u5931\u8d25'); });

    } else { navigator.clipboard.writeText(text).then(function () { showToast('\u62a5\u544a\u5df2\u590d\u5236'); }).catch(function () { showToast('\u5bfc\u51fa\u5931\u8d25'); }); }

  }



  function buildExportText(result) {

    var lines = ['\u2501' .repeat(40), '  \u5b66\u4e1a\u9884\u8b66\u5e2e\u6276\u5e73\u53f0 \u2014 \u5206\u6790\u62a5\u544a', '\u2501'.repeat(40), '', '\u5b66\u751f\u59d3\u540d\uff1a' + (result.studentName || '\u2014'), '\u5b66    \u53f7\uff1a' + (result.studentId || '\u2014'), '\u5206\u6790\u65f6\u95f4\uff1a' + (result.timestamp || '\u2014'), '', '\u3010\u9884\u8b66\u5206\u6790\u3011', '\u98ce\u9669\u7b49\u7ea7\uff1a' + result.riskAnalysis.level];

    if (result.riskAnalysis.score !== undefined) lines.push('\u98ce\u9669\u8bc4\u5206\uff1a' + result.riskAnalysis.score + ' / 100');

    if (result.riskAnalysis.details) lines.push('\u8be6\u7ec6\uff1a' + result.riskAnalysis.details);

    if (result.riskAnalysis.factors && result.riskAnalysis.factors.length > 0) { lines.push('\u98ce\u9669\u56e0\u7d20\uff1a'); result.riskAnalysis.factors.forEach(function (f, i) { lines.push('  ' + (i + 1) + '. ' + f); }); }

    lines.push(''); lines.push('\u3010\u5e2e\u6276\u65b9\u6848\u3011');

    if (result.supportPlan.summary) lines.push(result.supportPlan.summary);

    if (result.supportPlan.recommendations) { lines.push('\u63aa\u65bd\uff1a'); result.supportPlan.recommendations.forEach(function (r, i) { lines.push('  ' + (i + 1) + '. ' + r); }); }

    lines.push(''); lines.push('\u3010\u6838\u67e5\u7ed3\u8bba\u3011');

    lines.push('\u7ed3\u679c\uff1a' + (result.auditResult.status === 'pass' ? '\u5408\u683c' : '\u4e0d\u5408\u683c'));

    lines.push('\u5904\u7f6e\uff1a' + result.auditResult.message);

    if (result.auditResult.details) lines.push('\u8be6\u7ec6\uff1a' + result.auditResult.details);

    lines.push(''); lines.push('\u2501'.repeat(40));

    return lines.join('\n');

  }



  // ================================================================

  //  历史记录 + 台账

  // ================================================================

  function loadHistory() { var raw = localStorage.getItem('studentWarningHistory'); renderHistory(raw ? JSON.parse(raw) : []); }



  function addToHistory(result) {

    var raw = localStorage.getItem('studentWarningHistory'); var items = raw ? JSON.parse(raw) : [];

    var entry = { studentName: result.studentName, studentId: result.studentId, riskLevel: result.riskAnalysis.level, timestamp: result.timestamp || formatTime(new Date()), result: result };

    if (!items.some(function(i) { return i.studentId === entry.studentId && i.timestamp === entry.timestamp; })) items.unshift(entry);

    if (items.length > 50) items = items.slice(0, 50);

    localStorage.setItem('studentWarningHistory', JSON.stringify(items));

    renderHistory(items);

  }



  function renderHistory(items) {

    historyList.innerHTML = '';

    if (items.length === 0) { var li = document.createElement('li'); li.className = 'history-empty'; li.textContent = '\u6682\u65e0\u8bb0\u5f55'; historyList.appendChild(li); return; }

    items.forEach(function (item) {

      var li = document.createElement('li'); var lc = ''; var lt = '';

      if (item.riskLevel === '\u9ad8') { lt = '\u9ad8\u98ce\u9669'; lc = '#c5221f'; }

      else if (item.riskLevel === '\u4e2d') { lt = '\u4e2d\u98ce\u9669'; lc = '#e37400'; }

      else { lt = '\u4f4e\u98ce\u9669'; lc = '#137333'; }

      li.innerHTML = '<div class="history-item-header"><span class="history-item-name">' + escapeHtml(item.studentName) + ' (' + escapeHtml(item.studentId) + ')</span><span class="history-item-time">' + escapeHtml(item.timestamp) + '</span></div><div class="history-item-level" style="color:' + lc + ';">' + lt + '</div>';

      li.addEventListener('click', function () { currentResult = item.result; selectedStudentId = item.result.studentId; renderSidebar(); selectStudent(item.result.studentId); showResultUI('result'); renderResultCards(item.result); switchTab('detail'); });

      historyList.appendChild(li);

    });

  }



  function handleClearHistory() { if (!confirm('\u786e\u5b9a\u6e05\u7a7a\u6240\u6709\u5386\u53f2\u8bb0\u5f55\uff1f')) return; localStorage.removeItem('studentWarningHistory'); renderHistory([]); showToast('\u5386\u53f2\u5df2\u6e05\u7a7a'); }







  // ================================================================

  //  OCR

  // ================================================================

  function setupOcrEvents() {

    if (ocrImageBtn) { ocrImageBtn.addEventListener('click', function () { if (ocrProcessing) return; ocrFileInput.click(); }); }

    if (ocrFileInput) { ocrFileInput.addEventListener('change', function () { var file = ocrFileInput.files[0]; if (file) processOcrFile(file); ocrFileInput.value = ''; }); }

    document.addEventListener('paste', function (e) { if (ocrProcessing) return; var items = e.clipboardData && e.clipboardData.items; if (!items) return; for (var i = 0; i < items.length; i++) { if (items[i].type.indexOf('image') !== -1) { e.preventDefault(); processOcrFile(items[i].getAsFile()); return; } } });

    if (window.electronAPI && window.electronAPI.onOcrProgress) { window.electronAPI.onOcrProgress(function (data) { if (ocrBarFill) ocrBarFill.style.width = data.progress + '%'; }); }

  }



  function processOcrFile(file) {

    if (!file || ocrProcessing) return; ocrProcessing = true;

    if (ocrPreviewBar) ocrPreviewBar.style.display = ''; if (ocrBarFill) ocrBarFill.style.width = '0%';

    var reader = new FileReader();

    reader.onload = function (e) { var dataUrl = e.target.result; if (ocrPreviewImg) ocrPreviewImg.src = dataUrl; ocrProcessing = false; setTimeout(function () { if (ocrPreviewBar) ocrPreviewBar.style.display = 'none'; }, 2000); };

    reader.readAsDataURL(file);

  }



  function fillOcrResult(text) {

    var gf = document.getElementById('studentGrades'); if (gf && text) gf.value = text;

  }



  function setupDropEvents() {

    document.addEventListener('dragover', function (e) { e.preventDefault(); if (!ocrProcessing && dropOverlay) dropOverlay.style.display = ''; });

    document.addEventListener('dragleave', function (e) { if (e.target === document) { if (dropOverlay) dropOverlay.style.display = 'none'; } });

    document.addEventListener('drop', function (e) { e.preventDefault(); if (dropOverlay) dropOverlay.style.display = 'none'; if (ocrProcessing) return; var files = e.dataTransfer && e.dataTransfer.files; if (files && files.length > 0 && files[0].type.indexOf('image') !== -1) processOcrFile(files[0]); });

  }



  var toastTimer = null;

  function showToast(msg) { var t = document.getElementById('toast'); t.textContent = msg; t.style.display = ''; if (toastTimer) clearTimeout(toastTimer); toastTimer = setTimeout(function () { t.style.display = 'none'; }, 2500); }



  function formatTime(date) { return date.getFullYear() + '-' + pad(date.getMonth()+1) + '-' + pad(date.getDate()) + ' ' + pad(date.getHours()) + ':' + pad(date.getMinutes()); }

  function pad(n) { return n < 10 ? '0' + n : '' + n; }

  function escapeHtml(str) { if (!str) return ''; return str.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }



  // ================================================================

  //  API 层

  // ================================================================

  function callAPI(data) { if (isMock) return callMockAPI(data); return callRealAPI(data).catch(function(err) { console.warn('[API] fallback to mock'); showToast('API\u5931\u8d25\uff0c\u5df2\u5207\u6362\u6a21\u62df\u6570\u636e'); return callMockAPI(data); }); }



  function callMockAPI(data) {
    return new Promise(function (resolve, reject) {
      setTimeout(function () {
        try {
          console.log('[MOCK] Scoring with RiskPluginManager...');
          var scoring = RiskPluginManager.score(data);
          console.log('[MOCK] Score result:', scoring);
          var result = buildMockResult(data, scoring);
          console.log('[MOCK] Build result:', result);
          resolve(result);
        } catch(e) {
          console.error('[MOCK] Error:', e.message);
          reject(e);
        }
      }, 500);
    });
  }



  function analyzeRiskLevel(grades, homework, attendance, lab, codeQuality, labReport) {

    var gs = scoreField(grades, "grades"), hs = scoreField(homework, "homework"), as = scoreField(attendance, "attendance");

    // Parse numeric scores for course analysis

    var courseScores = 0, courseCount = 0;

    var scoreMatches = (grades || '').match(/(\d+)\s*\u5206/g);

    if (scoreMatches) {

      for (var sm = 0; sm < scoreMatches.length; sm++) {

        var sv = parseInt(scoreMatches[sm].match(/\d+/)[0]);

        if (sv >= 0 && sv <= 100) { courseScores += sv; courseCount++; }

      }

    }

    var avgScore = courseCount > 0 ? courseScores / courseCount : 100;

    var courseFactor = courseCount > 0 ? Math.round(avgScore) : 100;

    var hwFactor = hs;

    var attFactor = as;

    // Weight: courses 40%, homework 20%, attendance 20%, lab 10%, code 5%, lab report 5%

    var ls = scoreField(lab || '', 'attendance');

    var cs = scoreField(codeQuality || '', 'homework');

    var lrs = scoreField(labReport || '', 'homework');

    var ts = Math.round(courseFactor * 0.4 + hwFactor * 0.2 + attFactor * 0.2 + ls * 0.1 + cs * 0.05 + lrs * 0.05);

    return { level: ts>=80?'\u4f4e':ts>=40?'\u4e2d':'\u9ad8', score: ts, factors: collectRiskFactors(grades, homework, attendance, lab, codeQuality, labReport) };

  }



  function scoreField(text, type) {

    if (!text) return 100; var s = 100;

    getPositiveKeywords(type).forEach(function(k) { if (text.indexOf(k)!==-1) s = Math.min(100, s+3); });

    getNegativeKeywords(type).forEach(function(n) { if (text.indexOf(n.word)!==-1 && !isNegated(text, n.word)) s -= n.penalty; });

    return Math.max(0, Math.min(100, s));

  }



  function isNegated(text, kw) { return ["\u65e0","\u6ca1\u6709","\u672a","\u4ece\u672a","\u4ece\u4e0d","\u6ca1"].some(function(n){return text.indexOf(n+kw)!==-1}); }



  function getPositiveKeywords(type) { if (type==="grades") return ["\u4f18\u79c0","\u826f\u597d","\u6ee1\u5206","\u524d\u5217","\u8fdb\u6b65"]; if (type==="homework") return ["\u6309\u65f6","\u5168\u90e8\u63d0\u4ea4","\u8ba4\u771f"]; return ["\u5168\u52e4","\u6b63\u5e38"]; }



  function getNegativeKeywords(type) {

    if (type==="grades") return [{word:"\u6302\u79d1",penalty:35},{word:"\u4e0d\u53ca\u683c",penalty:35},{word:"\u91cd\u4fee",penalty:35},{word:"\u4e0b\u6ed1",penalty:28},{word:"\u504f\u79d1",penalty:28},{word:"\u4e0d\u7406\u60f3",penalty:28}];

    if (type==="homework") return [{word:"\u4e0d\u4ea4\u4f5c\u4e1a",penalty:35},{word:"\u672a\u4ea4",penalty:35},{word:"\u8fdf\u4ea4",penalty:28},{word:"\u8d28\u91cf\u5dee",penalty:28}];

    return [{word:"\u65f7\u8bfe",penalty:35},{word:"\u7f3a\u52e4",penalty:30},{word:"\u8fdf\u5230",penalty:28}];

  }



  function collectRiskFactors(grades, homework, attendance, lab, codeQuality, labReport) {

    var factors = [];

    var fields = [

      {text:grades||'',label:"\u6210\u7ee9",kw:getNegativeKeywords("grades")},

      {text:homework||'',label:"\u4f5c\u4e1a",kw:getNegativeKeywords("homework")},

      {text:attendance||'',label:"\u51fa\u52e4",kw:getNegativeKeywords("attendance")},

      {text:lab||'',label:"\u5b9e\u9a8c\u8003\u52e4",kw:getNegativeKeywords("attendance")},

      {text:codeQuality||'',label:"\u4ee3\u7801\u8d28\u91cf",kw:getNegativeKeywords("homework")},

      {text:labReport||'',label:"\u5b9e\u9a8c\u62a5\u544a",kw:getNegativeKeywords("homework")}

    ];

    for (var f = 0; f < fields.length; f++) {

      var txt = fields[f].text;

      if (!txt) continue;

      for (var k = 0; k < fields[f].kw.length; k++) {

        var kw = fields[f].kw[k].word;

        if (txt.indexOf(kw) !== -1 && !isNegated(txt, kw)) {

          factors.push("\u3010" + fields[f].label + "\u3011" + kw);

        }

      }

    }

    return factors;

  }



  function buildMockResult(data, analysis) {

    var rl=analysis.level, rs, rd, rf, ss, sr, srs, as, am, ad;

    if (rl==="\u9ad8") { rs=Math.min(analysis.score,35)+Math.floor(Math.random()*10); rd="\u5b58\u5728\u4e25\u91cd\u5b66\u4e1a\u98ce\u9669\uff0c\u9700\u7acb\u5373\u4ecb\u5165"; rf=analysis.factors.length>0?analysis.factors:["\u5b58\u5728\u4e0d\u53ca\u683c\u79d1\u76ee","\u51fa\u52e4\u7387\u4f4e","\u4f5c\u4e1a\u8d28\u91cf\u5dee"];

      ss="\u542f\u52a8\u7d27\u6025\u5e2e\u6276\u65b9\u6848"; sr=["\u5b89\u6392\u5b66\u4e1a\u5bfc\u5e08","\u8f85\u5bfc\u5458\u8c08\u8bdd","\u5236\u5b9a\u8865\u4e60\u8ba1\u5212","\u5bb6\u6821\u534f\u540c","\u5f00\u653e\u8d44\u6e90\u5e93"];

      srs=[{name:"\u9ad8\u7b49\u6570\u5b66",summary:"\u6781\u9650\u4e0e\u8fde\u7eed\u3001\u5bfc\u6570\u4e0e\u5fae\u5206\u6838\u5fc3\u77e5\u8bc6\u70b9\u8bb2\u89e3",url:"https://kb.example.com/math-basics",type:"course"},{name:"\u5927\u5b66\u82f1\u8bed",summary:"\u56db\u7ea7\u6838\u5fc3\u8bcd\u6c47\u3001\u9605\u8bfb\u7406\u89e3\u6280\u5de7\u8bad\u7ec3",url:"https://kb.example.com/english-4",type:"course"},{name:"C\u8bed\u8a00\u7a0b\u5e8f\u8bbe\u8ba1",summary:"\u6307\u9488\u3001\u7ed3\u6784\u4f53\u3001\u6587\u4ef6\u64cd\u4f5c\u4e13\u9879\u7ec3\u4e60",url:"https://kb.example.com/c-lang",type:"exercise"}];

      as="fail"; am="\u6838\u67e5\u4e0d\u5408\u683c,\u89e6\u53d1\u4e8c\u6b21\u9884\u8b66"; ad="\u5217\u5165\u91cd\u70b9\u5173\u6ce8\u540d\u5355"; }

    else if (rl==="\u4f4e") { rs=Math.max(analysis.score,80)+Math.floor(Math.random()*10); rd="\u5b66\u4e1a\u8868\u73b0\u826f\u597d\uff0c\u65e0\u660e\u663e\u98ce\u9669"; rf=[];

      ss="\u7ef4\u6301\u5f53\u524d\u72b6\u6001"; sr=["\u5b9a\u671f\u590d\u76d8","\u63d0\u4f9b\u8fdb\u9636\u8d44\u6e90","\u53c2\u4e0e\u5b66\u79d1\u7ade\u8d5b"];

      srs=[{name:"\u5b66\u79d1\u7ade\u8d5b\u8f85\u5bfc",summary:"ACM/\u6570\u5b66\u5efa\u6a21\u5907\u8d5b\u8d44\u6599",url:"https://kb.example.com/competition",type:"course"},{name:"\u5b66\u672f\u524d\u6cbf\u8bb2\u5ea7",summary:"\u4eba\u5de5\u667a\u80fd\u3001\u5927\u6570\u636e\u65b9\u5411\u524d\u6cbf\u8bb2\u5ea7",url:"https://kb.example.com/lectures",type:"video"}];

      as="pass"; am="\u6838\u67e5\u901a\u8fc7,\u8fdb\u5165\u5f52\u6863\u56de\u8bbf"; ad="\u5217\u5165\u5b9a\u671f\u56de\u8bbf\u540d\u5355"; }

    else { rs=Math.max(analysis.score,40)+Math.floor(Math.random()*10); rd="\u5b58\u5728\u4e00\u5b9a\u5b66\u4e1a\u98ce\u9669"; rf=analysis.factors.length>0?analysis.factors:["\u4e2a\u522b\u79d1\u76ee\u504f\u4f4e","\u51fa\u52e4\u5076\u6709\u6ce2\u52a8"];

      ss="\u91c7\u53d6\u9884\u9632\u6027\u5e72\u9884"; sr=["\u5b66\u79d1\u8001\u5e08\u5173\u6ce8","\u6bcf\u6708\u56de\u8bbf","\u63d0\u4f9b\u7b54\u7591\u8d44\u6e90","\u53c2\u52a0\u7ecf\u9a8c\u5206\u4eab"];

      srs=[{name:"\u5b66\u4e60\u7b56\u7565\u6307\u5bfc",summary:"\u9ad8\u6548\u7b14\u8bb0\u6cd5\u3001\u65f6\u95f4\u7ba1\u7406\u4e0e\u590d\u4e60\u89c4\u5212",url:"https://kb.example.com/study-skills",type:"guide"},{name:"\u5b66\u79d1\u7b54\u7591\u7cfb\u7edf",summary:"\u5728\u7ebf\u9884\u7ea6\u5b66\u79d1\u8001\u5e08\u4e00\u5bf9\u4e00\u7b54\u7591",url:"https://kb.example.com/qa-system",type:"tool"},{name:"\u4f18\u79c0\u5b66\u957f\u7ecf\u9a8c\u5206\u4eab",summary:"\u9ad8\u5206\u5b66\u957f\u5b66\u4e60\u65b9\u6cd5\u4e0e\u8003\u8bd5\u6280\u5de7",url:"https://kb.example.com/peer-sharing",type:"video"}];

      as="fail"; am="\u6838\u67e5\u4e0d\u5408\u683c,\u89e6\u53d1\u4e8c\u6b21\u9884\u8b66"; ad="\u5217\u5165\u8ddf\u8e2a\u89c2\u5bdf\u540d\u5355"; }

    var scoringResult = RiskPluginManager.score({name:data.name,studentId:data.studentId,grades:data.grades||'',homework:data.homework||'',attendance:data.attendance||'',lab:data.lab||'',codeQuality:data.codeQuality||'',labReport:data.labReport||''});

    return { studentName:data.name, studentId:data.studentId, timestamp:formatTime(new Date()), _scoringResult: scoringResult, riskAnalysis:{level:rl,score:rs,details:rd,factors:rf}, supportPlan:{summary:ss,recommendations:sr,resources:srs}, auditResult:{status:as,message:am,details:ad} };

  }







  // ================================================================

  //  Real API

  // ================================================================

  var cachedToken = null, tokenExpiresAt = 0;

  function callRealAPI(data) {
    var token = CONFIG.real.apiKey || '';
    return callChatAPI(token, data).then(function(response) { return parseRealResponse(response, data); });
  }

  function getToken() {

    var now = Math.floor(Date.now()/1000);

    if (cachedToken && now < tokenExpiresAt - 300) return Promise.resolve(cachedToken);

    return fetch(CONFIG.real.tokenUrl, {method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({appKey:CONFIG.real.appKey,appSecret:CONFIG.real.appSecret})}).then(function(r){return r.json();}).then(function(d){if(d.accessToken){cachedToken=d.accessToken;tokenExpiresAt=now+(d.expiresIn||7200);return cachedToken;}throw new Error('Token\u5f02\u5e38');});

  }

  function callChatAPI(token, studentData) {
    console.log('[API] Calling DeepSeek with key: ' + token.substring(0,8) + '...');
    var body = JSON.stringify({model: 'qwen-vl-plus', messages: [{role: 'user', content: buildRealInput(studentData)}], temperature: 0.3, max_tokens: 2048});
    console.log('[API] Request body:', body.substring(0,200));
    return fetch(CONFIG.real.chatUrl, {
      method: 'POST',
      headers: {'Content-Type': 'application/json', 'Authorization': 'Bearer ' + token},
      body: body
    }).then(function(r) {
      console.log('[API] Response status:', r.status);
      return r.json();
    }).then(function(data) {
      console.log('[API] Response data:', JSON.stringify(data).substring(0,500));
      return data;
    }).catch(function(err) {
      console.error('[API] Fetch error:', err.message || err);
      throw err;
    });

    return fetch(CONFIG.real.chatUrl, {method:'POST',headers:{'Content-Type':'application/json','Authorization':'Bearer '+token},body:JSON.stringify({messages:[{role:'user',content:buildRealInput(studentData)}]})}).then(function(r){return r.json();}).then(function(r){console.log("===== Kingdee Response =====", JSON.stringify(r)); return r;});

  }

  function buildRealInput(data) { return ['\u59d3\u540d:'+data.name,'\u5b66\u53f7:'+data.studentId,'\u6210\u7ee9:'+(data.grades||'\u672a\u586b'),'\u4f5c\u4e1a:'+(data.homework||'\u672a\u586b'),'\u51fa\u52e4:'+(data.attendance||'\u672a\u586b')].join('\n'); }

  function extractContent(obj) { if(!obj)return"";if(typeof obj==="string")return obj;try{var c=obj.data&&obj.data.choices&&obj.data.choices[0];if(c&&c.message&&typeof c.message.content==="string")return c.message.content;c=obj.choices&&obj.choices[0];if(c&&c.message&&typeof c.message.content==="string")return c.message.content}catch(e){}try{return JSON.stringify(obj)}catch(e2){return String(obj)}; }

  function splitSections(text) { if(!text)return{warning:"",support:"",conclusion:""};var r={warning:"",support:"",conclusion:""};var ps=[{key:"warning",tags:["\u9884\u8b66\u5206\u6790","\u3010\u9884\u8b66\u5206\u6790\u3011"]},{key:"support",tags:["\u5e2e\u6276\u65b9\u6848","\u3010\u5e2e\u6276\u65b9\u6848\u3011"]},{key:"conclusion",tags:["\u6838\u67e5\u7ed3\u8bba","\u3010\u6838\u67e5\u7ed3\u8bba\u3011"]}];var pos=[];for(var p=0;p<ps.length;p++){for(var t=0;t<ps[p].tags.length;t++){var idx=text.indexOf(ps[p].tags[t]);if(idx!==-1){pos.push({key:ps[p].key,start:idx,tag:ps[p].tags[t]});break;}}}pos.sort(function(a,b){return a.start-b.start});for(var i2=0;i2<pos.length;i2++){var se=pos[i2].start+pos[i2].tag.length;var ee=(i2+1<pos.length)?pos[i2+1].start:text.length;r[pos[i2].key]=text.substring(se,ee).trim();}if(pos.length===0)r.warning=text;return r; }

  function extractRiskLevel(text) { if(text.indexOf("\u9ad8\u98ce\u9669")!==-1)return"\u9ad8";if(text.indexOf("\u4e2d\u98ce\u9669")!==-1||text.indexOf("\u4e2d\u7b49\u98ce\u9669")!==-1)return"\u4e2d";if(text.indexOf("\u4f4e\u98ce\u9669")!==-1)return"\u4f4e";return"\u4e2d"; }

  function extractRiskScore(text) { var m=text.match(/(\d+)/);return m?parseInt(m[1],10):50; }

  function extractFactors(text) { var f=[];var lines=text.split(/\n/);for(var i=0;i<lines.length;i++){var m=lines[i].match(/^\d+[.)]\s*(.+)/);if(m&&m[1]&&m[1].length>3)f.push(m[1]);}return f; }

  function extractSummary(text) { if(!text)return"";var p=text.split(/\n/);for(var i=0;i<p.length;i++){if(p[i].trim()&&p[i].indexOf("\u63aa\u65bd")===-1&&p[i].indexOf("\u8d44\u6e90")===-1&&!p[i].match(/^\d+[.)]/)&&p[i].trim().length>10)return p[i].trim();}return text.substring(0,100); }

  function extractListItems(text, marker) { var items=[];if(!text)return items;var idx=text.indexOf(marker);if(idx===-1)return items;var lines=text.substring(idx).split(/\n/);for(var i=0;i<lines.length;i++){var m=lines[i].match(/^\d+[.)]\s*(.+)/);if(m&&m[1]&&m[1].length>3)items.push(m[1]);else if(lines[i].trim()&&lines[i].indexOf("-")===0&&lines[i].length>5)items.push(lines[i].substring(1).trim());}return items; }

  function parseRealResponse(response, inputData) {
    // Wrap response in Kingdee format for compatibility
    if (response && response.choices && !response.data) {
      response = { data: response };
    }


    var content=extractContent(response), sections=splitSections(content), auditText=sections.conclusion||"", passed=auditText.indexOf("\u5408\u683c")!==-1&&auditText.indexOf("\u4e0d\u5408\u683c")===-1;

    var kbResources=[]; try{var raw=null;if(response&&response.data&&response.data.knowledgeResources)raw=response.data.knowledgeResources;else if(response&&response.knowledgeResources)raw=response.knowledgeResources;if(raw&&Array.isArray(raw)){for(var kr=0;kr<raw.length;kr++){var rr=raw[kr];if(typeof rr==='string')kbResources.push(rr);else if(rr&&rr.name)kbResources.push({name:rr.name||'',summary:rr.summary||rr.description||'',url:rr.url||rr.link||'',type:rr.type||'document'});}} }catch(e){}

    var textResources=extractListItems(sections.support||"","\u8d44\u6e90"); if(kbResources.length===0&&textResources.length>0)kbResources=textResources;

    return {studentName:inputData.name,studentId:inputData.studentId,timestamp:formatTime(new Date()),riskAnalysis:{level:extractRiskLevel(sections.warning||""),score:extractRiskScore(sections.warning||""),details:sections.warning||content.substring(0,200),factors:extractFactors(sections.warning||"")},supportPlan:{summary:extractSummary(sections.support||""),recommendations:extractListItems(sections.support||"","\u63aa\u65bd"),resources:kbResources},auditResult:{status:passed?"pass":"fail",message:passed?"\u6838\u67e5\u901a\u8fc7,\u8fdb\u5165\u5f52\u6863\u56de\u8bbf":"\u6838\u67e5\u4e0d\u5408\u683c,\u89e6\u53d1\u4e8c\u6b21\u9884\u8b66",details:auditText}};

  }



  // ================================================================

  //  状态机 + 操作日志

  // ================================================================

  function changeStudentStatus(studentId, newStatus) { var old='pending';for(var i=0;i<mockStudents.length;i++){if(mockStudents[i].id===studentId){old=mockStudents[i].status||'pending';mockStudents[i].status=newStatus;if(newStatus==='resolved')mockStudents[i]._riskLevel='\u4f4e';break;}} addOperationLog(studentId,'status_change','\u72b6\u6001\u4ece"'+STATUS_LABELS[old]+'"\u53d8\u66f4\u4e3a"'+STATUS_LABELS[newStatus]+'"',old,newStatus);if(selectedStudentId===studentId){updateStatusDisplay(newStatus);if(newStatus==='resolved'){showResultUI('empty');currentResult=null;}} renderSidebar(sidebarSearch?sidebarSearch.value:'');showToast('\u72b6\u6001\u5df2\u66f4\u65b0\uff1a'+STATUS_LABELS[newStatus]); }

  function handleCardAction(action) { var sid=selectedStudentId;if(!sid)return;switch(action){case'assign-mentor':if(!currentResult){showToast('\u8bf7\u5148\u63d0\u4ea4\u5206\u6790');return;}changeStudentStatus(sid,'supporting');addOperationLog(sid,'mentor_assigned','\u5df2\u5206\u914d\u5b66\u4e1a\u5bfc\u5e08',null,null);showToast('\u5bfc\u5e08\u5df2\u5206\u914d');break;case'start-support':if(!currentResult){showToast('\u8bf7\u5148\u63d0\u4ea4\u5206\u6790');return;}changeStudentStatus(sid,'supporting');addOperationLog(sid,'support_started','\u5e2e\u6276\u65b9\u6848\u5df2\u542f\u52a8','pending','supporting');showToast('\u5e2e\u6276\u5df2\u542f\u52a8');break;case'record-progress':var pg=prompt('\u8bf7\u8f93\u5165\u5e2e\u6276\u8fdb\u5c55\u5907\u6ce8\uff1a');if(pg)addOperationLog(sid,'progress_recorded',pg,null,null);break;case'upload-audit':var aud=prompt('\u8bf7\u8f93\u5165\u6838\u67e5\u8bb0\u5f55\uff1a');if(aud)addOperationLog(sid,'audit_uploaded',aud,null,null);break;case'mark-pass':changeStudentStatus(sid,'resolved');addOperationLog(sid,'audit_pass','\u6838\u67e5\u901a\u8fc7\uff0c\u9884\u8b66\u89e3\u9664','reviewing','resolved');break;case'mark-fail':addOperationLog(sid,'audit_fail','\u6838\u67e5\u672a\u901a\u8fc7\uff0c\u9700\u7ee7\u7eed\u5e2e\u6276',null,null);changeStudentStatus(sid,'supporting');break;case'trigger-warning':addOperationLog(sid,'warning_triggered','\u89e6\u53d1\u4e8c\u6b21\u9884\u8b66\uff0c\u5347\u7ea7\u5173\u6ce8\u7ea7\u522b',null,null);showToast('\u4e8c\u6b21\u9884\u8b66\u5df2\u89e6\u53d1');break;} }

  function addOperationLog(studentId, action, note, oldStatus, newStatus) { var entry={studentId:studentId,action:action,operator:'\u7cfb\u7edf',time:formatTime(new Date()),note:note};for(var i=0;i<mockStudents.length;i++){if(mockStudents[i].id===studentId){if(!mockStudents[i].operationLog)mockStudents[i].operationLog=[];mockStudents[i].operationLog.unshift(entry);break;}} if(selectedStudentId===studentId)renderOperationLog(studentId); }

  function renderOperationLog(studentId) { if(!operationLogList)return;var student=null;for(var i=0;i<mockStudents.length;i++){if(mockStudents[i].id===studentId){student=mockStudents[i];break;}} if(!student||!student.operationLog||student.operationLog.length===0){operationLogList.innerHTML='<div class="history-empty">\u6682\u65e0\u64cd\u4f5c\u8bb0\u5f55</div>';return;}var html='';for(var j=0;j<student.operationLog.length;j++){var e=student.operationLog[j];var dc='operation-log-dot';if(e.action==='status_change')dc+=' op-dot-'+(e.newStatus||'pending');else dc+=' op-dot-action';html+='<div class="operation-log-entry"><span class="'+dc+'"></span><div class="operation-log-body"><div class="operation-log-note">'+escapeHtml(e.note)+'</div><div class="operation-log-meta">'+escapeHtml(e.operator)+' '+'\u00b7'+' '+escapeHtml(e.time)+'</div></div></div>';} operationLogList.innerHTML=html; }



  // ================================================================


  // ===== 帮扶方案 =====
  var tabPlan = document.getElementById('tabPlan');
  var planHeader = document.getElementById('planHeader');
  var planContent = document.getElementById('planContent');
  var planHistory = document.getElementById('planHistory');
  var planStatus = document.getElementById('planStatus');
  var planCreatedAt = document.getElementById('planCreatedAt');
  var planActions = document.getElementById('planActions');
  var btnApprovePlan = document.getElementById('btnApprovePlan');
  var btnRejectPlan = document.getElementById('btnRejectPlan');
  var btnEditPlan = document.getElementById('btnEditPlan');

  function renderSupportPlan() {
    if (!tabPlan) return;
    var student = null;
    for (var i = 0; i < mockStudents.length; i++) {
      if (mockStudents[i].id === selectedStudentId) { student = mockStudents[i]; break; }
    }
    // Auto-generate plan if missing
    if (student && (!student.supportPlan || !student.supportPlan.weeks)) {
      var factors = student._riskLevel ? ['风险等级：' + (student._riskLevel === '高' ? '高风险' : student._riskLevel === '中' ? '中风险' : '低风险')] : [];
      // Add grade-based factors
      var grades = student.grades || '';
      var courses = ['高数','英语','编程','计算机基础'];
      courses.forEach(function(c) {
        var m = grades.match(new RegExp(c + '[^0-9]*(\\d+)'));
        if (m) { var s = parseInt(m[1]); if (s < 60) factors.push('【' + c + '】不及格(' + s + '分)'); }
      });
      var matchedKb = typeof matchKnowledge !== 'undefined' ? matchKnowledge(factors) : [];
    // Fallback: always include at least 5 knowledge items
    if (matchedKb.length < 3 && typeof knowledgeBase !== 'undefined') {
      for (var fbi = 0; fbi < Math.min(5, knowledgeBase.length); fbi++) {
        var alreadyIn = false;
        for (var mbi = 0; mbi < matchedKb.length; mbi++) {
          if (matchedKb[mbi].id === knowledgeBase[fbi].id) { alreadyIn = true; break; }
        }
        if (!alreadyIn) matchedKb.push(knowledgeBase[fbi]);
      }
    }
      if (matchedKb.length === 0) {
        // Fallback: match a few default topics
        for (var ki = 0; ki < Math.min(3, knowledgeBase.length); ki++) {
          if (matchedKb.length < 3) matchedKb.push(knowledgeBase[ki]);
        }
      }
      if (typeof generateLearningPath !== 'undefined') {
        var lp = generateLearningPath(matchedKb);
        for (var wi = 0; wi < lp.length; wi++) {
          for (var di = 0; di < lp[wi].items.length; di++) {
            lp[wi].items[di].duration = '2h';
            lp[wi].items[di].knowledgeId = lp[wi].items[di].item ? lp[wi].items[di].item.id : '';
          }
        }
        student.supportPlan = { status: 'draft', createdAt: formatTime(new Date()), weeks: lp, history: [{action:'自动生成',time:formatTime(new Date()),operator:'系统'}] };
      }
    }
    if (!student || !student.supportPlan || !student.supportPlan.weeks) {
      // Always generate a fallback plan
      var fbItems = [];
      for (var fi = 0; fi < Math.min(5, knowledgeBase.length); fi++) {
        var kbi = knowledgeBase[fi];
        fbItems.push({ day: fi+1, task: '学习《' + kbi.title + '》', resource: (kbi.resources||['讲义'])[0], duration: '2h', knowledgeId: kbi.id, item: kbi });
      }
      student.supportPlan = { status: 'draft', createdAt: formatTime(new Date()), weeks: [
        { week: 1, title: '第 1 周', items: fbItems.slice(0,3) },
        { week: 2, title: '第 2 周', items: fbItems.slice(3,5) }
      ], history: [{action:'自动生成',time:formatTime(new Date()),operator:'系统'}] };
      // Fall through to render below
      // Plan now available, continue rendering
    }
    var pl = student.supportPlan;
    if (planActions) planActions.style.display = pl.status === 'approved' ? 'none' : '';
    if (planHeader) planHeader.style.display = '';
    var stLabel = pl.status === 'approved' ? '已通过' : pl.status === 'rejected' ? '已驳回' : '草稿';
    var stCls = pl.status === 'approved' ? 'status-resolved' : pl.status === 'rejected' ? 'status-pending' : 'status-supporting';
    if (planStatus) { planStatus.textContent = stLabel; planStatus.className = 'status-badge ' + stCls; }
    if (planCreatedAt) planCreatedAt.textContent = '创建于 ' + (pl.createdAt || '');
    var html = '';
    for (var w = 0; w < pl.weeks.length; w++) {
      var week = pl.weeks[w];
      html += '<div class="learning-path-week"><div class="learning-path-week-header">' + week.title + '</div>';
      for (var d = 0; d < week.items.length; d++) {
        var item = week.items[d];
        html += '<div class="learning-path-item" data-week="' + w + '" data-day="' + d + '"><span class="learning-path-day">Day ' + item.day + '</span><span class="plan-task-text">' + escapeHtml(item.task) + '</span><span style="font-size:10px;color:var(--color-text-muted);">' + escapeHtml(item.resource) + '</span><span style="font-size:10px;color:var(--color-text-muted);">' + (item.duration || '2h') + '</span></div>';
      }
      html += '</div>';
    }
    planContent.innerHTML = html;
    var histHtml = '';
    if (pl.history && pl.history.length > 0) {
      for (var h = 0; h < pl.history.length; h++) {
        var entry = pl.history[h];
        histHtml += '<div class="operation-log-entry"><span class="operation-log-dot op-dot-action"></span><div class="operation-log-body"><div class="operation-log-note">' + escapeHtml(entry.action) + '</div><div class="operation-log-meta">' + escapeHtml(entry.operator) + ' ' + '\u00b7' + ' ' + escapeHtml(entry.time) + '</div></div></div>';
      }
    } else { histHtml = '<div class="history-empty">暂无修改记录</div>'; }
    if (planHistory) planHistory.innerHTML = histHtml;
  }

  function approvePlan() {
    var student = null;
    for (var i = 0; i < mockStudents.length; i++) { if (mockStudents[i].id === selectedStudentId) { student = mockStudents[i]; break; } }
    if (!student || !student.supportPlan) return;
    student.supportPlan.status = 'approved';
    student.supportPlan.history.unshift({action:'通过',time:formatTime(new Date()),operator:'教师'});
    if (typeof changeStudentStatus !== 'undefined') changeStudentStatus(selectedStudentId, 'supporting');
    if (typeof addOperationLog !== 'undefined') addOperationLog(selectedStudentId, 'plan_approved', '帮扶方案已通过');
    renderSupportPlan();
    showToast('方案已通过并下发');
  }

  function rejectPlan() {
    var reason = prompt('请输入驳回原因：');
    if (!reason) return;
    var student = null;
    for (var i = 0; i < mockStudents.length; i++) { if (mockStudents[i].id === selectedStudentId) { student = mockStudents[i]; break; } }
    if (!student || !student.supportPlan) return;
    student.supportPlan.status = 'rejected';
    student.supportPlan.history.unshift({action:'驳回: '+reason,time:formatTime(new Date()),operator:'教师'});
    if (typeof addOperationLog !== 'undefined') addOperationLog(selectedStudentId, 'plan_rejected', '帮扶方案已驳回: ' + reason);
    renderSupportPlan();
    showToast('方案已驳回');
  }

  function editPlan() {
    var student = null;
    for (var i = 0; i < mockStudents.length; i++) { if (mockStudents[i].id === selectedStudentId) { student = mockStudents[i]; break; } }
    if (!student || !student.supportPlan) return;
    var isEditing = planContent.getAttribute('data-editing') === 'true';
    if (isEditing) {
      planContent.setAttribute('data-editing', 'false');
      btnEditPlan.textContent = '编辑';
      planContent.querySelectorAll('.plan-task-text').forEach(function(el) { el.contentEditable = 'false'; el.style.outline = ''; });
      var items = planContent.querySelectorAll('.learning-path-item');
      items.forEach(function(item) {
        var w = parseInt(item.getAttribute('data-week')); var d = parseInt(item.getAttribute('data-day'));
        var text = item.querySelector('.plan-task-text');
        if (text && student.supportPlan.weeks[w] && student.supportPlan.weeks[w].items[d]) {
          student.supportPlan.weeks[w].items[d].task = text.textContent.trim();
        }
      });
      student.supportPlan.history.unshift({action:'手动编辑',time:formatTime(new Date()),operator:'教师'});
      if (typeof addOperationLog !== 'undefined') addOperationLog(selectedStudentId, 'plan_edited', '帮扶方案已手动编辑');
      renderSupportPlan();
      showToast('方案已保存');
    } else {
      planContent.setAttribute('data-editing', 'true');
      btnEditPlan.textContent = '保存';
      planContent.querySelectorAll('.plan-task-text').forEach(function(el) { el.contentEditable = 'true'; el.style.outline = '1px dashed var(--color-primary)'; el.style.padding = '2px 4px'; });
      showToast('编辑模式：修改任务后点击保存');
    }
  }

  // ===== 打卡管理 =====
  var tabCheckin = document.getElementById('tabCheckin');
  var ckTableBody = document.getElementById('ckTableBody');
  var ckDateFilter = document.getElementById('ckDateFilter');
  var ckStatusFilter = document.getElementById('ckStatusFilter');
  var ckVerifyFilter = document.getElementById('ckVerifyFilter');
  var ckSearch = document.getElementById('ckSearch');
  var ckSelectAll = document.getElementById('ckSelectAll');
  var btnBatchApprove = document.getElementById('btnBatchApprove');
  var btnBatchReject = document.getElementById('btnBatchReject');
  var ckDetailModal = document.getElementById('ckDetailModal');
  var ckDetailBody = document.getElementById('ckDetailBody');
  var ckDetailClose = document.getElementById('ckDetailClose');

  var checkinData = [
    { id:'CK-001', studentId:'2024100101', studentName:'张三', date:'2026-07-15', type:'text', content:'已完成高数第一章习题10道，通过函数极限定义掌握了\u03b5-\u03b4语言', status:'completed', verified:'approved', overdue:false },
    { id:'CK-002', studentId:'2024100102', studentName:'李四', date:'2026-07-15', type:'image', content:'\\image\\高数作业拍照\\/image\\', status:'completed', verified:'pending', overdue:false },
    { id:'CK-003', studentId:'2024100103', studentName:'王五', date:'2026-07-15', type:'text', content:'C语言上机实验完成，调试通过3个排序算法程序', status:'completed', verified:'approved', overdue:false },
    { id:'CK-004', studentId:'2024100201', studentName:'赵六', date:'2026-07-15', type:'text', content:'', status:'pending', verified:'pending', overdue:true },
    { id:'CK-005', studentId:'2024100202', studentName:'孙七', date:'2026-07-16', type:'document', content:'电子版实验报告已上传至云盘链接', status:'completed', verified:'pending', overdue:false },
    { id:'CK-006', studentId:'2024100101', studentName:'张三', date:'2026-07-16', type:'text', content:'背诵英语四级核心词汇50个，完成阅读理解1篇', status:'completed', verified:'approved', overdue:false },
    { id:'CK-007', studentId:'2024100201', studentName:'赵六', date:'2026-07-16', type:'text', content:'', status:'pending', verified:'pending', overdue:true },
    { id:'CK-008', studentId:'2024100301', studentName:'周八', date:'2026-07-16', type:'image', content:'\\image\\编程作业截图\\/image\\', status:'completed', verified:'rejected', overdue:false }
  ];

  function renderCheckinTable() {
    if (!ckTableBody) return;
    var dFilter = ckDateFilter ? ckDateFilter.value : '';
    var sFilter = ckStatusFilter ? ckStatusFilter.value : '';
    var vFilter = ckVerifyFilter ? ckVerifyFilter.value : '';
    var search = (ckSearch ? ckSearch.value : '').toLowerCase();
    var filtered = checkinData.filter(function(c) {
      if (dFilter && c.date !== dFilter) return false;
      if (sFilter && c.status !== sFilter) return false;
      if (vFilter && c.verified !== vFilter) return false;
      if (search && c.studentName.toLowerCase().indexOf(search) === -1) return false;
      return true;
    });
    // Update date filter options
    if (ckDateFilter) {
      var dates = []; checkinData.forEach(function(c) { if (dates.indexOf(c.date) === -1) dates.push(c.date); });
      dates.sort();
      ckDateFilter.innerHTML = '<option value="">全部日期</option>' + dates.map(function(d) { return '<option value="' + d + '">' + d + '</option>'; }).join('');
      ckDateFilter.value = dFilter;
    }
    if (!filtered.length) { ckTableBody.innerHTML = '<tr><td colspan="7" class="ledger-empty">暂无打卡记录</td></tr>'; return; }
    var typeLabels = { text:'文字', image:'图片', document:'文档' };
    var html = '';
    filtered.forEach(function(c) {
      var overdueTag = c.overdue ? ' <span class="risk-badge risk-high" style="font-size:10px;">逾期</span>' : '';
      html += '<tr data-ckid="' + c.id + '">' +
        '<td><input type="checkbox" class="ck-checkbox" data-ckid="' + c.id + '"></td>' +
        '<td>' + c.studentName + overdueTag + '</td><td>' + c.date + '</td><td>' + (typeLabels[c.type] || c.type) + '</td>' +
        '<td><span class="status-badge ' + (c.status === 'completed' ? 'status-resolved' : 'status-pending') + '">' + (c.status === 'completed' ? '已完成' : '未打卡') + '</span></td>' +
        '<td><span class="status-badge ' + (c.verified === 'approved' ? 'status-resolved' : c.verified === 'rejected' ? 'status-pending' : 'status-supporting') + '">' + (c.verified === 'approved' ? '已通过' : c.verified === 'rejected' ? '已驳回' : '待核验') + '</span></td>' +
        '<td><button class="ledger-btn" data-action="ck-detail" data-ckid="' + c.id + '">查看</button></td></tr>';
    });
    ckTableBody.innerHTML = html;
    // Bind click to view detail
    ckTableBody.querySelectorAll('.ledger-btn').forEach(function(b) {
      b.addEventListener('click', function(e) { e.stopPropagation(); showCheckinDetail(this.getAttribute('data-ckid')); });
    });
    ckTableBody.querySelectorAll('tr[data-ckid]').forEach(function(tr) {
      tr.addEventListener('click', function(e) { if (!e.target.closest('input')) showCheckinDetail(this.getAttribute('data-ckid')); });
    });
    // Select all
    if (ckSelectAll) ckSelectAll.checked = false;
  }

  function showCheckinDetail(ckid) {
    var c = null;
    for (var i = 0; i < checkinData.length; i++) { if (checkinData[i].id === ckid) { c = checkinData[i]; break; } }
    if (!c || !ckDetailModal || !ckDetailBody) return;
    var typeLabel = { text:'文字打卡', image:'图片打卡', document:'文档打卡' };
    var contentHtml = c.content;
    if (c.type === 'image') contentHtml = contentHtml.replace('\\image\\', '<div style="background:#f0f0f0;height:120px;display:flex;align-items:center;justify-content:center;border-radius:4px;margin:8px 0;">[图片预览模拟：' + c.studentName + '的打卡截图]</div>').replace('\\/image\\', '');
    ckDetailBody.innerHTML = '<p><strong>学生：</strong>' + c.studentName + '</p><p><strong>日期：</strong>' + c.date + '</p><p><strong>类型：</strong>' + (typeLabel[c.type] || c.type) + '</p><p><strong>内容：</strong></p><div style="background:#f8f9fb;padding:10px;border-radius:4px;margin:8px 0;">' + contentHtml + '</div><p><strong>核验状态：</strong>' + (c.verified === 'approved' ? '已通过' : c.verified === 'rejected' ? '已驳回' : '待核验') + '</p>';
    ckDetailModal.style.display = '';
  }

  function batchVerify(action) {
    var checked = ckTableBody.querySelectorAll('.ck-checkbox:checked');
    if (!checked.length) { showToast('请先选择打卡记录'); return; }
    var comment = action === 'reject' ? (prompt('请输入驳回评语：') || '未填写评语') : '';
    checked.forEach(function(cb) {
      var ckid = cb.getAttribute('data-ckid');
      for (var i = 0; i < checkinData.length; i++) {
        if (checkinData[i].id === ckid) { checkinData[i].verified = action; break; }
      }
    });
    showToast((action === 'approve' ? '已通过' : '已驳回') + ' ' + checked.length + ' 条记录');
    renderCheckinTable();
  }


  // ===== 导出功能 =====
  var exportDropdownWrap = document.getElementById('exportDropdownWrap');
  var exportDropdownMenu = document.getElementById('exportDropdownMenu');

  function toggleExportMenu() {
    if (!exportDropdownMenu) return;
    exportDropdownMenu.style.display = exportDropdownMenu.style.display === 'none' ? '' : 'none';
  }

  function exportStudentsXLSX() {
    var data = [['姓名','学号','班级','高数','英语','编程','计算机基础','风险等级','工单状态']];
    mockStudents.forEach(function(s) {
      var g = s.grades || '';
      var scores = {};
      ['高数','英语','编程','计算机基础'].forEach(function(c) {
        var m = g.match(new RegExp(c + '[^0-9]*(\d+)')); scores[c] = m ? m[1] : '-';
      });
      var riskLabel = s._riskLevel === '高' ? '高风险' : s._riskLevel === '中' ? '中风险' : '低风险';
      var stLabel = s.status === 'pending' ? '待干预' : (s.status === 'supporting' || s.status === 'reviewing') ? '处理中' : '已办结';
      data.push([s.name, s.id, s.className, scores['高数'], scores['英语'], scores['编程'], scores['计算机基础'], riskLabel, stLabel]);
    });
    downloadXLSX(data, '班级学生信息');
  }

  function exportTicketsXLSX() {
    var data = [['工单编号','学生姓名','学号','班级','风险等级','触发原因','触发时间','工单状态']];
    mockStudents.forEach(function(s) {
      if (!s.ticketId) return;
      var riskLabel = s._riskLevel === '高' ? '高风险' : s._riskLevel === '中' ? '中风险' : '低风险';
      var stLabel = s.status === 'pending' ? '待干预' : (s.status === 'supporting' || s.status === 'reviewing') ? '处理中' : '已办结';
      data.push([s.ticketId, s.name, s.id, s.className, riskLabel, s.ticketReason||'', s.ticketTime||'', stLabel]);
    });
    downloadXLSX(data, '预警工单报表');
  }

  function exportCheckinXLSX() {
    var data = [['日期','总打卡人数','已完成','完成率']];
    var dateStats = {};
    checkinData.forEach(function(c) {
      if (!dateStats[c.date]) dateStats[c.date] = { total: 0, completed: 0 };
      dateStats[c.date].total++;
      if (c.status === 'completed') dateStats[c.date].completed++;
    });
    for (var d in dateStats) {
      if (dateStats.hasOwnProperty(d)) {
        var s = dateStats[d];
        data.push([d, s.total, s.completed, Math.round(s.completed / s.total * 100) + '%']);
      }
    }
    downloadXLSX(data, '打卡完成率报表');
  }

  function downloadXLSX(data, filename) {
    var ws = XLSX.utils.aoa_to_sheet(data);
    var wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, 'Sheet1');
    XLSX.writeFile(wb, filename + '_' + formatTime(new Date()).replace(/[:\s]/g, '_') + '.xlsx');
  }


  // ===== 知识库管理 =====
  var tabKbAdmin = document.getElementById('tabKbAdmin');
  var kbAdminBody = document.getElementById('kbAdminBody');
  var kbAdminSearch = document.getElementById('kbAdminSearch');
  var kbTestQuery = document.getElementById('kbTestQuery');
  var kbTestResults = document.getElementById('kbTestResults');
  var kbEditModal = document.getElementById('kbEditModal');
  var kbUploadBar = document.getElementById('kbUploadBar');
  var editingKbId = null;

  function renderKbAdmin() {
    if (!kbAdminBody) return;
    var q = (kbAdminSearch ? kbAdminSearch.value : '').toLowerCase();
    var items = knowledgeBase.filter(function(k) {
      return !q || k.title.toLowerCase().indexOf(q) !== -1 || k.course.toLowerCase().indexOf(q) !== -1;
    });
    var html = '';
    items.forEach(function(k) {
      var chunkStatus = k.chunkStatus || '已分块';
      var indexStatus = k.indexStatus || '已索引';
      var perm = k.visible || 'all';
      html += '<tr><td>' + escapeHtml(k.title) + '</td><td>' + escapeHtml(k.course) + '</td><td><span class="knowledge-difficulty diff-' + k.difficulty + '">' + k.difficulty + '</span></td><td style="color:#0d904f;">' + chunkStatus + '</td><td style="color:#1a73e8;">' + indexStatus + '</td><td>' + (perm === 'all' ? '学生+教师' : '仅教师') + '</td><td><button class="ledger-btn" data-action="kb-edit" data-kbid="' + k.id + '">编辑</button> <button class="ledger-btn" data-action="kb-delete" data-kbid="' + k.id + '" style="color:#d93025;">删除</button></td></tr>';
    });
    if (!items.length) html = '<tr><td colspan="7" class="ledger-empty">暂无知识点</td></tr>';
    kbAdminBody.innerHTML = html;
    kbAdminBody.querySelectorAll('[data-action="kb-edit"]').forEach(function(b) {
      b.addEventListener('click', function(e) { e.stopPropagation(); openKbEdit(this.getAttribute('data-kbid')); });
    });
    kbAdminBody.querySelectorAll('[data-action="kb-delete"]').forEach(function(b) {
      b.addEventListener('click', function(e) {
        e.stopPropagation();
        if (!confirm('确认删除该知识点？')) return;
        var kbid = this.getAttribute('data-kbid');
        for (var i = knowledgeBase.length - 1; i >= 0; i--) { if (knowledgeBase[i].id === kbid) { knowledgeBase.splice(i, 1); break; } }
        renderKbAdmin(); showToast('已删除');
      });
    });
  }

  function openKbEdit(kbid) {
    editingKbId = kbid || null;
    document.getElementById('kbEditTitle').textContent = kbid ? '编辑知识点' : '新增知识点';
    if (kbid) {
      var item = null;
      for (var i = 0; i < knowledgeBase.length; i++) { if (knowledgeBase[i].id === kbid) { item = knowledgeBase[i]; break; } }
      if (item) {
        document.getElementById('kbEditTitleInput').value = item.title || '';
        document.getElementById('kbEditCourse').value = item.course || '高等数学';
        document.getElementById('kbEditSummary').value = item.summary || '';
        document.getElementById('kbEditDiff').value = item.difficulty || '基础';
        document.getElementById('kbEditPerm').value = item.visible || 'all';
      }
    } else {
      document.getElementById('kbEditTitleInput').value = '';
      document.getElementById('kbEditSummary').value = '';
    }
    if (kbEditModal) kbEditModal.style.display = '';
  }

  function saveKbEntry() {
    var title = document.getElementById('kbEditTitleInput').value.trim();
    if (!title) { showToast('请输入标题'); return; }
    var course = document.getElementById('kbEditCourse').value;
    var summary = document.getElementById('kbEditSummary').value.trim();
    var diff = document.getElementById('kbEditDiff').value;
    var perm = document.getElementById('kbEditPerm').value;
    if (editingKbId) {
      for (var i = 0; i < knowledgeBase.length; i++) {
        if (knowledgeBase[i].id === editingKbId) {
          knowledgeBase[i].title = title; knowledgeBase[i].course = course;
          knowledgeBase[i].summary = summary; knowledgeBase[i].difficulty = diff;
          knowledgeBase[i].visible = perm; break;
        }
      }
    } else {
      var newId = 'kb-' + Date.now().toString(36);
      knowledgeBase.push({ id: newId, title: title, course: course, summary: summary,
        difficulty: diff, visible: perm, tags: [], resources: [], resourceLinks: [],
        content: summary, examples: [], exercises: [], chunkStatus: '已分块', indexStatus: '已索引' });
    }
    if (kbEditModal) kbEditModal.style.display = 'none';
    renderKbAdmin();
    showToast(editingKbId ? '已更新' : '已添加');
  }

  function simUpload() {
    if (kbUploadBar) kbUploadBar.style.display = '';
    var steps = ['解析文件中...', '生成文本分块...', '向量化处理中...', '写入索引库...'];
    var i = 0;
    var timer = setInterval(function() {
      if (kbUploadBar && i < steps.length) { kbUploadBar.textContent = steps[i]; kbUploadBar.style.width = ((i + 1) * 25) + '%'; i++; }
      else { clearInterval(timer);
        if (kbUploadBar) { kbUploadBar.textContent = '上传完成！已生成 3 个分块并完成向量化索引'; kbUploadBar.style.width = '100%'; }
        // Auto-add a demo entry
        var newItem = { id:'kb-' + Date.now().toString(36), title:'新上传：' + ['数据结构基础','算法导论','Python入门'][Math.floor(Math.random()*3)],
          course:['程序设计基础','计算机导论'][Math.floor(Math.random()*2)], summary:'模拟上传生成的知识点', difficulty:'基础',
          tags:[], resources:[], resourceLinks:[], content:'模拟内容', examples:[], exercises:[], chunkStatus:'已分块(3块)', indexStatus:'已索引', visible:'all' };
        knowledgeBase.push(newItem);
        renderKbAdmin();
        showToast('模拟文件上传完成');
      }
    }, 600);
  }

  function kbTestSearch() {
    var q = kbTestQuery ? kbTestQuery.value.trim() : '';
    if (!q) return;
    var results = [];
    knowledgeBase.forEach(function(k) {
      var score = 0;
      if (k.title.indexOf(q) !== -1) score += 0.5;
      if (k.summary && k.summary.indexOf(q) !== -1) score += 0.3;
      if (k.tags && k.tags.some(function(t) { return t.indexOf(q) !== -1; })) score += 0.2;
      score = Math.min(0.99, score + Math.random() * 0.15);
      if (score > 0.2) results.push({ item: k, score: score });
    });
    results.sort(function(a, b) { return b.score - a.score; });
    if (!results.length) { kbTestResults.innerHTML = '<div style="color:var(--color-text-muted);">未找到匹配结果</div>'; return; }
    kbTestResults.innerHTML = results.slice(0, 8).map(function(r) {
      return '<div style="padding:6px 0;border-bottom:1px solid var(--color-border-light);display:flex;justify-content:space-between;"><span><strong>' + r.item.title + '</strong> <span style="font-size:10px;color:var(--color-text-muted);">' + r.item.course + '</span></span><span style="color:#1a73e8;font-weight:600;">' + Math.round(r.score * 100) + '%</span></div>';
    }).join('');
  }


  // ===== Agent配置 =====
  var agentModal = document.getElementById('agentModal');
  var agentConfigs = JSON.parse(localStorage.getItem('agentConfigs') || 'null') || {
    warning: { role:'预警分析师', prompt:'你是一个专业的学业预警分析师。请根据以下学生数据，分析其学业风险等级，识别风险因素，并给出预警结论。', temperature:0.3, maxTokens:2048 },
    support: { role:'帮扶规划师', prompt:'你是一个专业的学业帮扶规划师。请根据预警分析结果，为该学生制定个性化的帮扶方案，包括学习计划、资源推荐和辅导建议。', temperature:0.7, maxTokens:4096 },
    audit: { role:'执行监督员', prompt:'你是一个严格的执行监督员。请检查帮扶方案的执行情况，评估进展，并给出核查结论和改进建议。', temperature:0.1, maxTokens:1024 }
  };
  var currentAgent = 'warning';

  function openAgentConfig() {
    if (!agentModal) return;
    currentAgent = 'warning';
    renderAgentTab();
    agentModal.style.display = '';
    if (agentModal.querySelector('.tab-item.active')) agentModal.querySelector('.tab-item.active').classList.add('active');
  }

  function renderAgentTab() {
    var cfg = agentConfigs[currentAgent];
    if (!cfg) return;
    document.getElementById('agentDescription').textContent = cfg.role + ' - 负责处理学生预警分析流程中的' + (currentAgent === 'warning' ? '风险识别与等级判定' : currentAgent === 'support' ? '帮扶方案生成与资源匹配' : '执行跟踪与效果核查') + '。';
    document.getElementById('agentPrompt').value = cfg.prompt || '';
    document.getElementById('agentTemp').value = cfg.temperature;
    document.getElementById('tokenVal').textContent = cfg.maxTokens;
    document.getElementById('agentTokens').value = cfg.maxTokens;
    document.getElementById('tempVal').textContent = cfg.temperature;
    var tabs = agentModal.querySelectorAll('.tab-item');
    tabs.forEach(function(t) { t.classList.remove('active'); if (t.getAttribute('data-agent') === currentAgent) t.classList.add('active'); });
  }

  function saveAgentConfig() {
    var cfg = agentConfigs[currentAgent];
    cfg.prompt = document.getElementById('agentPrompt').value;
    cfg.temperature = parseFloat(document.getElementById('agentTemp').value);
    cfg.maxTokens = parseInt(document.getElementById('agentTokens').value);
    localStorage.setItem('agentConfigs', JSON.stringify(agentConfigs));
    showToast(currentAgent === 'warning' ? '预警分析师' : currentAgent === 'support' ? '帮扶规划师' : '执行监督员' + ' 配置已保存');
  }

  function resetAgentPrompt() {
    var defaults = {
      warning: '你是一个专业的学业预警分析师。请根据以下学生数据，分析其学业风险等级，识别风险因素，并给出预警结论。',
      support: '你是一个专业的学业帮扶规划师。请根据预警分析结果，为该学生制定个性化的帮扶方案，包括学习计划、资源推荐和辅导建议。',
      audit: '你是一个严格的执行监督员。请检查帮扶方案的执行情况，评估进展，并给出核查结论和改进建议。'
    };
    document.getElementById('agentPrompt').value = defaults[currentAgent] || '';
    showToast('已恢复默认提示词');
  }

  function testAgent() {
    var cfg = agentConfigs[currentAgent];
    saveAgentConfig();
    var mockResponses = {
      warning: '【预警分析结果】\n风险等级：中风险\n风险评分：68/100\n风险因素：高数成绩偏低(58分)，存在不及格风险；作业提交率低于80%。\n建议：立即启动学业预警，安排学业导师一对一辅导。',
      support: '【帮扶方案】\n1. 安排数学专业研究生每周2次辅导（周一/周四）\n2. 开放高数MOOC课程权限\n3. 制定4周补习计划：函数极限→导数→积分→综合练习\n4. 每周提交学习打卡，辅导员跟踪进展',
      audit: '【核查结论】\n核查状态：未通过\n原因：第2周学习任务完成率仅60%，高数单元测试未及格\n建议：加强监督力度，增加每周辅导至3次，调整学习计划难度'
    };
    var result = document.getElementById('agentTestResult');
    result.style.display = '';
    result.innerHTML = '<strong>模拟输出 (temp=' + cfg.temperature + ', tokens=' + cfg.maxTokens + '):</strong><pre style="margin-top:6px;white-space:pre-wrap;font-size:11px;">' + mockResponses[currentAgent] + '</pre>';
  }


  // ===== 多模态模拟 =====
  function simProgress(el, fillEl, callback) {
    if (!el || !fillEl) return;
    el.style.display = ''; fillEl.style.width = '0%';
    var w = 0;
    var timer = setInterval(function() {
      w += Math.random() * 30 + 10;
      if (w >= 100) { w = 100; clearInterval(timer); if (callback) setTimeout(callback, 300); }
      fillEl.style.width = w + '%';
    }, 400);
  }

  // Real multimodal API call
  function callMultimodalAPI(imageDataUrl, prompt, callback) {
    var token = CONFIG.real.apiKey || '';
    var body = JSON.stringify({
      model: 'qwen-vl-plus',
      messages: [{
        role: 'user',
        content: [
          { type: 'image_url', image_url: { url: imageDataUrl } },
          { type: 'text', text: prompt }
        ]
      }]
    });
    fetch(CONFIG.real.chatUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'Authorization': 'Bearer ' + token },
      body: body
    }).then(function(r) { return r.json(); })
      .then(function(data) {
        var content = data.choices && data.choices[0] && data.choices[0].message ? data.choices[0].message.content : '';
        if (typeof content === 'string' && content) {
          callback(content);
        } else if (data.output && data.output.text) {
          callback(data.output.text);
        } else {
          callback(null);
        }
      }).catch(function(err) {
        console.warn('[MULTIMODAL] API failed:', err.message);
        callback(null);
      });
  }

  function realOcrWithImage() {
    var input = document.createElement('input');
    input.type = 'file';
    input.accept = 'image/*';
    input.onchange = function() {
      var file = input.files[0];
      if (!file) return;
      var reader = new FileReader();
      reader.onload = function(e) {
        var dataUrl = e.target.result;
        var res = document.getElementById('ocrResult');
        var prog = document.getElementById('ocrProgress');
        var fill = document.getElementById('ocrProgressFill');
        if (prog) prog.style.display = '';
        if (fill) fill.style.width = '30%';
        callMultimodalAPI(dataUrl, '请识别这张图片中的文字内容，包括题目、答案和批注。', function(text) {
          if (fill) fill.style.width = '100%';
          if (text) {
            if (res) res.innerHTML = '<strong>AI 识别结果：</strong><br>' + text.split('\\n').join('<br>')
// fixed;
            showToast('AI OCR 识别完成');
          } else {
            if (res) res.innerHTML = '<strong>识别失败</strong>，使用模拟结果';
            simOcr();
          }
        });
      };
      reader.readAsDataURL(file);
    };
    input.click();
  }

  function simOcr() {
    var res = document.getElementById('ocrResult');
    simProgress(document.getElementById('ocrProgress'), document.getElementById('ocrProgressFill'), function() {
      res.innerHTML = '<strong>识别完成：</strong><br>"高数第三章习题第5题：求函数 f(x)=x³-3x²+2 的极值点与极值。<br>第6题：计算定积分 ∫(0,π) sin²x dx。<br>解题思路：第5题用导数判定法，第6题用降幂公式转化。"';
      showToast('OCR 识别完成');
    });
  }

  function simAsr() {
    var res = document.getElementById('asrResult');
    simProgress(document.getElementById('asrProgress'), document.getElementById('asrProgressFill'), function() {
      res.innerHTML = '<strong>转写完成：</strong><br>"老师您好，我在做高数作业的时候遇到了几个问题。第一个是关于极限的证明题，我不知道怎么用ε-δ语言来证明。第二个是复合函数求导的时候，我总是搞混链式法则的顺序。希望老师能帮我讲解一下。"';
      showToast('ASR 转写完成');
    });
  }

  function simQa() {
    var res = document.getElementById('qaResult');
    simProgress(document.getElementById('qaProgress'), document.getElementById('qaProgressFill'), function() {
      var matched = knowledgeBase.filter(function(k) { return k.title.indexOf('导数') !== -1 || k.title.indexOf('积分') !== -1; }).slice(0, 2);
      var kbLinks = matched.map(function(k) { return '<span class="risk-factor-tag">' + k.title + '</span>'; }).join(' ');
      res.innerHTML = '<strong>题目识别：</strong>高数-导数与极值问题<br><strong>关联知识点：</strong>' + kbLinks + '<br><strong>解题思路：</strong>1. 求 f\u2019(x)=3x²-6x=3x(x-2)，得驻点 x=0, x=2；2. 求 f\u2019\u2019(x)=6x-6，判定 x=0 为极大值点(f\u2019\u2019(0)=-6<0)，x=2 为极小值点(f\u2019\u2019(2)=6>0)；3. 极值：f(0)=2(极大), f(2)=-2(极小)。';
      showToast('答疑完成');
    });
  }


  // 多模态栏
  var multiModalBar = document.getElementById('multiModalBar');
  var multiModalToggle = document.getElementById('multiModalToggle');
  if (multiModalBar) multiModalBar.style.display = '';
  if (multiModalToggle) {
    multiModalToggle.addEventListener('click', function() {
      multiModalBar.classList.toggle('open');
    });
  }


  // ===== 一键演示 =====
  var demoRunning = false;
  var demoTimer = null;


  // btnStartDemo moved to top

  function setDemoProgress(pct) {
    if (demoBar) demoBar.style.display = '';
    if (demoBarFill) demoBarFill.style.width = pct + '%';
  }

  function demoStep(delay, fn, msg) {
    demoTimer = setTimeout(function() {
      if (!demoRunning) return;
      if (msg) showToast(msg);
      if (fn) fn();
    }, delay);
  }

  function startDemo() {
    if (demoRunning) return;
    demoRunning = true;
    if (btnStartDemo) { btnStartDemo.textContent = '停止演示'; btnStartDemo.className = 'btn btn-danger'; btnStartDemo.style.animation = 'none'; btnStartDemo.onclick = stopDemo; }
    setDemoProgress(0);

    // Step 1: Import students (2s)
    demoStep(500, function() {
      setDemoProgress(10);
      openImportModal();
    }, 'Step 1/7: 导入学生成绩数据');
    demoStep(2000, function() {
      setDemoProgress(25);
      closeImportModal();
      // Auto-create demo students
      var demos = [
        {id:'demo01',name:'演示学生A',className:'软件工程2101',grades:'高数 45 分，英语 60 分，编程 55 分',homework:'作业缺交率40%',attendance:'出勤率65%',lab:'迟到3次',codeQuality:'代码质量差',labReport:'实验报告缺交2次'},
        {id:'demo02',name:'演示学生B',className:'软件工程2101',grades:'高数 85 分，英语 90 分，编程 88 分',homework:'全部按时提交',attendance:'全勤',lab:'全勤',codeQuality:'代码规范良好',labReport:'全部提交'}
      ];
      demos.forEach(function(d) {
        var ex = false;
        for (var i = 0; i < mockStudents.length; i++) { if (mockStudents[i].id === d.id) { ex = true; break; } }
        if (!ex) mockStudents.push(d);
      });
      renderSidebar();
      selectedStudentId = 'demo01';
      selectStudent('demo01');
    }, 'Step 2/7: 自动计算风险生成预警工单');

    // Step 3: Submit analysis (3s)
    demoStep(4500, function() {
      setDemoProgress(35);
      var s = null;
      for (var i = 0; i < mockStudents.length; i++) { if (mockStudents[i].id === 'demo01') { s = mockStudents[i]; break; } }
      if (s) {
        var data = {name:s.name,studentId:s.id,className:s.className,grades:s.grades||'',homework:s.homework||'',attendance:s.attendance||'',lab:s.lab||'',codeQuality:s.codeQuality||'',labReport:s.labReport||''};
        lastSubmittedData = data;
        showResultUI('loading'); setSubmitting(true); runStepper(function(){});
        callAPI(data).then(function(result) { finishStepper(); setTimeout(function() { handleResult(result); }, 600); });
      }
    }, 'Step 3/7: 提交分析生成预警工单');
    demoStep(8000, function() {
      setDemoProgress(50);
      // Generate plan
      switchTab('plan');
      if (selectedStudentId) {
        for (var i = 0; i < mockStudents.length; i++) {
          if (mockStudents[i].id === selectedStudentId && !mockStudents[i].supportPlan) {
            mockStudents[i].supportPlan = {status:'draft',createdAt:formatTime(new Date()),weeks:[
              {week:1,title:'第 1 周',items:[{day:1,task:'学习高等数学基础',resource:'核心讲义',duration:'2h'},{day:2,task:'编程练习',resource:'入门习题',duration:'2h'}]}
            ],history:[{action:'created',time:formatTime(new Date()),operator:'系统'}]};
            break;
          }
        }
      }
      renderSupportPlan();
      showDashboard();
    }, 'Step 4/7: 生成个性化帮扶方案');

    // Step 5: Checkin simulation (2s)
    demoStep(10000, function() {
      setDemoProgress(65);
      switchTab('checkin');
      renderCheckinTable();
    }, 'Step 5/7: 模拟学生提交打卡');
    demoStep(11500, function() {
      setDemoProgress(75);
      var cbs = document.querySelectorAll('.ck-checkbox');
      cbs.forEach(function(cb, i) { if (i < 3) { cb.checked = true; cb.dispatchEvent(new Event('change')); } });
      batchVerify('approved');
    }, 'Step 6/7: 自动核验打卡并标记异常');

    // Step 7: Show dashboard + finish
    demoStep(13000, function() {
      setDemoProgress(90);
      switchTab('detail');
      selectedStudentId = 'demo02';
      selectStudent('demo02');
      showDashboard();
      renderDashboard();
    }, 'Step 7/7: 生成统计报表');
    demoStep(15000, function() {
      setDemoProgress(100);
      stopDemo();
    }, '演示完成！平台核心功能已全部展示');
  }

  function stopDemo() {
    demoRunning = false;
    if (demoTimer) clearTimeout(demoTimer);
    setDemoProgress(0);
    if (demoBar) demoBar.style.display = 'none';
    if (btnStartDemo) { btnStartDemo.textContent = '启动演示'; btnStartDemo.className = 'btn btn-primary'; btnStartDemo.style.animation = 'pulse 2s infinite'; btnStartDemo.onclick = startDemo; }
    setSubmitting(false);
    showToast('演示已终止，可手动操作');
  }


  //  CSV导入

  // ================================================================

  function parseCSV(text) { if(text.charCodeAt(0)===0xFEFF)text=text.slice(1);var lines=text.split(/\r?\n/).filter(function(l){return l.trim();});if(lines.length<2)return{headers:[],rows:[]};var delim=lines[0].indexOf('\t')!==-1?'\t':',';var headers=[],cur='',iq=false;for(var i=0;i<lines[0].length;i++){var ch=lines[0][i];if(ch==='"')iq=!iq;else if(ch===delim&&!iq){headers.push(cur.trim());cur='';}else cur+=ch;}headers.push(cur.trim());var rows=[];for(var r=1;r<lines.length;r++){var vals=[];cur='';iq=false;for(var i2=0;i2<lines[r].length;i2++){var ch2=lines[r][i2];if(ch2==='"')iq=!iq;else if(ch2===delim&&!iq){vals.push(cur.trim());cur='';}else cur+=ch2;}vals.push(cur.trim());var row={};for(var h=0;h<headers.length;h++){if(h<vals.length)row[headers[h]]=vals[h];}rows.push(row);}return{headers:headers,rows:rows}; }

  function analyzeRiskLevelNumeric(row) { var cf=['\u9ad8\u6570','\u82f1\u8bed','\u7f16\u7a0b','\u8ba1\u7b97\u673a\u57fa\u7840'];var cs=0,cc=0;for(var i=0;i<cf.length;i++){var v=parseFloat(row[cf[i]]);if(!isNaN(v)){cs+=v;cc++;}} var ca=cc>0?cs/cc:60;var att=parseFloat(row['\u51fa\u52e4\u7387']||row['\u51fa\u52e4\u7387(%)'])||100;var hw=parseFloat(row['\u4f5c\u4e1a\u63d0\u4ea4\u7387']||row['\u4f5c\u4e1a\u63d0\u4ea4\u7387(%)'])||100;var lab=parseFloat(row['\u4e0a\u673a\u5b9e\u9a8c\u5b8c\u6210\u7387']||row['\u4e0a\u673a\u5b9e\u9a8c\u5b8c\u6210\u7387(%)'])||100;var score=Math.round(ca*0.4+att*0.2+hw*0.2+lab*0.2);score=Math.max(0,Math.min(100,score));return{level:score<40?'\u9ad8':score<80?'\u4e2d':'\u4f4e',score:score,factors:[]}; }

  var importParsedRows=[];

  function openImportModal() { if(importModal)importModal.style.display='';if(importPreviewWrap)importPreviewWrap.style.display='none';if(importResult)importResult.style.display='none';if(importConfirmBtn)importConfirmBtn.disabled=true;importParsedRows=[]; }

  function closeImportModal() { if(importModal)importModal.style.display='none'; }

  function handleImportFile(file) { var reader=new FileReader();reader.onload=function(e){var parsed=parseCSV(e.target.result);if(parsed.rows.length===0){showToast('\u672a\u89e3\u6790\u5230\u6570\u636e');return;}importParsedRows=parsed.rows;if(importPreviewWrap)importPreviewWrap.style.display='';if(importStats)importStats.innerHTML='\u5171\u89e3\u6790 <strong>'+parsed.rows.length+'</strong> \u6761\u8bb0\u5f55';if(importConfirmBtn)importConfirmBtn.disabled=false;var thead=document.querySelector('#importPreviewTable thead');var tbody=document.querySelector('#importPreviewTable tbody');if(thead)thead.innerHTML='<tr>'+parsed.headers.map(function(h){return'<th>'+h+'</th>';}).join('')+'</tr>';if(tbody){var rh='';for(var r=0;r<Math.min(parsed.rows.length,10);r++){rh+='<tr>'+parsed.headers.map(function(h){return'<td>'+(parsed.rows[r][h]||'')+'</td>';}).join('')+'</tr>';}if(parsed.rows.length>10)rh+='<tr><td colspan="'+parsed.headers.length+'" style="text-align:center;color:#9aa0a6;">... \u8fd8\u6709 '+(parsed.rows.length-10)+' \u6761</td></tr>';tbody.innerHTML=rh;}};reader.readAsText(file,'UTF-8'); }

  function confirmImport() { if(importParsedRows.length===0)return;var hc=0,mc=0,lc=0;for(var i=0;i<importParsedRows.length;i++){var row=importParsedRows[i];var name=row['\u59d3\u540d']||row['\u59d3\u540d']||'';var id=row['\u5b66\u53f7']||row['\u5b66\u53f7']||'';var cls=row['\u73ed\u7ea7']||row['\u73ed\u7ea7']||'\u672a\u5206\u73ed';if(!name||!id)continue;var num=analyzeRiskLevelNumeric(row);var gt='';var cf2=['\u9ad8\u6570','\u82f1\u8bed','\u7f16\u7a0b','\u8ba1\u7b97\u673a\u57fa\u7840'];for(var c=0;c<cf2.length;c++){if(row[cf2[c]])gt+=cf2[c]+' '+row[cf2[c]]+' \u5206';if(c<cf2.length-1)gt+='\uff0c';}var att=parseFloat(row['\u51fa\u52e4\u7387']||row['\u51fa\u52e4\u7387(%)'])||100;var hw=parseFloat(row['\u4f5c\u4e1a\u63d0\u4ea4\u7387']||row['\u4f5c\u4e1a\u63d0\u4ea4\u7387(%)'])||100;var lab=parseFloat(row['\u4e0a\u673a\u5b9e\u9a8c\u5b8c\u6210\u7387']||row['\u4e0a\u673a\u5b9e\u9a8c\u5b8c\u6210\u7387(%)'])||100;var found=false;for(var s=0;s<mockStudents.length;s++){if(mockStudents[s].id===id){mockStudents[s].name=name;mockStudents[s].className=cls;mockStudents[s].grades=gt;mockStudents[s].homework='\u4f5c\u4e1a\u63d0\u4ea4\u7387 '+hw+'%';mockStudents[s].attendance='\u51fa\u52e4\u7387 '+att+'%\uff0c\u4e0a\u673a\u5b9e\u9a8c\u5b8c\u6210\u7387 '+lab+'%';mockStudents[s]._riskLevel=num.level;mockStudents[s].status='pending';found=true;break;}} if(!found)mockStudents.push({id:id,name:name,className:cls,grades:gt,homework:'\u4f5c\u4e1a\u63d0\u4ea4\u7387 '+hw+'%',attendance:'\u51fa\u52e4\u7387 '+att+'%\uff0c\u4e0a\u673a\u5b9e\u9a8c\u5b8c\u6210\u7387 '+lab+'%',status:'pending',_riskLevel:num.level});if(num.level==='\u9ad8')hc++;else if(num.level==='\u4e2d')mc++;else lc++;}renderSidebar();if(importResult){importResult.style.display='';importResult.className='import-result import-result-success';importResult.innerHTML='\u5bfc\u5165\u5b8c\u6210\uff1a\u5171 <strong>'+(hc+mc+lc)+'</strong> \u6761 | \u9ad8\u98ce\u9669 <strong style="color:#c5221f;">'+hc+'</strong> | \u4e2d\u98ce\u9669 <strong style="color:#e37400;">'+mc+'</strong> | \u4f4e\u98ce\u9669 <strong style="color:#137333;">'+lc+'</strong>';}if(importConfirmBtn)importConfirmBtn.disabled=true;importParsedRows=[];if(selectedTab==='history')renderLedger();showToast('\u5bfc\u5165\u5b8c\u6210\uff1a'+(hc+mc+lc)+' \u6761'); }



  // ================================================================

  //  台账

  // ================================================================

  var currentLedgerFilters={class:'',risk:'',search:''};

  function getLedgerData() { var data=[];var raw=localStorage.getItem('studentWarningHistory');var hi=raw?JSON.parse(raw):[];for(var i=0;i<mockStudents.length;i++){var s=mockStudents[i];if(s._riskLevel){var lt='';for(var h=0;h<hi.length;h++){if(hi[h].studentId===s.id){lt=hi[h].timestamp;break;}}data.push({id:s.id,name:s.name,className:s.className||'\u672a\u5206\u73ed',riskLevel:s._riskLevel,status:s.status||'pending',timestamp:lt||'',grades:s.grades,homework:s.homework,attendance:s.attendance});}}return data; }

  function renderLedger() { if(!ledgerBody)return;var data=getLedgerData();var f=currentLedgerFilters;var filtered=data.filter(function(d){if(f.class&&d.className!==f.class)return false;if(f.risk&&d.riskLevel!==f.risk)return false;if(f.search){var sl=f.search.toLowerCase();if(d.name.toLowerCase().indexOf(sl)===-1&&d.id.toLowerCase().indexOf(sl)===-1)return false;}return true;});if(filtered.length===0){ledgerBody.innerHTML='<tr><td colspan="8" class="ledger-empty">\u6682\u65e0\u9884\u8b66\u8bb0\u5f55</td></tr>';return;}var lm={'\u9ad8':'\u9ad8\u98ce\u9669','\u4e2d':'\u4e2d\u98ce\u9669','\u4f4e':'\u4f4e\u98ce\u9669'};var lc2={'\u9ad8':'risk-high','\u4e2d':'risk-medium','\u4f4e':'risk-low'};var sl2={pending:'\u5f85\u5e72\u9884',supporting:'\u5e2e\u6276\u4e2d',reviewing:'\u6838\u67e5\u4e2d',resolved:'\u5df2\u89e3\u9664'};var html='';for(var i=0;i<filtered.length;i++){var d=filtered[i];html+='<tr data-student-id="'+d.id+'"><td>'+escapeHtml(d.name)+'</td><td>'+escapeHtml(d.id)+'</td><td>'+escapeHtml(d.className)+'</td><td><span class="risk-badge '+lc2[d.riskLevel]+'">'+lm[d.riskLevel]+'</span></td><td>--</td><td><span class="status-badge status-'+d.status+'">'+sl2[d.status]+'</span></td><td style="font-size:11px;color:var(--color-text-muted);">'+escapeHtml(d.timestamp)+'</td><td><div class="ledger-actions"><button class="ledger-btn" data-action="reanalyze" data-sid="'+d.id+'">\u91cd\u65b0\u5206\u6790</button></div></td></tr>';}ledgerBody.innerHTML=html;ledgerBody.querySelectorAll('tr[data-student-id]').forEach(function(tr){tr.addEventListener('click',function(e){if(e.target.closest('.ledger-btn'))return;selectStudent(this.getAttribute('data-student-id'));switchTab('detail');});});ledgerBody.querySelectorAll('.ledger-btn').forEach(function(b){b.addEventListener('click',function(e){e.stopPropagation();reAnalyzeFromLedger(this.getAttribute('data-sid'));});});if(filterClass){var classes=[];for(var ci=0;ci<data.length;ci++){if(classes.indexOf(data[ci].className)===-1)classes.push(data[ci].className);}classes.sort();var sel='<option value="">\u5168\u90e8\u73ed\u7ea7</option>';for(var ci2=0;ci2<classes.length;ci2++){sel+='<option value="'+classes[ci2]+'"'+(f.class===classes[ci2]?' selected':'')+'>'+classes[ci2]+'</option>';}filterClass.innerHTML=sel;}}

  function applyLedgerFilters() { currentLedgerFilters.class=filterClass?filterClass.value:'';currentLedgerFilters.risk=filterRisk?filterRisk.value:'';currentLedgerFilters.search=filterSearch?filterSearch.value.toLowerCase():'';renderLedger(); }

  function exportLedger() { var data=getLedgerData();var csv='\u59d3\u540d,\u5b66\u53f7,\u73ed\u7ea7,\u98ce\u9669\u7b49\u7ea7,\u5de5\u5355\u72b6\u6001,\u5206\u6790\u65f6\u95f4\n';var lm2={'\u9ad8':'\u9ad8\u98ce\u9669','\u4e2d':'\u4e2d\u98ce\u9669','\u4f4e':'\u4f4e\u98ce\u9669'};var sl3={pending:'\u5f85\u5e72\u9884',supporting:'\u5e2e\u6276\u4e2d',reviewing:'\u6838\u67e5\u4e2d',resolved:'\u5df2\u89e3\u9664'};for(var i=0;i<data.length;i++){var d=data[i];csv+=[d.name,d.id,d.className,lm2[d.riskLevel]||d.riskLevel,sl3[d.status]||'\u5f85\u5e72\u9884',d.timestamp].join(',')+'\n';}var blob=new Blob(['\uFEFF'+csv],{type:'text/csv;charset=UTF-8'});var url=URL.createObjectURL(blob);var a=document.createElement('a');a.href=url;a.download='\u9884\u8b66\u53f0\u8d26_'+formatTime(new Date()).replace(/[:\s]/g,'_')+'.csv';a.click();URL.revokeObjectURL(url);showToast('\u53f0\u8d26\u5df2\u5bfc\u51fa'); }

  function reAnalyzeFromLedger(studentId) { for(var i=0;i<mockStudents.length;i++){if(mockStudents[i].id===studentId){var s=mockStudents[i];var data={name:s.name,studentId:s.id,className:s.className||'',grades:s.grades||'',homework:s.homework||'',attendance:s.attendance||''};lastSubmittedData=data;selectedStudentId=studentId;selectStudent(studentId);showResultUI('loading');setSubmitting(true);runStepper(function(){});callAPI(data).then(function(result){finishStepper();setTimeout(function(){handleResult(result);},600);}).catch(function(err){handleError(err);});return;}}showToast('\u672a\u627e\u5230\u8be5\u5b66\u751f\u6570\u636e'); }







  // ================================================================

  //  班级概览看板

  // ================================================================

  function getDashboardData() { var total=mockStudents.length,high=0,mid=0,low=0,resolved=0;for(var i=0;i<mockStudents.length;i++){var r=mockStudents[i]._riskLevel;if(mockStudents[i].status==='resolved')resolved++;else if(r==='高')high++;else if(r==='中')mid++;else if(r==='低')low++;}var cc2={'高数':[0,0],'英语':[0,0],'编程':[0,0],'计算机基础':[0,0]};for(var i2=0;i2<mockStudents.length;i2++){var g=mockStudents[i2].grades||'';var cs=['高数','英语','编程','计算机基础'];for(var c2=0;c2<cs.length;c2++){var re=new RegExp(cs[c2]+'[^0-9]*(\d+)');var m2=g.match(re);if(m2){var sc=parseInt(m2[1],10);cc2[cs[c2]][0]++;if(sc>=60)cc2[cs[c2]][1]++;}}}var pr={};for(var k in cc2){pr[k]=cc2[k][0]>0?Math.round(cc2[k][1]/cc2[k][0]*100):0;}return{total:total,high:high,mid:mid,resolved:resolved,low:low,passRates:pr,students:mockStudents.slice()}; }
  function renderStatCards(data) { if(!statCards)return;statCards.innerHTML='<div class="stat-card"><div class="stat-card-label">总人数</div><div class="stat-card-value">'+data.total+'</div></div><div class="stat-card"><div class="stat-card-label">高风险</div><div class="stat-card-value">'+data.high+'</div></div><div class="stat-card"><div class="stat-card-label">中风险</div><div class="stat-card-value">'+data.mid+'</div></div><div class="stat-card"><div class="stat-card-label">已解除预警</div><div class="stat-card-value">'+data.resolved+'</div></div>'; }
  var chartInstances = {};
  function renderPieChart(data) {
    if (!chartPie) return;
    var total = data.total || data.high + data.mid + data.low + data.resolved || 1;
    if (chartInstances.pie) chartInstances.pie.dispose();
    var chart = echarts.init(chartPie);
    chartInstances.pie = chart;
    chart.setOption({
      tooltip: { trigger: 'item' },
      legend: { bottom: 0, textStyle: { fontSize: 11 } },
      series: [{
        type: 'pie', radius: ['50%', '75%'], center: ['50%', '45%'],
        label: { show: false },
        emphasis: { label: { show: true, fontSize: 14 } },
        data: [
          { value: data.high, name: '高风险', itemStyle: { color: '#d93025' } },
          { value: data.mid, name: '中风险', itemStyle: { color: '#e37400' } },
          { value: data.low, name: '低风险', itemStyle: { color: '#0d904f' } },
          { value: data.resolved, name: '已解除', itemStyle: { color: '#6b7280' } }
        ].filter(function(d) { return d.value > 0; })
      }]
    });
  }
  function renderBarChart(data) {
    if (!chartBar) return;
    var pr = data.passRates;
    if (chartInstances.bar) chartInstances.bar.dispose();
    var chart = echarts.init(chartBar);
    chartInstances.bar = chart;
    chart.setOption({
      tooltip: { trigger: 'axis' },
      xAxis: { type: 'category', data: ['高数','英语','编程','计算机基础'] },
      yAxis: { type: 'value', max: 100, axisLabel: { formatter: '{value}%' } },
      series: [{
        type: 'bar', barWidth: '50%',
        data: [
          { value: pr['高数']||0, itemStyle: { color: '#1a73e8' } },
          { value: pr['英语']||0, itemStyle: { color: '#9334e6' } },
          { value: pr['编程']||0, itemStyle: { color: '#0d904f' } },
          { value: pr['计算机基础']||0, itemStyle: { color: '#e37400' } }
        ],
        label: { show: true, position: 'top', formatter: '{c}%' }
      }]
    });
  }
  function renderLineChart(data) {
    if (!chartLine) return;
    if (chartInstances.line) chartInstances.line.dispose();
    var chart = echarts.init(chartLine);
    chartInstances.line = chart;
    var trendData = [];
    var base = Math.max(1, data.high + data.mid);
    for (var d = 0; d < 30; d++) {
      var v = base + Math.round(Math.sin(d * 0.4) * 2 + (Math.random() - 0.5) * 2);
      v = Math.max(0, Math.min(data.total, v));
      trendData.push(v);
    }
    chart.setOption({
      tooltip: { trigger: 'axis' },
      grid: { left: 40, right: 20, top: 10, bottom: 20 },
      xAxis: { type: 'category', data: trendData.map(function(_,i) { return (30-i)+'天前'; }).reverse(), axisLabel: { interval: 6, fontSize: 10 } },
      yAxis: { type: 'value', minInterval: 1 },
      series: [{
        type: 'line', data: trendData.reverse(), smooth: true,
        lineStyle: { color: '#1a73e8', width: 2 },
        itemStyle: { color: '#1a73e8' },
        areaStyle: { color: 'rgba(26,115,232,0.06)' }
      }]
    });
  }
  function renderDashboardTable(data) { if(!dashboardTableBody)return;var lm={'高':'高风险','中':'中风险','低':'低风险'};var lc2={'高':'risk-high','中':'risk-medium','低':'risk-low'};var sl2={pending:'待干预',supporting:'帮扶中',reviewing:'核查中',resolved:'已解除'};var html='';for(var i=0;i<data.students.length;i++){var s=data.students[i];var rl=s._riskLevel||'低';html+='<tr data-student-id="'+s.id+'"><td>'+escapeHtml(s.name)+'</td><td>'+escapeHtml(s.id)+'</td><td>'+escapeHtml(s.className||'未分班')+'</td><td><span class="risk-badge '+lc2[rl]+'">'+lm[rl]+'</span></td><td>--</td><td><span class="status-badge status-'+(s.status||'pending')+'">'+sl2[s.status||'pending']+'</span></td><td><button class="ledger-btn" data-action="view-student" data-sid="'+s.id+'">查看详情</button></td></tr>';}dashboardTableBody.innerHTML=html;dashboardTableBody.querySelectorAll('tr[data-student-id]').forEach(function(tr){tr.addEventListener('click',function(e){if(e.target.closest('.ledger-btn'))return;selectStudent(this.getAttribute('data-student-id'));switchTab('detail');});});dashboardTableBody.querySelectorAll('.ledger-btn').forEach(function(b){b.addEventListener('click',function(e){e.stopPropagation();selectStudent(this.getAttribute('data-sid'));switchTab('detail');});}); }
  function renderDashboard() { var data=getDashboardData();renderStatCards(data);renderPieChart(data);renderBarChart(data);renderLineChart(data);renderDashboardTable(data); }
  function showDashboard() { if(contentDashboard)contentDashboard.style.display='';if(contentEmpty)contentEmpty.style.display='none';if(contentDetail)contentDetail.style.display='none';renderDashboard(); }



  // ================================================================

  //  知识库

  // ================================================================

  function renderKnowledgeTreeFiltered(filteredItems) {

    if (!knowledgeTree) return;

    var items = filteredItems || knowledgeBase;

    var courses = [];

    for (var i = 0; i < items.length; i++) { var cn = items[i].course; if (courses.indexOf(cn) === -1) courses.push(cn); }

    var html = '';

    for (var c = 0; c < courses.length; c++) {

      var cn = courses[c];

      var topics = items.filter(function(k) { return k.course === cn; });

      html += '<div class="knowledge-course-group"><div class="knowledge-course-header"><span class="knowledge-course-arrow expanded">\u25b6</span><span>' + escapeHtml(cn) + '</span><span class="class-group-count">' + topics.length + '</span></div><ul class="knowledge-topic-list">';

      for (var tp = 0; tp < topics.length; tp++) {

        var t = topics[tp];

        var aCls = (highlightedKnowledgeId === t.id) ? ' active' : '';

        html += '<li class="knowledge-topic-item' + aCls + '" data-kbid="' + t.id + '"><span>' + escapeHtml(t.title) + '</span><span class="knowledge-difficulty diff-' + t.difficulty + '">' + t.difficulty + '</span></li>';

      }

      html += '</ul></div>';

    }

    if (items.length === 0) html = '<div style="padding:12px;font-size:12px;color:var(--color-text-muted);">未找到匹配知识点</div>';

    knowledgeTree.innerHTML = html;

    knowledgeTree.querySelectorAll('.knowledge-course-header').forEach(function(h) { h.addEventListener('click', function() { var a=this.querySelector('.knowledge-course-arrow'),l=this.nextElementSibling; if(l.classList.contains('collapsed')){l.classList.remove('collapsed');a.classList.add('expanded');}else{l.classList.add('collapsed');a.classList.remove('expanded');}}); });

    knowledgeTree.querySelectorAll('.knowledge-topic-item').forEach(function(it) { it.addEventListener('click', function() { var kbid=this.getAttribute('data-kbid'); showKnowledgeDetail(kbid); knowledgeTree.querySelectorAll('.knowledge-topic-item').forEach(function(x){x.classList.remove('active');}); this.classList.add('active'); highlightedKnowledgeId=kbid; }); });

    if (highlightedKnowledgeId) { var ai=knowledgeTree.querySelector('.knowledge-topic-item[data-kbid="'+highlightedKnowledgeId+'"]'); if(ai){ai.scrollIntoView({block:'nearest'});showKnowledgeDetail(highlightedKnowledgeId);}}

  }



  function renderKnowledgeTree() {

    renderKnowledgeTreeFiltered(null);

  }

  function showKnowledgeDetail(kbid) { if(!knowledgeDetail)return;var item=null;for(var i=0;i<knowledgeBase.length;i++){if(knowledgeBase[i].id===kbid){item=knowledgeBase[i];break;}}if(!item)return;knowledgeDetail.innerHTML='<div class="knowledge-detail-title">'+escapeHtml(item.title)+'</div><div class="knowledge-detail-meta"><span>\ud83d\udcda '+escapeHtml(item.course)+'</span><span class="knowledge-difficulty diff-'+item.difficulty+'">'+item.difficulty+'</span></div><div class="knowledge-detail-summary">'+escapeHtml(item.summary)+'</div><div class="knowledge-detail-section"><h4>\ud83d\udcce \u5b66\u4e60\u8d44\u6e90</h4>'+(item.resources||[]).map(function(r){return'<span class="knowledge-resource-item">'+escapeHtml(r)+'</span>';}).join('')+'</div><div class="knowledge-detail-section"><h4>\ud83c\udff7 \u6807\u7b7e</h4>'+(item.tags||[]).map(function(t){return'<span class="knowledge-tag-item">'+escapeHtml(t)+'</span>';}).join('')+'</div>'; }

  function navigateToKnowledge(kbid) { highlightedKnowledgeId=kbid;switchTab('knowledge');renderKnowledgeTree(); }



  // ================================================================

  //  启动

  // ================================================================

  try {

    init();

  } catch(e) {

    document.body.innerHTML = '<div style="padding:20px;color:#d93025;font-family:sans-serif;"><h2>JS 初始化错误</h2><pre>' + (e.message || e) + '</pre></div>';

    console.error('Init error:', e);

  }

})();
