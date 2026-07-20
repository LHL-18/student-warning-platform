// 学生端逻辑
(function() {
  'use strict';
  var user = { id:'2024100103', name:'王五', className:'软件工程2101', riskLevel:'低', riskScore:87,
    grades:{高数:92,英语:88,编程:95,计算机基础:85}, attendance:100, homeworkRate:95, labRate:100, status:'pending' };
  var learningPlan = [
    { week:1, title:'第 1 周', items:[
      {day:1,task:'学习《函数极限与连续》',resource:'核心讲义',done:true},
      {day:2,task:'完成极限练习题 20 道',resource:'典型例题20道',done:true},
      {day:3,task:'学习《C语言基础语法与数据类型》',resource:'语法速查表',done:false},
      {day:4,task:'完成编程入门题 10 道',resource:'入门编程题10道',done:false}
    ]},
    { week:2, title:'第 2 周', items:[
      {day:1,task:'学习《一元函数微分学》',resource:'公式手册',done:false},
      {day:2,task:'求导专项练习 15 题',resource:'求导专项练习',done:false},
      {day:3,task:'学习《循环结构与数组》',resource:'循环专项习题',done:false}
    ]}
  ];
  var notifications = [
    {id:1,type:'warning',title:'学业预警提醒',content:'您的学业状态良好，保持当前学习节奏。',time:'2026-07-17 10:30',read:false},
    {id:2,type:'task',title:'本周学习任务发布',content:'第 2 周学习计划已更新',time:'2026-07-16 09:00',read:false},
    {id:3,type:'review',title:'辅导员回访通知',content:'辅导员将于本周五进行线上回访',time:'2026-07-15 14:00',read:true},
    {id:4,type:'task',title:'上周任务完成提醒',content:'你还有 2 项学习任务未完成',time:'2026-07-14 08:00',read:true}
  ];
  var sidebar = document.getElementById('studentSidebar');
  var tabs = { profile:document.getElementById('tabProfile'), plan:document.getElementById('tabPlan'),
    notice:document.getElementById('tabNotice'), appeal:document.getElementById('tabAppeal') };
  function showToast(msg) { var t=document.getElementById('toast');t.textContent=msg;t.style.display='';setTimeout(function(){t.style.display='none';},2500); }
  function esc(s) { if(!s)return'';return s.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;'); }
  function renderSidebar() {
    var lvl = user.riskLevel==='高'?'risk-high':user.riskLevel==='中'?'risk-medium':'risk-low';
    sidebar.innerHTML = '<div style="text-align:center;padding:16px 0;"><div style="width:56px;height:56px;border-radius:50%;background:linear-gradient(135deg,#1a73e8,#4a90d9);color:#fff;font-size:24px;font-weight:600;display:flex;align-items:center;justify-content:center;margin:0 auto;">'+user.name.charAt(0)+'</div><div style="font-size:15px;font-weight:600;margin-top:8px;">'+user.name+'</div><div style="font-size:11px;color:var(--color-text-muted);">'+user.className+'</div><span class="risk-badge '+lvl+'">'+(user.riskLevel==='高'?'高风险':user.riskLevel==='中'?'中风险':'低风险')+'</span></div><div style="padding:8px 12px;font-size:12px;color:var(--color-text-muted);border-top:1px solid var(--color-border-light);"><div>出勤率: <strong style="color:#0d904f;">'+user.attendance+'%</strong></div><div>作业提交率: <strong style="color:#1a73e8;">'+user.homeworkRate+'%</strong></div><div>实验完成率: <strong style="color:#9334e6;">'+user.labRate+'%</strong></div></div>';
  }
  function renderProfile() {
    tabs.profile.innerHTML = '<h3 style="font-size:16px;font-weight:600;margin-bottom:12px;">学业健康画像</h3><div class="stat-cards" style="grid-template-columns:repeat(3,1fr);margin-bottom:14px;"><div class="stat-card"><div class="stat-card-label">风险等级</div><div class="stat-card-value" style="color:#0d904f;">低风险</div></div><div class="stat-card"><div class="stat-card-label">综合评分</div><div class="stat-card-value" style="color:#1a73e8;">'+user.riskScore+'</div></div><div class="stat-card"><div class="stat-card-label">工单状态</div><div class="stat-card-value" style="font-size:18px;color:#b45309;">待干预</div></div></div><div class="chart-row" style="margin-bottom:14px;"><div class="chart-box"><h4 class="chart-title">出勤率</h4><div style="height:8px;background:#e8eaed;border-radius:4px;margin-top:8px;"><div style="height:100%;width:'+user.attendance+'%;background:#0d904f;border-radius:4px;"></div></div><div style="text-align:center;margin-top:4px;font-size:13px;font-weight:600;">'+user.attendance+'%</div></div><div class="chart-box"><h4 class="chart-title">作业提交率</h4><div style="height:8px;background:#e8eaed;border-radius:4px;margin-top:8px;"><div style="height:100%;width:'+user.homeworkRate+'%;background:#1a73e8;border-radius:4px;"></div></div><div style="text-align:center;margin-top:4px;font-size:13px;font-weight:600;">'+user.homeworkRate+'%</div></div></div><div class="chart-box chart-wide"><h4 class="chart-title">各科成绩雷达图</h4><div id="radarChart" style="height:280px;"></div></div>';
    setTimeout(function(){
      var rd = document.getElementById('radarChart'); if(!rd) return;
      var ch = echarts.init(rd);
      ch.setOption({ radar:{ indicator:[{name:'高数',max:100},{name:'英语',max:100},{name:'编程',max:100},{name:'计算机基础',max:100}], shape:'circle',center:['50%','55%'],radius:'65%' }, series:[{ type:'radar', data:[{ value:[user.grades['高数'],user.grades['英语'],user.grades['编程'],user.grades['计算机基础']], name:user.name, areaStyle:{color:'rgba(26,115,232,0.15)'}, lineStyle:{color:'#1a73e8',width:2}, itemStyle:{color:'#1a73e8'} }] }] });
    },300);
  }
  function renderPlan() {
    var h = '<h3 style="font-size:16px;font-weight:600;margin-bottom:12px;">我的学习计划</h3>';
    learningPlan.forEach(function(wk){
      var done = wk.items.filter(function(i){return i.done;}).length;
      h += '<div class="learning-path-week"><div class="learning-path-week-header">'+wk.title+' <span style="font-size:11px;font-weight:400;color:var(--color-text-muted);">('+done+'/'+wk.items.length+' 已完成)</span></div>';
      wk.items.forEach(function(it,idx){
        h += '<div class="learning-path-item" style="'+(it.done?'opacity:0.6;':'')+'"><span class="learning-path-day">Day '+it.day+'</span><span>'+(it.done?'<s>'+it.task+'</s>':it.task)+'</span><span style="font-size:10px;color:var(--color-text-muted);margin-left:auto;">'+it.resource+'</span><button class="ledger-btn mark-done" data-week="'+wk.week+'" data-idx="'+idx+'" style="margin-left:8px;">'+(it.done?'已完成':'标记完成')+'</button></div>';
      });
      h += '</div>';
    });
    tabs.plan.innerHTML = h;
    tabs.plan.querySelectorAll('.mark-done').forEach(function(b){
      b.addEventListener('click',function(){
        var w = parseInt(this.dataset.week)-1, i = parseInt(this.dataset.idx);
        if(learningPlan[w]&&learningPlan[w].items[i]){ learningPlan[w].items[i].done=!learningPlan[w].items[i].done; renderPlan(); }
      });
    });
  }
  function renderNotice() {
    var unread = notifications.filter(function(n){return !n.read;});
    var h = '<h3 style="font-size:16px;font-weight:600;margin-bottom:4px;">消息通知 <span class="risk-badge risk-high" style="font-size:10px;">'+unread.length+' 条未读</span></h3>';
    notifications.forEach(function(n){
      h += '<div class="learning-path-week" style="'+(n.read?'opacity:0.7;':'border-left:3px solid #1a73e8;')+'"><div class="learning-path-item"><span style="font-size:16px;">'+(n.type==='warning'?'\u26a0':n.type==='task'?'\u{1f4cb}':'📞')+'</span><div style="flex:1;"><strong>'+n.title+'</strong><div style="font-size:11px;color:var(--color-text-muted);">'+n.content+'</div></div><span style="font-size:10px;color:var(--color-text-muted);">'+n.time+'</span></div></div>';
    });
    tabs.notice.innerHTML = h;
  }
  function renderAppeal() {
    tabs.appeal.innerHTML = '<h3 style="font-size:16px;font-weight:600;margin-bottom:12px;">学业困难申报</h3><div class="card" style="padding:16px;"><div class="form-group"><label>申报类型</label><select id="appealType" style="padding:6px 8px;border:1px solid var(--color-border);border-radius:4px;"><option>学业辅导需求</option><option>心理辅导需求</option><option>生活困难求助</option><option>其他</option></select></div><div class="form-group" style="margin-top:10px;"><label>详细描述</label><textarea id="appealDesc" rows="4" style="padding:8px;border:1px solid var(--color-border);border-radius:4px;width:100%;" placeholder="请描述您遇到的困难和需要的帮助..."></textarea></div><div class="form-group" style="margin-top:10px;"><label>联系方式</label><input id="appealContact" style="padding:6px 8px;border:1px solid var(--color-border);border-radius:4px;width:100%;" placeholder="手机号或QQ号..."></div><button class="btn btn-primary" style="margin-top:12px;" id="submitAppealBtn">提交申报</button><div id="appealResult" style="margin-top:10px;display:none;padding:10px;background:#f0fdf4;border-radius:4px;color:#166534;" id="appealResult">申报已提交！工单编号：<strong>AP-'+Date.now().toString(36).toUpperCase()+'</strong></div></div>';
    document.getElementById('submitAppealBtn').addEventListener('click',function(){document.getElementById('appealResult').style.display='';showToast('申报已提交');});
  }
  function switchTab(name) {
    for (var k in tabs) { if(tabs[k]) tabs[k].style.display='none'; }
    if (tabs[name]) tabs[name].style.display='block';
    if (name==='plan') renderPlan();
    if (name==='notice') renderNotice();
    if (name==='appeal') renderAppeal();
  }
  document.querySelectorAll('.nav-item').forEach(function(item){
    item.addEventListener('click',function(){
      document.querySelectorAll('.nav-item').forEach(function(n){n.classList.remove('active');});
      this.classList.add('active');
      switchTab(this.dataset.nav);
    });
  });
    var mmBar=document.getElementById('multiModalBar');if(mmBar)mmBar.style.display='';
  document.getElementById('multiModalToggle').addEventListener('click',function(){mmBar.classList.toggle('open');});
  function callMM(imageDataUrl,prompt,callback){
    fetch('https://dashscope.aliyuncs.com/compatible-mode/v1/chat/completions',{method:'POST',headers:{'Content-Type':'application/json','Authorization':'Bearer sk-d78c8956cb274336a17aa8b6c2088130'},body:JSON.stringify({model:'qwen-vl-plus',messages:[{role:'user',content:[{type:'image_url',image_url:{url:imageDataUrl}},{type:'text',text:prompt}]}]})}).then(function(r){return r.json();}).then(function(d){var c=d.choices&&d.choices[0]&&d.choices[0].message?d.choices[0].message.content:'';callback(typeof c==='string'&&c?c:null);}).catch(function(){callback(null);});
  }
  function pickImg(prompt,resEl,progEl,fillEl,fb){
    var i=document.createElement('input');i.type='file';i.accept='image/*';i.onchange=function(){var f=i.files[0];if(!f)return;var r=new FileReader();r.onload=function(e){var d=e.target.result;if(progEl)progEl.style.display='';if(fillEl)fillEl.style.width='30%';callMM(d,prompt,function(t){if(fillEl)fillEl.style.width='100%';if(t){if(resEl)resEl.innerHTML='<strong>AI结果:</strong><br>'+t.split('\n').join('<br>');showToast('识别完成');}else if(fb)fb();});};r.readAsDataURL(f);};i.click();
  }
  document.getElementById('btnOcrDemo').addEventListener('click',function(){pickImg('请识别这张图片中的文字内容',document.getElementById('ocrResult'),document.getElementById('ocrProgress'),document.getElementById('ocrProgressFill'),function(){document.getElementById('ocrResult').innerHTML='高数第三章课后习题...';});});
  document.getElementById('btnQaDemo').addEventListener('click',function(){pickImg('请识别这张错题图片，给出解题思路',document.getElementById('qaResult'),document.getElementById('qaProgress'),document.getElementById('qaProgressFill'),function(){document.getElementById('qaResult').innerHTML='1.求导 f\u2019(x)...';});});
renderSidebar(); renderProfile();
})();