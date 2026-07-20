// 基础宽松版：仅对不及格科目扣分，缺失数据不扣分
RiskPluginManager.register('basic', {
  description: '仅对不及格科目（<60分）扣分，缺失数据项不扣分。适合快速筛查严重学业问题的学生。',
  name: '基础宽松版',
  score: function(data) {
    var g = data.grades || '';
    var fields = ['高数','英语','编程','计算机基础'];
    var total = 0, count = 0, details = [];
    var riskCount = 0;
    for (var i = 0; i < fields.length; i++) {
      var re = new RegExp(fields[i] + '[^0-9]*(\d+)');
      var m = g.match(re);
      var sc = m ? parseInt(m[1], 10) : -1;
      if (sc >= 0) {
        total += sc; count++;
        details.push({ field: fields[i], score: sc, penalty: sc < 60 ? (60 - sc) : 0 });
        if (sc < 60) riskCount++;
      }
    }
    var avg = count > 0 ? Math.round(total / count) : 100;
    var level;
    if (riskCount >= 2) level = '高';
    else if (riskCount >= 1) level = '中';
    else level = '低';
    return {
      score: avg, level: level,
      color: level === '高' ? '#d93025' : level === '中' ? '#e37400' : '#0d904f',
      details: details,
      factors: riskCount > 0 ? ['基础宽松版检测到 ' + riskCount + ' 门不及格科目'] : []
    };
  }
});
