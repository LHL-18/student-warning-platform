// 加权综合版（默认）：高数/编程权重1.2，英语/计算机基础1.0，出勤/作业/实验按比例
RiskPluginManager.register('weighted', {
  description: '高数/编程权重1.2倍，英语/计算机基础权重1.0倍。出勤率、作业提交率、实验完成率按百分比折算计入总分。缺失项按0分计入。默认启用。',
  name: '加权综合版',
  score: function(data) {
    var g = data.grades || '';
    var fields = [{name:'高数',w:1.2},{name:'英语',w:1.0},{name:'编程',w:1.2},{name:'计算机基础',w:1.0}];
    var wTotal = 0, wSum = 0, details = [];
    var factors = [];
    for (var i = 0; i < fields.length; i++) {
      var re = new RegExp(fields[i].name + '[^0-9]*(\d+)');
      var m = g.match(re);
      var sc = m ? parseInt(m[1], 10) : 0;
      wTotal += fields[i].w;
      wSum += sc * fields[i].w;
      details.push({ field: fields[i].name, score: sc, weight: fields[i].w, weighted: Math.round(sc * fields[i].w) });
      if (sc < 60) factors.push('【' + fields[i].name + '】不及格(' + sc + '分)');
    }
    var cAvg = wTotal > 0 ? Math.round(wSum / wTotal) : 60;
    // Extract numeric attendance/homework/lab from text
    var attText = data.attendance || '';
    var hwText = data.homework || '';
    var labText = data.labReport || '';
    var attNum = parseInt(attText.match(/\d+/)) || 100;
    var hwNum = parseInt(hwText.match(/\d+/)) || 100;
    var labNum = parseInt(labText.match(/\d+/)) || 100;
    attNum = Math.min(100, Math.max(0, attNum));
    hwNum = Math.min(100, Math.max(0, hwNum));
    labNum = Math.min(100, Math.max(0, labNum));
    if (attNum < 70) factors.push('【出勤率】低于70%(' + attNum + '%)');
    if (hwNum < 70) factors.push('【作业提交率】低于70%(' + hwNum + '%)');
    if (labNum < 70) factors.push('【实验完成率】低于70%(' + labNum + '%)');
    details.push({ field: '出勤率', score: attNum, weight: 0.25 });
    details.push({ field: '作业提交率', score: hwNum, weight: 0.15 });
    details.push({ field: '实验完成率', score: labNum, weight: 0.1 });
    var ts = Math.round(cAvg * 0.5 + attNum * 0.25 + hwNum * 0.15 + labNum * 0.1);
    var level = ts >= 80 ? '低' : ts >= 40 ? '中' : '高';
    return {
      score: ts, level: level,
      color: level === '高' ? '#d93025' : level === '中' ? '#e37400' : '#0d904f',
      details: details, factors: factors
    };
  }
});
