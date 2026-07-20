// 严格预警版：任一科目不及格/出勤<80%/作业<70% → 中风险；两项以上 → 高风险
RiskPluginManager.register('strict', {
  description: '任一科目不及格/出勤率<80%/作业提交率<70%即判定中风险；两项及以上异常直接判定高风险。适合严格管控场景。',
  name: '严格预警版',
  score: function(data) {
    var g = data.grades || '';
    var fields = ['高数','英语','编程','计算机基础'];
    var anomalyCount = 0, details = [], factors = [];
    for (var i = 0; i < fields.length; i++) {
      var re = new RegExp(fields[i] + '[^0-9]*(\d+)');
      var m = g.match(re);
      var sc = m ? parseInt(m[1], 10) : 0;
      details.push({ field: fields[i], score: sc });
      if (sc < 60) { anomalyCount++; factors.push('【' + fields[i] + '】不及格'); }
    }
    var attNum = parseInt((data.attendance||'').match(/\d+/)) || 100;
    var hwNum = parseInt((data.homework||'').match(/\d+/)) || 100;
    var labNum = parseInt((data.labReport||'').match(/\d+/)) || 100;
    if (attNum < 80) { anomalyCount++; factors.push('【出勤率】低于80%'); }
    if (hwNum < 70) { anomalyCount++; factors.push('【作业提交率】低于70%'); }
    if (labNum < 70) { anomalyCount++; factors.push('【实验完成率】低于70%'); }
    details.push({ field: '出勤率', score: attNum });
    details.push({ field: '作业提交率', score: hwNum });
    details.push({ field: '实验完成率', score: labNum });
    var level = anomalyCount >= 2 ? '高' : anomalyCount >= 1 ? '中' : '低';
    return {
      score: Math.max(0, 100 - anomalyCount * 25), level: level,
      color: level === '高' ? '#d93025' : level === '中' ? '#e37400' : '#0d904f',
      details: details, factors: factors
    };
  }
});
