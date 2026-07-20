// 风险评分插件调度器
var RiskPluginManager = {
  plugins: {},
  activePlugin: localStorage.getItem('riskPluginActive') || 'strict',

  register: function(name, plugin) {
    this.plugins[name] = plugin;
  },
  setActive: function(name) {
    this.activePlugin = name;
    localStorage.setItem('riskPluginActive', name);
  },
  getActive: function() {
    return this.activePlugin;
  },
  score: function(data) {
    var plugin = this.plugins[this.activePlugin];
    return plugin ? plugin.score(data) : this.plugins['weighted'].score(data);
  },
  getNames: function() {
    var names = [];
    for (var k in this.plugins) {
      if (this.plugins.hasOwnProperty(k)) names.push({id: k, name: this.plugins[k].name});
    }
    return names;
  }
};
