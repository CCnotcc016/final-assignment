// 心语 · PHQ-4 心理自评（仅作筛查参考，不构成诊断）
(function () {
  var form = document.getElementById('phq4-form');
  if (!form) return;

  var resultBox = document.getElementById('phq4-result');
  var labels = ['完全正常范围', '轻度困扰', '中度困扰', '重度困扰'];

  function collect() {
    var scores = [];
    for (var i = 1; i <= 4; i++) {
      var checked = form.querySelector('input[name="q' + i + '"]:checked');
      if (!checked) return null;
      scores.push(Number(checked.value));
    }
    return scores;
  }

  function describe(total) {
    if (total <= 2) return 0;
    if (total <= 5) return 1;
    if (total <= 8) return 2;
    return 3;
  }

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var scores = collect();
    if (!scores) {
      resultBox.className = 'result show';
      resultBox.innerHTML = '<div class="score-line"><span class="score-label">还有题目没有选择</span></div>' +
        '<p>请根据最近两周的真实感受，完成全部 4 道题后再查看结果。</p>';
      return;
    }

    var total = scores.reduce(function (a, b) { return a + b; }, 0);
    var depression = scores[0] + scores[1];
    var anxiety = scores[2] + scores[3];
    var level = describe(total);

    var advice = '';
    if (level === 0) {
      advice = '目前的情绪状态整体平稳。继续保持规律的作息和适合自己的放松方式，也可以把每天的心情记录下来，方便日后回顾。';
    } else if (level === 1) {
      advice = '近期可能有一些轻度困扰。试着给自己留一点休息时间，和信任的人聊聊，或使用情绪急救包里的呼吸与着陆练习。';
    } else if (level === 2) {
      advice = '近期困扰较为明显，已经影响到日常感受。建议主动联系学校心理中心或专业心理咨询人员，不必一个人扛着。';
    } else {
      advice = '近期困扰程度较重。请尽快联系专业心理服务人员或医生；如果你有伤害自己的想法，请立即寻求身边人的陪伴并拨打心理援助热线 12356。';
    }

    var sub = '其中，情绪低落相关条目（前 2 题）合计 ' + depression + ' 分，焦虑担忧相关条目（后 2 题）合计 ' + anxiety + ' 分' +
      (depression >= 3 || anxiety >= 3 ? '，建议对相应方面多加留意。' : '。');

    resultBox.className = 'result show';
    resultBox.innerHTML =
      '<div class="score-line"><span class="score-num">' + total + '</span>' +
      '<span class="score-label">/ 12 · ' + labels[level] + '</span></div>' +
      '<p>' + advice + '</p>' +
      '<p class="result-tip">' + sub + ' 本结果仅供自我了解与筛查参考，不构成任何医学诊断或用药建议。</p>';
  });

  form.addEventListener('reset', function () {
    resultBox.className = 'result';
    resultBox.innerHTML = '';
  });
})();

// 文字逐词渐入：进入视口时浮现，离开后复位
(function () {
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduce || !('IntersectionObserver' in window)) return;

  var SKIP = { PRE: 1, CODE: 1, SCRIPT: 1, STYLE: 1, TEXTAREA: 1 };
  var TOKEN = /[\u3040-\u30ff\u4e00-\u9fff\uac00-\ud7af\u3000-\u303f\uff00-\uffef]|[^\s\u3040-\u30ff\u4e00-\u9fff\uac00-\ud7af\u3000-\u303f\uff00-\uffef]+|\s+/g;

  // 逐字/逐词包裹，保留空格与 <br> 等原有结构
  function wrap(root) {
    var walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
      acceptNode: function (node) {
        for (var p = node.parentNode; p && p !== root; p = p.parentNode) {
          if (SKIP[p.nodeName]) return NodeFilter.FILTER_REJECT;
          if (p.classList && p.classList.contains('rv-w')) return NodeFilter.FILTER_REJECT;
        }
        return node.nodeValue.trim() ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_REJECT;
      }
    });
    var nodes = [];
    while (walker.nextNode()) nodes.push(walker.currentNode);
    var i = 0;
    nodes.forEach(function (node) {
      var frag = document.createDocumentFragment();
      (node.nodeValue.match(TOKEN) || []).forEach(function (tok) {
        if (/^\s+$/.test(tok)) {
          frag.appendChild(document.createTextNode(tok));
        } else {
          var span = document.createElement('span');
          span.className = 'rv-w';
          span.style.setProperty('--i', i++);
          span.textContent = tok;
          frag.appendChild(span);
        }
      });
      node.parentNode.replaceChild(frag, node);
    });
  }

  // 标题逐字浮现，进入页面即播放
  document.querySelectorAll('main h1').forEach(function (h1) {
    h1.classList.add('reveal');
    wrap(h1);
    requestAnimationFrame(function () {
      requestAnimationFrame(function () { h1.classList.add('in'); });
    });
  });

  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      entry.target.classList.toggle('in', entry.isIntersecting);
    });
  }, { threshold: 0.15 });

  function bind(el) {
    if (el.classList.contains('reveal')) return;
    el.classList.add('reveal');
    wrap(el);
    io.observe(el);
  }

  var selector = [
    'main h2', 'main h3', 'main h4',
    'main p', 'main li', 'main figcaption',
    'main .num', 'main .eyebrow', 'main .split-tag', 'main .card-link',
    'main .role-sub', 'main .table-note', 'main .sample',
    'main .stat strong', 'main .stat span'
  ].join(',');
  document.querySelectorAll(selector).forEach(bind);

  // 问答标题是 flex 容器，先把文字收进一个 wrapper 再逐词拆分
  document.querySelectorAll('main summary').forEach(function (summary) {
    if (summary.classList.contains('reveal')) return;
    var line = document.createElement('span');
    line.className = 'rv-line';
    while (summary.firstChild) line.appendChild(summary.firstChild);
    summary.appendChild(line);
    summary.classList.add('reveal');
    wrap(line);
    io.observe(summary);
  });
})();
