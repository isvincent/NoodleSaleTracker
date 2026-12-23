/* \u53F0\u7063\u6CE1\u9EB5\u7279\u50F9\u8FFD\u8E64\u5668\uFF08\u975C\u614B PWA \u7248\uFF09
   \u8CC7\u6599\uFF1A\u512A\u5148\u8B80 data/deals.json\uFF08\u53EF\u624B\u52D5\u66F4\u65B0\uFF09\uFF0C\u5931\u6557\u6642\u7528\u6253\u5305\u7576\u4E0B\u7684\u5167\u5D4C\u5FEB\u7167\u3002
   \u6536\u85CF\u8207\u76EE\u6A19\u50F9\u5B58\u5728 localStorage\uFF0C\u4E0D\u6703\u4E0A\u50B3\u3002 */
(function () {
  "use strict";
  var SNAPSHOT = {
  "name": "台灣泡麵特價追蹤器",
  "generatedAt": "2026-12-23T13:56:17.744Z",
  "timezone": "Asia/Taipei",
  "note": "資料快照：來自五家公開優惠資訊與新聞整理，實際售價與庫存以門市公告為準。更新方式：重新從 Muse Space 下載上傳包，或手動編輯本檔 deals 陣列。",
  "deals": [
    {
      "id": 1,
      "store": "7-ELEVEN",
      "product": "農心辛香菇杯麵",
      "brand": "農心",
      "promo": "買1送1",
      "originalPrice": null,
      "unitPrice": 25,
      "packCount": 1,
      "startDate": "2026-12-25",
      "endDate": "2026-12-27",
      "sourceUrl": "https://www.ettoday.net/news/20261223/3293458.htm",
      "sourceName": "www.ettoday.net"
    },
    {
      "id": 3,
      "store": "萊爾富",
      "product": "農心辛拉麵辣白醬風味",
      "brand": "農心",
      "promo": "買1送1（平均33元）",
      "originalPrice": null,
      "unitPrice": 33,
      "packCount": 1,
      "startDate": "2026-12-23",
      "endDate": "2026-12-27",
      "sourceUrl": "https://www.nownews.com/news/6903079",
      "sourceName": "www.nownews.com"
    },
    {
      "id": 2,
      "store": "萊爾富",
      "product": "農心辛炒麵起司風味",
      "brand": "農心",
      "promo": "買1送1（平均38元）",
      "originalPrice": null,
      "unitPrice": 38,
      "packCount": 1,
      "startDate": "2026-12-23",
      "endDate": "2026-12-27",
      "sourceUrl": "https://www.nownews.com/news/6903079",
      "sourceName": "www.nownews.com"
    },
    {
      "id": 4,
      "store": "全聯",
      "product": "麵大師蔥油雞汁乾麵",
      "brand": "麵大師",
      "promo": "買1送1（原價55元，平均28元）",
      "originalPrice": 55,
      "unitPrice": 28,
      "packCount": 1,
      "startDate": "2026-12-18",
      "endDate": "2026-12-30",
      "sourceUrl": "https://supertaste.tvbs.com.tw/food/363047",
      "sourceName": "supertaste.tvbs.com.tw"
    },
    {
      "id": 5,
      "store": "全聯",
      "product": "麵大師私房炸醬乾麵",
      "brand": "麵大師",
      "promo": "買1送1（原價55元，平均28元）",
      "originalPrice": 55,
      "unitPrice": 28,
      "packCount": 1,
      "startDate": "2026-12-18",
      "endDate": "2026-12-30",
      "sourceUrl": "https://supertaste.tvbs.com.tw/food/363047",
      "sourceName": "supertaste.tvbs.com.tw"
    },
    {
      "id": 6,
      "store": "全聯",
      "product": "麵大師醬香小醋乾麵",
      "brand": "麵大師",
      "promo": "買1送1（原價55元，平均28元）",
      "originalPrice": 55,
      "unitPrice": 28,
      "packCount": 1,
      "startDate": "2026-12-18",
      "endDate": "2026-12-30",
      "sourceUrl": "https://supertaste.tvbs.com.tw/food/363047",
      "sourceName": "supertaste.tvbs.com.tw"
    },
    {
      "id": 7,
      "store": "全家",
      "product": "農心安城湯麵",
      "brand": "農心",
      "promo": "第2件6折",
      "originalPrice": null,
      "unitPrice": null,
      "packCount": 1,
      "startDate": "2026-11-25",
      "endDate": "2027-01-05",
      "sourceUrl": "https://www.dcard.tw/f/cvs/p/262577017",
      "sourceName": "www.dcard.tw"
    }
  ]
};
  var STORES = ["7-ELEVEN", "\u5168\u5BB6", "\u840A\u723E\u5BCC", "OKmart", "\u5168\u806F"];
  var STORE_COLOR = {
    "7-ELEVEN": "#f26d21",
    "\u5168\u5BB6": "#00a650",
    "\u840A\u723E\u5BCC": "#0057a8",
    "OKmart": "#e60012",
    "\u5168\u806F": "#a6195e"
  };
  var WATCH_KEY = "noodle-radar-watches-v1";

  var state = {
    deals: [],
    generatedAt: null,
    store: "\u5168\u90E8",
    search: "",
    sort: "ending",
    onlyWatched: false,
    showEnded: false,
    watches: loadWatches()
  };

  function loadWatches() {
    try {
      var raw = localStorage.getItem(WATCH_KEY);
      var arr = raw ? JSON.parse(raw) : [];
      return Array.isArray(arr) ? arr.filter(function (w) { return w && w.keyword; }) : [];
    } catch (e) { return []; }
  }
  function saveWatches() {
    try { localStorage.setItem(WATCH_KEY, JSON.stringify(state.watches)); } catch (e) {}
  }

  function todayTaipei() {
    return new Intl.DateTimeFormat("en-CA", {
      timeZone: "Asia/Taipei", year: "numeric", month: "2-digit", day: "2-digit"
    }).format(new Date());
  }
  function daysBetween(from, to) {
    return Math.round((Date.parse(to + "T00:00:00+08:00") - Date.parse(from + "T00:00:00+08:00")) / 86400000);
  }
  function fmtDate(d) {
    var p = String(d).split("-");
    return Number(p[1]) + "/" + Number(p[2]);
  }
  function fmtPrice(v) { return Number.isInteger(v) ? String(v) : v.toFixed(1); }
  function esc(s) {
    return String(s == null ? "" : s)
      .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;").replace(/'/g, "&#39;");
  }
  function safeUrl(url) {
    return /^https?:\/\//i.test(String(url || "")) ? String(url) : "#";
  }
  function displayPromo(promo) {
    return String(promo).replace(/\uFF08[^\uFF09]*\uFF09/g, "").trim() || String(promo);
  }
  function countdown(deal, today) {
    if (deal.startDate && deal.startDate > today) {
      return { label: fmtDate(deal.startDate) + " \u958B\u8DD1", urgent: false, ended: false };
    }
    var left = daysBetween(today, deal.endDate);
    if (left < 0) return { label: "\u5DF2\u7D50\u675F", urgent: false, ended: true };
    if (left === 0) return { label: "\u4ECA\u5929\u6700\u5F8C\u4E00\u5929\uFF01", urgent: true, ended: false };
    if (left === 1) return { label: "\u660E\u5929\u7D50\u675F", urgent: true, ended: false };
    return { label: "\u5269 " + left + " \u5929", urgent: left <= 3, ended: false };
  }
  function norm(s) { return String(s).replace(/[\s\u3000\u30FB\u00B7\-\u2014_]/g, "").toLowerCase(); }
  var KNOWN_BRANDS = ["\u8FB2\u5FC3", "\u7D71\u4E00", "\u7DAD\u529B", "\u5473\u4E39", "\u5473\u738B", "\u53F0\u9152", "\u4E09\u990A", "\u516B\u9053", "paldo", "nongshim", "samyang"];
  function canonical(product, brand) {
    var s = norm(product).replace(/^(\u97D3\u570B|\u65E5\u672C|\u6CF0\u570B|\u9032\u53E3|\u53F0\u7063)+/, "");
    function strip(prefix) {
      if (prefix && s.indexOf(prefix) === 0 && s.length > prefix.length + 1) {
        s = s.slice(prefix.length);
        return true;
      }
      return false;
    }
    if (brand) strip(norm(brand));
    for (var i = 0; i < KNOWN_BRANDS.length; i++) { if (strip(KNOWN_BRANDS[i])) break; }
    s = s.replace(/^(\u97D3\u570B|\u65E5\u672C|\u9032\u53E3)+/, "");
    s = s.replace(/(\u98A8\u5473|\u53E3\u5473)/g, "");
    s = s.replace(/(\u6CE1\u9EB5|\u901F\u98DF\u9EB5|\u5373\u98DF\u9EB5)$/, "");
    return s;
  }
  function similarity(a, b) {
    if (a === b) return 1;
    if (a.length < 2 || b.length < 2) return 0;
    function grams(s) {
      var set = {};
      for (var i = 0; i < s.length - 1; i++) set[s.slice(i, i + 2)] = true;
      return set;
    }
    var ga = grams(a), gb = grams(b), common = 0, sizeA = 0, sizeB = 0, k;
    for (k in ga) { sizeA++; if (gb[k]) common++; }
    for (k in gb) sizeB++;
    return (2 * common) / (sizeA + sizeB);
  }
  function sameProduct(a, b) {
    var ca = canonical(a.product, a.brand), cb = canonical(b.product, b.brand);
    if (!ca || !cb) return false;
    if (ca === cb) return true;
    var cupA = /\u676F|\u7897/.test(ca), cupB = /\u676F|\u7897/.test(cb);
    var bagA = /\u888B|\u5165\u88DD/.test(ca), bagB = /\u888B|\u5165\u88DD/.test(cb);
    if ((cupA && bagB) || (bagA && cupB)) return false;
    if (Math.min(ca.length, cb.length) >= 4 && (ca.indexOf(cb) >= 0 || cb.indexOf(ca) >= 0)) return true;
    return similarity(ca, cb) >= 0.72;
  }
  function watchMatches(watch, deal) {
    var k = norm(watch.keyword);
    if (!k) return false;
    if (norm(deal.product).indexOf(k) >= 0 || norm(deal.brand || "").indexOf(k) >= 0) return true;
    var ck = canonical(watch.keyword), cp = canonical(deal.product, deal.brand);
    if (ck.length < 2 || !cp) return false;
    return cp.indexOf(ck) >= 0 || ck.indexOf(cp) >= 0 || similarity(ck, cp) >= 0.72;
  }
  function promoDiscount(promo) {
    var p = String(promo).replace(/[\s\u3000]/g, "");
    var cn = { "\u4E00": 1, "\u4E8C": 2, "\u5169": 2, "\u4E09": 3, "\u56DB": 4, "\u4E94": 5 };
    function num(s) { return cn[s] != null ? cn[s] : Number(s); }
    var bogo = p.match(/\u8CB7(\d+|\u4E00|\u4E8C|\u5169|\u4E09|\u56DB|\u4E94)\u9001(\d+|\u4E00|\u4E8C|\u4E09|\u56DB|\u4E94)/);
    if (bogo) {
      var n = num(bogo[1]), m = num(bogo[2]);
      if (n > 0 && m > 0) return Math.round((m / (n + m)) * 100);
    }
    var secondOff = p.match(/\u7B2C[2\u4E8C]\u4EF6(\d+(?:\.\d+)?)\u6298/);
    if (secondOff) return Math.round(((1 - Number(secondOff[1]) / 10) / 2) * 100);
    if (/\u7B2C[2\u4E8C]\u4EF6\u534A\u50F9/.test(p)) return 25;
    if (/\u7B2C[2\u4E8C]\u4EF6\u514D\u8CBB/.test(p)) return 50;
    var off = p.match(/(\d+(?:\.\d+)?)\u6298/);
    if (off && p.indexOf("\u7B2C") < 0) return Math.round((1 - Number(off[1]) / 10) * 100);
    return null;
  }

  function activeDeals(today) {
    return state.deals.filter(function (d) { return d.endDate >= today; });
  }
  function cheapestIds(active) {
    var priced = active.filter(function (d) { return d.unitPrice != null; });
    var parent = priced.map(function (_, i) { return i; });
    function find(x) { while (parent[x] !== x) x = parent[x]; return x; }
    for (var i = 0; i < priced.length; i++) {
      for (var j = i + 1; j < priced.length; j++) {
        if (sameProduct(priced[i], priced[j])) parent[find(i)] = find(j);
      }
    }
    var groups = {};
    priced.forEach(function (d, idx) {
      var root = find(idx);
      (groups[root] = groups[root] || []).push(d);
    });
    var ids = {};
    Object.keys(groups).forEach(function (root) {
      var group = groups[root];
      var stores = {};
      group.forEach(function (g) { stores[g.store] = true; });
      if (Object.keys(stores).length < 2) return;
      var min = Math.min.apply(null, group.map(function (g) { return g.unitPrice; }));
      group.forEach(function (g) { if (g.unitPrice === min) ids[g.id] = true; });
    });
    return ids;
  }

  var els = {};
  ["updatedLine", "heroCard", "storeChips", "searchInput", "sortSelect", "onlyWatched",
   "showEnded", "dealGrid", "addWatchForm", "watchKeyword", "watchTarget", "watchNotice",
   "watchList", "installBtn", "netBadge"].forEach(function (id) {
    els[id] = document.getElementById(id);
  });

  function render() {
    var today = todayTaipei();
    var active = activeDeals(today);
    renderUpdated(active.length);
    renderHero(active, today);
    renderChips(active);
    renderGrid(active, today);
    renderWatches(active);
  }

  function renderUpdated(activeCount) {
    var when = "";
    if (state.generatedAt) {
      var d = new Date(state.generatedAt);
      if (!isNaN(d.getTime())) {
        when = "\u8CC7\u6599\u5FEB\u7167\uFF1A" + d.toLocaleString("zh-TW", { timeZone: "Asia/Taipei", hour12: false }) + "\u30FB";
      }
    }
    els.updatedLine.textContent = when + "\u76EE\u524D " + activeCount + " \u7B46\u9032\u884C\u4E2D\u512A\u60E0\uFF08\u4E94\u5BB6\uFF1A7-ELEVEN\uFF0F\u5168\u5BB6\uFF0F\u840A\u723E\u5BCC\uFF0FOKmart\uFF0F\u5168\u806F\uFF09";
  }

  function renderHero(active, today) {
    var priced = active.filter(function (d) {
      return d.unitPrice != null && (!d.startDate || d.startDate <= today);
    }).sort(function (a, b) { return a.unitPrice - b.unitPrice; });
    var hero = priced[0];
    if (!hero) {
      els.heroCard.innerHTML =
        '<div class="empty-hero"><p class="emoji" aria-hidden="true">\u{1f365}</p>' +
        "<p><strong>\u76EE\u524D\u9084\u6C92\u6709\u9032\u884C\u4E2D\u7684\u6CE1\u9EB5\u7279\u50F9</strong></p>" +
        '<p class="dim">\u8CC7\u6599\u5FEB\u7167\u53EF\u80FD\u5DF2\u904E\u671F\uFF0C\u66F4\u65B0 data/deals.json \u6216\u91CD\u65B0\u4E0B\u8F09\u4E0A\u50B3\u5305\u5373\u53EF\u3002</p></div>';
      return;
    }
    var cd = countdown(hero, today);
    els.heroCard.innerHTML =
      '<div class="hero-card"><div class="hero-badge" aria-hidden="true">\u4ECA\u65E5\u6700\u6BBA</div>' +
      '<p class="hero-meta">' + esc(hero.store) + "\u30FB" + esc(displayPromo(hero.promo)) + "\u30FB" + esc(cd.label) + "</p>" +
      '<p class="hero-product">' + esc(hero.product) + "</p>" +
      '<p class="hero-price"><span>\u6BCF\u5305\u53EA\u8981</span><span class="big">' + fmtPrice(hero.unitPrice) + "</span><span>\u5143</span>" +
      (hero.originalPrice != null ? '<span class="orig">\u539F\u50F9 ' + fmtPrice(hero.originalPrice) + "</span>" : "") +
      "</p></div>";
  }

  function renderChips(active) {
    var counts = {};
    active.forEach(function (d) { counts[d.store] = (counts[d.store] || 0) + 1; });
    var html = "";
    ["\u5168\u90E8"].concat(STORES).forEach(function (s) {
      var pressed = state.store === s ? "true" : "false";
      html += '<button type="button" class="chip" data-store="' + esc(s) + '" aria-pressed="' + pressed + '">';
      if (s !== "\u5168\u90E8") html += '<span class="dot" style="background:' + STORE_COLOR[s] + '" aria-hidden="true"></span>';
      html += esc(s);
      if (s !== "\u5168\u90E8" && counts[s]) html += '<span class="count">' + counts[s] + "</span>";
      html += "</button>";
    });
    els.storeChips.innerHTML = html;
  }

  function visibleDeals(active) {
    var list = state.showEnded ? state.deals.slice() : active.slice();
    if (state.store !== "\u5168\u90E8") {
      list = list.filter(function (d) { return d.store === state.store; });
    }
    var q = norm(state.search.trim());
    if (q) {
      list = list.filter(function (d) {
        return norm(d.product).indexOf(q) >= 0 ||
          norm(d.brand || "").indexOf(q) >= 0 ||
          norm(d.promo).indexOf(q) >= 0;
      });
    }
    if (state.onlyWatched) {
      list = list.filter(function (d) {
        return state.watches.some(function (w) { return watchMatches(w, d); });
      });
    }
    function discount(d) {
      return d.originalPrice && d.unitPrice ? 1 - d.unitPrice / d.originalPrice : -1;
    }
    list.sort(function (a, b) {
      if (state.sort === "price") return (a.unitPrice == null ? 9999 : a.unitPrice) - (b.unitPrice == null ? 9999 : b.unitPrice);
      if (state.sort === "discount") return discount(b) - discount(a);
      if (a.endDate !== b.endDate) return a.endDate < b.endDate ? -1 : 1;
      return (a.unitPrice == null ? 9999 : a.unitPrice) - (b.unitPrice == null ? 9999 : b.unitPrice);
    });
    return list;
  }

  function renderGrid(active, today) {
    var list = visibleDeals(active);
    if (list.length === 0) {
      els.dealGrid.innerHTML = '<p class="empty-list">' +
        (active.length === 0
          ? "\u4E94\u5BB6\u76EE\u524D\u6C92\u6709\u9032\u884C\u4E2D\u7684\u6CE1\u9EB5\u7279\u50F9\uFF08\u6216\u5FEB\u7167\u5DF2\u904E\u671F\uFF09\uFF0C\u66F4\u65B0 data/deals.json \u5F8C\u518D\u4F86\u770B\u770B\u3002"
          : "\u9019\u500B\u7BE9\u9078\u4E0B\u6C92\u6709\u512A\u60E0\uFF0C\u63DB\u500B\u901A\u8DEF\u6216\u95DC\u9375\u5B57\u8A66\u8A66\u3002") + "</p>";
      return;
    }
    var cheap = cheapestIds(active);
    els.dealGrid.innerHTML = list.map(function (deal) {
      var cd = countdown(deal, today);
      var exactDiscount = deal.originalPrice && deal.unitPrice
        ? Math.round((1 - deal.unitPrice / deal.originalPrice) * 100) : null;
      var discount = exactDiscount != null ? exactDiscount : promoDiscount(deal.promo);
      var approx = exactDiscount == null && discount != null;
      var matched = null;
      state.watches.forEach(function (w) {
        if (!matched && (w.keyword === deal.product || watchMatches(w, deal))) matched = w;
      });
      var targetHit = state.watches.some(function (w) {
        return watchMatches(w, deal) && w.targetPrice != null &&
          deal.unitPrice != null && deal.unitPrice <= w.targetPrice;
      });
      var html = '<article class="card' + (cd.ended ? " ended" : "") + '">';
      html += '<div class="card-top"><span class="store-badge" style="background:' +
        (STORE_COLOR[deal.store] || "#666") + '">' + esc(deal.store) + "</span>";
      html += '<span class="countdown' + (cd.urgent ? " urgent" : "") + '">' + esc(cd.label) + "</span>";
      html += '<button type="button" class="heart" data-heart="' + esc(deal.product) + '" aria-pressed="' +
        (matched ? "true" : "false") + '" aria-label="' +
        (matched ? "\u53D6\u6D88\u6536\u85CF " : "\u6536\u85CF ") + esc(deal.product) + '">' + (matched ? "\u2764\uFE0F" : "\u{1f90d}") + "</button></div>";
      html += '<p class="product">' + esc(deal.product) + "</p>";
      html += '<div class="badges"><span class="promo">' + esc(displayPromo(deal.promo)) + "</span>";
      if (cheap[deal.id]) html += '<span class="tag tag-cheapest">\u{1f3c6} \u8DE8\u5E97\u6700\u4FBF\u5B9C</span>';
      if (targetHit) html += '<span class="tag tag-target">\u{1f3af} \u5DF2\u9054\u76EE\u6A19\u50F9</span>';
      if (discount != null && discount > 0) {
        html += '<span class="discount">' + (approx ? "\u7D04\u7701 " : "\u7701 ") + discount + "%</span>";
      }
      html += "</div>";
      html += '<div class="price-row">';
      if (deal.unitPrice != null) {
        html += '<span class="per">\u6BCF\u5305</span><span class="price">' + fmtPrice(deal.unitPrice) +
          '</span><span class="unit">\u5143</span>';
      } else {
        html += '<span class="unpriced">\u55AE\u5305\u50F9\u672A\u516C\u5E03' +
          (discount != null && discount > 0 ? "\uFF0C" + esc(displayPromo(deal.promo)) + "\u7D04\u7701 " + discount + "%" : "\uFF0C\u770B\u512A\u60E0\u65B9\u5F0F") +
          "</span>";
      }
      if (deal.originalPrice != null) {
        html += '<span class="orig">\u539F\u50F9 ' + fmtPrice(deal.originalPrice) + "</span>";
      }
      if (deal.packCount != null && deal.packCount > 1) {
        html += '<span class="pack">' + deal.packCount + " \u5165\u88DD</span>";
      }
      html += "</div>";
      html += '<p class="card-meta">' +
        (deal.startDate ? fmtDate(deal.startDate) + " \u2013 " : "\u5373\u65E5\u8D77 \u2013 ") + fmtDate(deal.endDate) + " \u6B62\u30FB" +
        '<a href="' + esc(safeUrl(deal.sourceUrl)) + '" target="_blank" rel="noreferrer" aria-label="\u67E5\u770B ' +
        esc(deal.product) + ' \u7684\u512A\u60E0\u4F86\u6E90">\u4F86\u6E90' + (deal.sourceName ? "\uFF1A" + esc(deal.sourceName) : "") + "</a></p>";
      html += "</article>";
      return html;
    }).join("");
  }

  function renderWatches(active) {
    if (state.watches.length === 0) {
      els.watchList.innerHTML = '<li class="empty-list">\u9084\u6C92\u6709\u8FFD\u8E64\u4EFB\u4F55\u6CE1\u9EB5\u2014\u2014\u5728\u4E0A\u9762\u8F38\u5165\u4E00\u6B3E\uFF0C\u6216\u9EDE\u512A\u60E0\u5361\u7684 \u{1f90d} \u6536\u85CF\u3002</li>';
      return;
    }
    els.watchList.innerHTML = state.watches.map(function (w, idx) {
      var matched = active.filter(function (d) { return watchMatches(w, d); });
      var priced = matched.filter(function (d) { return d.unitPrice != null; })
        .sort(function (a, b) { return a.unitPrice - b.unitPrice; });
      var best = priced[0];
      var status;
      if (best) {
        status = "\u76EE\u524D\u6700\u4F4E\uFF1A" + best.store + " " + best.product + " \u6BCF\u5305 " + fmtPrice(best.unitPrice) +
          " \u5143\uFF08" + displayPromo(best.promo) + "\uFF0C\u5230 " + fmtDate(best.endDate) + "\uFF09";
        if (w.targetPrice != null && best.unitPrice <= w.targetPrice) status += " \u{1f3af} \u5DF2\u9054\u76EE\u6A19\u50F9\uFF0C\u5FEB\u885D\uFF01";
      } else if (matched[0]) {
        status = "\u76EE\u524D\u6709\u7279\u50F9\uFF1A" + matched[0].store + " " + matched[0].product + "\uFF08" +
          displayPromo(matched[0].promo) + "\uFF0C\u55AE\u5305\u50F9\u672A\u516C\u5E03\uFF0C\u5230 " + fmtDate(matched[0].endDate) + "\uFF09";
      } else {
        status = "\u76EE\u524D\u4E94\u5BB6\u6C92\u6709\u9019\u6B3E\u7684\u7279\u50F9\uFF0C\u96F7\u9054\u6703\u7E7C\u7E8C\u76EF\u8457\uFF08\u66F4\u65B0\u8CC7\u6599\u5F8C\u81EA\u52D5\u6BD4\u5C0D\uFF09\u3002";
      }
      return '<li class="watch-item"><div class="watch-head"><p class="kw">' + esc(w.keyword) + "</p>" +
        '<button type="button" class="remove-btn" data-remove-watch="' + idx + '" aria-label="\u79FB\u9664\u8FFD\u8E64 ' +
        esc(w.keyword) + '">\u79FB\u9664</button></div>' +
        '<p class="watch-status">' + esc(status) + "</p>" +
        '<form class="watch-target-form" data-target-form="' + idx + '">' +
        "<label>\u76EE\u6A19\u50F9\uFF08\u6BCF\u5305\uFF09 " +
        '<input type="number" min="1" max="500" step="0.5" inputmode="decimal" aria-label="' +
        esc(w.keyword) + ' \u76EE\u6A19\u50F9" placeholder="\u4F8B\u5982 25" value="' +
        (w.targetPrice != null ? w.targetPrice : "") + '" /> \u5143</label>' +
        '<button type="submit" class="btn btn-dark">\u5132\u5B58</button></form></li>';
    }).join("");
  }

  function setNotice(text, kind) {
    els.watchNotice.textContent = text;
    els.watchNotice.className = "notice " + (kind || "");
  }

  // \u4E8B\u4EF6
  els.storeChips.addEventListener("click", function (e) {
    var btn = e.target.closest("[data-store]");
    if (!btn) return;
    state.store = btn.getAttribute("data-store");
    render();
  });
  els.searchInput.addEventListener("input", function () {
    state.search = els.searchInput.value;
    render();
  });
  els.sortSelect.addEventListener("change", function () {
    state.sort = els.sortSelect.value;
    render();
  });
  els.onlyWatched.addEventListener("change", function () {
    state.onlyWatched = els.onlyWatched.checked;
    render();
  });
  els.showEnded.addEventListener("change", function () {
    state.showEnded = els.showEnded.checked;
    render();
  });
  els.dealGrid.addEventListener("click", function (e) {
    var btn = e.target.closest("[data-heart]");
    if (!btn) return;
    var product = btn.getAttribute("data-heart");
    var deal = state.deals.filter(function (d) { return d.product === product; })[0];
    var idx = -1;
    state.watches.forEach(function (w, i) {
      if (idx < 0 && (w.keyword === product || (deal && watchMatches(w, deal)))) idx = i;
    });
    if (idx >= 0) state.watches.splice(idx, 1);
    else state.watches.unshift({ keyword: product, targetPrice: null });
    saveWatches();
    render();
  });
  els.addWatchForm.addEventListener("submit", function (e) {
    e.preventDefault();
    var kw = els.watchKeyword.value.trim();
    if (!kw) { setNotice("\u8ACB\u5148\u8F38\u5165\u60F3\u8FFD\u7684\u6CE1\u9EB5\u540D\u7A31\u6216\u95DC\u9375\u5B57", "error"); return; }
    var rawTarget = els.watchTarget.value.trim();
    var target = rawTarget === "" ? null : Number(rawTarget);
    if (target != null && (!isFinite(target) || target < 1 || target > 500)) {
      setNotice("\u76EE\u6A19\u50F9\u8ACB\u586B 1\u2013500 \u4E4B\u9593\u7684\u6578\u5B57\uFF0C\u6216\u7559\u7A7A", "error");
      return;
    }
    var existing = null;
    state.watches.forEach(function (w) { if (w.keyword === kw) existing = w; });
    if (existing) {
      if (target != null) existing.targetPrice = target;
      setNotice("\u300C" + kw + "\u300D\u5DF2\u5728\u8FFD\u8E64\u6E05\u55AE" + (target != null ? "\uFF0C\u76EE\u6A19\u50F9\u5DF2\u66F4\u65B0" : "") + "\u3002", "ok");
    } else {
      state.watches.unshift({ keyword: kw, targetPrice: target });
      setNotice("\u5DF2\u52A0\u5165\u8FFD\u8E64\u300C" + kw + "\u300D\uFF0C\u6709\u7279\u50F9\u6703\u5728\u9019\u88E1\u986F\u793A \u{1f4e1}", "ok");
    }
    els.watchKeyword.value = "";
    els.watchTarget.value = "";
    saveWatches();
    render();
  });
  els.watchList.addEventListener("click", function (e) {
    var btn = e.target.closest("[data-remove-watch]");
    if (!btn) return;
    state.watches.splice(Number(btn.getAttribute("data-remove-watch")), 1);
    saveWatches();
    render();
  });
  els.watchList.addEventListener("submit", function (e) {
    var form = e.target.closest("[data-target-form]");
    if (!form) return;
    e.preventDefault();
    var idx = Number(form.getAttribute("data-target-form"));
    var input = form.querySelector("input");
    var raw = input.value.trim();
    var value = raw === "" ? null : Number(raw);
    if (value != null && (!isFinite(value) || value < 1 || value > 500)) {
      setNotice("\u76EE\u6A19\u50F9\u8ACB\u586B 1\u2013500 \u4E4B\u9593\u7684\u6578\u5B57", "error");
      return;
    }
    if (state.watches[idx]) state.watches[idx].targetPrice = value;
    saveWatches();
    render();
  });

  // PWA\uFF1A\u5B89\u88DD\u63D0\u793A + \u96E2\u7DDA\u5FBD\u7AE0 + Service Worker
  var deferredPrompt = null;
  window.addEventListener("beforeinstallprompt", function (e) {
    e.preventDefault();
    deferredPrompt = e;
    els.installBtn.hidden = false;
  });
  els.installBtn.addEventListener("click", function () {
    if (!deferredPrompt) return;
    deferredPrompt.prompt();
    deferredPrompt.userChoice.then(function () {
      deferredPrompt = null;
      els.installBtn.hidden = true;
    });
  });
  window.addEventListener("appinstalled", function () { els.installBtn.hidden = true; });
  function updateNetBadge() { els.netBadge.hidden = navigator.onLine; }
  window.addEventListener("online", updateNetBadge);
  window.addEventListener("offline", updateNetBadge);
  updateNetBadge();
  if ("serviceWorker" in navigator &&
      (location.protocol === "https:" || location.hostname === "localhost" || location.hostname === "127.0.0.1")) {
    window.addEventListener("load", function () {
      navigator.serviceWorker.register("./sw.js").catch(function () {});
    });
  }

  // \u8CC7\u6599\u8F09\u5165\uFF1A\u5148\u7528\u5167\u5D4C\u5FEB\u7167\u7ACB\u523B\u986F\u793A\uFF0C\u518D\u6293 deals.json \u66F4\u65B0
  function applyData(data) {
    if (data && Array.isArray(data.deals)) {
      state.deals = data.deals;
      state.generatedAt = data.generatedAt || null;
      render();
    }
  }
  applyData(SNAPSHOT);
  if (location.protocol === "http:" || location.protocol === "https:") {
    fetch("./data/deals.json", { cache: "no-store" })
      .then(function (res) { return res.ok ? res.json() : null; })
      .then(function (data) { if (data) applyData(data); })
      .catch(function () { /* \u96E2\u7DDA\u6216\u6A94\u6848\u4E0D\u5B58\u5728\u6642\u4FDD\u7559\u5FEB\u7167 */ });
  }
})();
