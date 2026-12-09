/* Inputs and results for the static and native search engines. */
(function () {
  "use strict";
  const source = new URL("./optimizer-data.json", document.currentScript.src);
  const repo = "https://github.com/daniil-777/tradingOlivie/blob/main/";
  const $ = id => document.getElementById(id);
  const ru = () => (window.OlivieI18n?.locale ?? document.documentElement.lang) === "ru";
  const tr = (en, russian) => ru() ? russian : en;
  const labels = {
    title: ["Model optimizer", "Подбор моделей"],
    intro: ["Choose a strategy for an execution setting, compare forecast parameters, or fit the SDK selector to a recording.",
      "Подберите стратегию для заданных условий исполнения, сравните параметры прогноза или обучите модели на своей записи."],
    mode: ["Search mode", "Режим подбора"],
    strategies: ["Trading strategies", "Торговые стратегии"],
    forecasts: ["Forecast grid", "Параметры прогноза"],
    native: ["Fit with the SDK", "Обучение в SDK"],
    run: ["Run search", "Запустить подбор"],
    connect: ["Connect a local server", "Подключить локальный сервер"],
    download: ["Download results (JSON)", "Скачать результаты (JSON)"],
    base: ["Base · 0.5 bp, 5 ms", "Базовый · 0,5 б. п., 5 мс"],
    higher_fees: ["Higher fees · 1.75 bp, 5 ms", "Высокая комиссия · 1,75 б. п., 5 мс"],
    longer_delay: ["Longer delay · 0.5 bp, 50 ms", "Увеличенная задержка · 0,5 б. п., 50 мс"],
    combined_stress: ["Combined stress · 1.75 bp, 50 ms", "Комиссия и задержка · 1,75 б. п., 50 мс"],
    manifest: ["Manifest ticks · exchange clock", "Шаг цены из данных · биржевое время"],
    fixed: ["Fixed $0.50 tick · historical clock", "Фиксированный шаг 0,50 $ · исторические записи"],
    net: ["Total net BTC", "Суммарный результат в BTC"],
    worst: ["Lowest scenario total", "Минимум по сценариям"],
    hjb: ["HJB downside and activity score", "Критерий HJB с учётом убытков и числа сделок"],
    static: ["Static ridge regression", "Статическая гребневая регрессия"],
    relax: ["Relaxation ODE", "Релаксационное ОДУ"],
    oscillator: ["Damped oscillator", "Затухающий осциллятор"],
    mlp: ["Multilayer perceptron", "Многослойный перцептрон"],
    neural_de: ["Neural differential equation", "Нейронное дифференциальное уравнение"],
    original: ["Original features", "Исходные признаки"],
    flow: ["Order-flow features", "Признаки потока заявок"],
    all: ["Complete feature set", "Полный набор признаков"],
    loading: ["Reading recording…", "Чтение записи…"],
    fitting: ["Fitting and comparing model configurations…", "Обучение и сравнение конфигураций…"],
    validation: ["Replaying the frozen selection on the later date…", "Проверка выбранных моделей на более поздней записи…"],
    queued: ["Queued on the local SDK server…", "Задача в очереди на локальном сервере SDK…"],
    protocol: ["Different replay protocol", "Другие условия воспроизведения"],
    training: ["Different training history", "Другая история обучения"],
    unchecked: ["Outside the chosen grid", "Исключено из сетки пользователем"],
    no_accounts: ["No complete account", "Нет полных данных о результате"],
    no_fills: ["Fill count unavailable", "Нет данных о числе сделок"],
  };
  const name = key => labels[key] ? tr(...labels[key]) : key;
  const byId = new Map();
  const reports = {};
  let active = "strategies", data, loading, context, mounted = false, busy = false;
  let status = null, loadError = false;
  let labComparison = null;
  const node = (tag, value, className) => {
    const el = document.createElement(tag);
    if (value !== undefined) el.textContent = value;
    if (className) el.className = className;
    return el;
  };
  function bilingual(el, en, russian) {
    el.dataset.optEn = en;
    el.dataset.optRu = russian;
    el.textContent = tr(en, russian);
    return el;
  }
  function label(tag, en, russian) { return bilingual(node(tag), en, russian); }
  function paragraph(parent, en, russian) { parent.append(label("p", en, russian)); }
  function format(value, digits = 4, signed = false) {
    return Number.isFinite(value) ? new Intl.NumberFormat(ru() ? "ru-RU" : "en-GB", {
      maximumFractionDigits: digits, minimumFractionDigits: digits, signDisplay: signed ? "exceptZero" : "auto",
    }).format(value) : "—";
  }
  const date = day => day ? [day.slice(0, 4), day.slice(4, 6), day.slice(6, 8)].join("-") : "—";
  const btc = n => Number.isFinite(n) ? format(n, 4, true) + " BTC" : "—";
  const percent = n => Number.isFinite(n) ? format(100 * n, 2, true) + " %" : "—";
  function dates(days) {
    return days.length > 1 ? date(days[0]) + " – " + date(days[days.length - 1]) : date(days[0]);
  }
  function fields(root) { const el = node("div", undefined, "opt-fields"); root.append(el); return el; }
  function field(root, id, en, russian, control) {
    const el = node("label", undefined, "opt-field");
    const caption = label("span", en, russian);
    control.id = "opt-" + id;
    el.htmlFor = control.id;
    el.append(caption, control);
    root.append(el);
    return control;
  }
  function select(root, id, en, russian, entries, initial) {
    const control = node("select");
    for (const [key, e, r] of entries) {
      const option = bilingual(node("option"), e, r);
      option.value = key;
      option.selected = String(key) === String(initial);
      control.append(option);
    }
    return field(root, id, en, russian, control);
  }
  const options = keys => keys.map(k => [k, ...labels[k]]);
  function group(root, en, russian, className) {
    const el = node("fieldset"), legend = label("legend", en, russian), list = node("div", undefined, "opt-checks " + (className || ""));
    el.append(legend, list); root.append(el); return list;
  }
  function check(root, key, value, en, russian) {
    const wrapper = node("label"), input = node("input");
    input.type = "checkbox"; input.name = key; input.value = value; input.checked = true;
    wrapper.append(input, label("span", en, russian)); root.append(wrapper);
    return input;
  }
  function details(root, en, russian) {
    const el = node("details"); el.append(label("summary", en, russian)); root.append(el); return el;
  }
  function card(root) { const box = node("article", undefined, "opt-card"); root.append(box); return box; }
  function table(root, headers, rows) {
    const wrap = node("div", undefined, "opt-table-scroll");
    const el = node("table", undefined, "opt-table"), head = el.createTHead().insertRow(), body = el.createTBody();
    for (const h of headers) { const th = node("th", h); th.scope = "col"; head.append(th); }
    rows.forEach(values => {
      const row = body.insertRow();
      for (const value of values) row.insertCell().textContent = value;
    });
    wrap.append(el); root.append(wrap);
  }
  function metrics(root, entries) {
    const grid = node("div", undefined, "opt-metrics");
    for (const [caption, value] of entries) {
      const box = node("div", undefined, "opt-metric");
      box.append(node("span", caption), node("strong", value)); grid.append(box);
    }
    root.append(grid);
  }
  function sourceLink(root, path, en, russian) {
    const a = label("a", en, russian); a.href = repo + path; root.append(a);
  }
  function daySplit() {
    const calendar = $("opt-calendar").value;
    const split = $("opt-split");
    const days = data.calendars[calendar], old = split.value;
    split.replaceChildren();
    days.slice(0, -1).forEach((day, i) => {
      const option = node("option", date(day)); option.value = i + 1; split.append(option);
    });
    split.value = String(calendar === "task" ? 1 : (Number(old) > 1 && Number(old) < days.length ? Number(old) : 12));
  }
  function visibleCandidates() {
    document.querySelectorAll("#opt-strategy-grid input").forEach(input => {
      const m = byId.get(input.value), train = $("opt-training").value;
      input.parentElement.hidden = m.protocol !== $("opt-protocol").value || (train !== "any" && m.training !== train);
    });
  }
  function strategyControls(root) {
    const f = fields(root);
    select(f, "protocol", "Replay protocol", "Условия воспроизведения", options(["manifest", "fixed"]), "manifest");
    select(f, "training", "Model training history", "История обучения моделей", [
      ["any", "All published histories", "Все опубликованные варианты"],
      ["one", "One-day fit", "Обучение на одном дне"],
      ["multi", "Multi-day or rolling fit", "Несколько дней или скользящее обучение"],
    ], "any");
    select(f, "calendar", "Recordings", "Выборка записей", [
      ["monthly", "26 monthly recordings", "26 ежемесячных записей"], ["task", "Two task recordings", "Две записи из задания"],
    ], "monthly");
    select(f, "split", "Last selection date (UTC)", "Последняя дата отбора (UTC)", [], 12); daySplit();
    select(f, "memory", "Liquidity memory", "Память ликвидности", [[1, "1 second", "1 секунда"], [3, "3 seconds", "3 секунды"]], 1);
    select(f, "objective", "Selection criterion", "Критерий отбора", options(["net", "worst", "hjb"]), "net");
    const sc = group(root, "Execution scenarios", "Сценарии исполнения");
    data.scenarios.forEach(s => check(sc, "opt-sc", s, ...labels[s]));
    paragraph(root, "Scenario fees above are for BitMEX. On Deribit the corresponding fees are 1 and 5 basis points. One basis point (bp) is 0.01%.",
      "Рядом со сценариями указаны комиссии BitMEX. Соответствующие комиссии Deribit составляют 1 и 5 базисных пунктов. Один базисный пункт (б. п.) равен 0,01%.");
    const choose = details(root, "Choose candidate strategies", "Выбрать стратегии для сравнения");
    const bulk = node("div",undefined,"opt-actions"); choose.append(bulk);
    for (const [en,russian,on] of [["Select all","Выбрать все",true],["Clear selection","Снять выделение",false]]) {
      const b = label("button",en,russian); b.type = "button"; b.className = "m3-outlined-btn btn-sm";
      b.addEventListener("click",()=>{
        document.querySelectorAll("#opt-strategy-grid input").forEach(input=>{if (!input.parentElement.hidden) input.checked = on;});
        clearCurrent();
      });
      bulk.append(b);
    }
    const choices = group(choose, "Candidates in the selected protocol", "Стратегии в выбранных условиях", "opt-candidates");
    choices.id = "opt-strategy-grid";
    data.methods.forEach(m => check(choices, "opt-method", m.id, m.name, m.name));
    visibleCandidates();
    const note = details(root, "How the score is calculated", "Как рассчитывается критерий");
    paragraph(note, "Each fee and latency setting has its own counterfactual account. Adding the accounts gives a comparison score across those settings.",
      "Каждое сочетание комиссии и задержки даёт отдельный условный счёт. Сумма результатов этих счетов служит критерием для сравнения по нескольким условиям.");
    paragraph(note, "Net BTC includes fees. The first criterion sums the selected scenario accounts. The second uses the lowest of the scenario totals. The HJB criterion also subtracts a penalty for losing days and for fewer than two fills per date on average.",
      "Чистый результат учитывает комиссию. Первый критерий суммирует результаты выбранных сценариев. Второй берёт наименьший из итогов по сценариям. Критерий HJB также учитывает убыточные дни и штрафует стратегии, если в среднем на запись приходится меньше двух сделок.");
    paragraph(note, "For HJB the loss penalty is 0.15 times the date count times the root mean square of daily losses. Profitable days count as zero loss. The low-activity penalty is 0.02 BTC.",
      "Штраф HJB за убытки равен произведению 0,15, числа дат и среднеквадратичного дневного убытка. В прибыльный день убыток принимается равным нулю. Штраф за низкую активность составляет 0,02 BTC.");
    paragraph(note, "Each date is a recorded session. The January task recording also served model development. Comparisons here use published, already fitted strategies. Reselecting after inspecting the later dates makes them part of model development.",
      "Каждая дата соответствует одной записанной сессии. Январская запись из задания использовалась и при разработке моделей. Здесь сравниваются уже обученные стратегии. Если менять параметры после просмотра поздних дат, эти даты тоже участвуют в подборе.");
    sourceLink(note, "benchmarks/results/release_verification_v260.json", "Release evidence", "Данные опубликованной проверки");
  }
  function forecastControls(root) {
    const f = fields(root);
    select(f, "family", "Model family", "Семейство моделей", [
      ["any", "All five families", "Все пять семейств"], ...options(["static","relax","oscillator","mlp","neural_de"]),
    ], "any");
    select(f, "bank", "Input features", "Входные признаки", [
      ["any", "All feature sets", "Все наборы признаков"], ...options(["original", "flow", "all"]),
    ], "any");
    select(f, "horizon", "Forecast horizon", "Горизонт прогноза", [
      [5, "5 seconds", "5 секунд"], [15, "15 seconds", "15 секунд"], [30,"30 seconds","30 секунд"],
      [0, "All three horizons", "Все три горизонта"],
    ], 5);
    select(f, "rank", "Selection recordings", "Записи для отбора", [
      ["first", "August, then check September", "Август, проверка в сентябре"],
      ["both", "August and September", "Август и сентябрь"],
    ], "first");
    paragraph(root, "The models were fitted on 1 January, 1 April and 1 July 2022. For each configuration the browser calculates the reduction in mean squared error relative to a zero-return forecast. A score above zero beats that baseline.",
      "Модели обучены на записях за 1 января, 1 апреля и 1 июля 2022 года. Для каждой конфигурации браузер рассчитывает, насколько снизилась среднеквадратичная ошибка относительно прогноза нулевой доходности. Положительное значение означает меньшую ошибку.");
    sourceLink(root, "experiments/temporal_de/study.py", "Training protocol and original grid", "Процедура обучения и исходная сетка");
  }
  function nativeControls(root) {
    const f = fields(root);
    const day = node("input"); day.type = "date"; day.value = "2023-01-30";
    field(f, "day", "Fit recording (UTC)", "Дата обучения (UTC)", day);
    const validate = node("input"); validate.type = "date";
    field(f, "validate", "Later check (optional)", "Дата проверки (необязательно)", validate);
    select(f, "catalog", "SDK model catalogue", "Каталог моделей SDK", [
      ["ridge", "Ridge Langevin", "Ridge Langevin"], ["linear_pair", "Two linear families", "Два линейных семейства"],
      ["fast_6","Fast 6","Быстрые 6"], ["champion_10","Champion 10","Champion 10"],
      ["lob_22","LOB 22","LOB 22"], ["lob_24","LOB 24","LOB 24"], ["all_26","Full catalogue (26)","Полный каталог (26)"],
    ], "ridge");
    select(f, "search", "Search method", "Метод поиска", [
      ["grid","Exhaustive grid","Полный перебор"], ["halving","Successive halving","Последовательный отсев"],
    ], "grid");
    select(f, "configs", "Configurations per family", "Конфигураций на семейство", [
      ...[1,2,3,5].map(n => [n,String(n),String(n)]), [0,"Entire grid","Вся сетка"],
    ], 3);
    select(f, "folds", "Validation folds", "Блоков проверки", [[3,"3","3"],[6,"6","6"]], 3);
    select(f, "native-memory", "Later replay liquidity memory", "Память ликвидности при проверке",
      [[1,"1 second","1 секунда"],[3,"3 seconds","3 секунды"]], 1);
    const up = details(root, "Attach recordings", "Прикрепить записи"); const ff = fields(up);
    for (const [id,en,russian] of [["fit-file","Fit tape (.zip / .npz / .txt.gz)","Запись для обучения (.zip / .npz / .txt.gz)"],["validation-file","Later tape (.zip / .npz / .txt.gz)","Запись для проверки (.zip / .npz / .txt.gz)"]]) {
      const input = node("input"); input.type = "file"; input.multiple = true; input.accept = ".zip,.npz,.txt.gz,application/zip";
      field(ff, id, en, russian, input);
    }
    paragraph(up, "Use one ctape NPZ or up to two recorder .txt.gz files (BitMEX and Deribit) per date. Include the UTC date in their filenames. Without attachments the SDK opens that date from its local tape cache.",
      "Для каждой даты выберите один файл ctape NPZ или до двух файлов регистратора .txt.gz (BitMEX и Deribit). Укажите дату UTC в именах файлов. Если файлы не приложены, SDK ищет запись в локальном кэше.");
    paragraph(root, "The SDK fits each eligible model using time-separated folds and a 450-second gap around validation blocks. It chooses one model per fee and latency scenario. A later recording can replay those four decisions. Market-only tapes omit families that require news.",
      "SDK обучает доступные модели на временных блоках с защитным интервалом 450 секунд вокруг проверочного блока. Для каждого сочетания комиссии и задержки выбирается одна модель. На более поздней записи можно проверить все четыре решения. Для моделей с новостными признаками одних рыночных данных недостаточно.");
    paragraph(root, "Within the fit day, training blocks can fall on either side of a validation block. The separate later recording is opened after the choices are fixed.",
      "В пределах дня обучения блоки обучающей выборки могут находиться как до, так и после проверочного блока. Отдельную запись за более позднюю дату открывают после того, как модели уже выбраны.");
    const local = node("div"); local.id = "opt-local-instructions"; root.append(local);
    paragraph(local, "Start your local SDK server, connect it in the Server tab, then return here.",
      "Запустите локальный сервер SDK, подключите его на вкладке сервера и вернитесь сюда.");
    local.append(node("code", "tradingOlivie serve --host 127.0.0.1 --port 8080"));
  }
  function rankTable(root, result, forecast) {
    const headers = forecast
      ? [tr("Rank","Место"),tr("Family","Семейство"),tr("Inputs","Признаки"),tr("Parameters","Параметры"),tr("Horizon","Горизонт"),tr("Error reduction","Снижение ошибки")]
      : [tr("Rank","Место"),tr("Strategy","Стратегия"),tr("Selection score","Критерий отбора"),tr("Net BTC","Результат, BTC")];
    const rows = result.ranked.map(r => forecast ? [
      r.rank, name(r.config.family), name(r.config.bank), params(r.config), r.horizon + tr(" s"," с"), percent(r.score),
    ] : [r.rank, byId.get(r.id).name, btc(r.score), btc(r.train.net)]);
    root.append(node("h3", tr("Search results","Результаты перебора")));
    table(root, headers, rows.slice(0,5));
    if (rows.length > 5) {
      const extra = details(root, "Show the remaining " + (rows.length - 5) + " configurations", "Остальные конфигурации (" + (rows.length - 5) + ")");
      table(extra, headers, rows.slice(5));
    }
  }
  function params(c) {
    return [
      tr("Ridge ","Штраф ") + format(c.ridge, c.ridge === 0.003 ? 3 : 2),
      c.timescales && (tr("time scales ","шкалы времени ") + c.timescales.join("/") + tr(" s"," с")),
      c.width && (tr("width ","ширина ") + c.width),
    ].filter(Boolean).join(" · ");
  }
  function strategyReport(root, r) {
    const box = card(root);
    const candidate = byId.get(r.winner);
    box.append(node("h2", candidate ? candidate.name : tr("No eligible strategy","Нет подходящих стратегий")));
    box.append(node("p", tr(
      r.ranked.length + " of " + data.methods.length + " published strategies eligible. Selected on " + dates(r.prefix) + ". Later check " + dates(r.later) + ".",
      "Доступные стратегии: " + r.ranked.length + " из " + data.methods.length + ". Отбор за " + dates(r.prefix) + ". Проверка за " + dates(r.later) + "."
    )));
    if (candidate) {
      const top = r.ranked[0];
      metrics(box, [
        [tr("Selection score","Значение критерия"), btc(top.score)],
        [tr("Net on selection dates","Результат за период отбора"), btc(top.train.net)],
        [tr("Net on later dates","Результат за период проверки"), btc(r.validation.net)],
      ]);
      box.append(node("p", tr("Highest ", "Максимум по критерию «") + name(r.config.objective) +
        tr(" on the chosen selection dates.", "» за период отбора.")));
      if (r.ties.length > 1) box.append(node("p", tr("Tied within 10⁻¹² BTC. Publication order breaks the tie. ",
        "Разница не превышает 10⁻¹² BTC. При равенстве выбирается первая стратегия в порядке публикации. ") + r.ties.map(id => byId.get(id).name).join(", ")));
      if (r.validation.missing.length) box.append(node("p", tr("Later account unavailable on ", "Нет данных для проверки за ") + r.validation.missing.map(date).join(", ")));
      table(box, [tr("Execution scenario","Условия исполнения"),tr("Selection net","Результат при отборе"),tr("Later net","Результат при проверке")],
        r.config.scenarios.map((sc,i) => [name(sc), btc(top.train.totals[i]), btc(r.validation.totals?.[i])]));
      rankTable(box, r, false);
      if (r.adaptive) {
        const section = details(box, "Daily choices of the SDK fixed-share selector", "Ежедневный выбор селектора SDK с фиксированной долей");
        paragraph(section, "For each scenario the selector chooses one strategy before the recording opens. It raises the weights of stronger strategies after all candidate accounts close. With incomplete accounts it retains the previous weights. Initial ties follow publication order.",
          "В каждом сценарии селектор выбирает одну стратегию до начала записи. После закрытия счетов он увеличивает веса стратегий с лучшим результатом. Если данные неполны, сохраняются прежние веса. Начальное равенство разрешается по порядку публикации.");
        metrics(section, [[tr("Adaptive net on later dates","Результат адаптивного выбора за период проверки"), btc(r.adaptive.net)]]);
        const cols = [tr("Date (UTC)","Дата (UTC)"),tr("Last observation","Последнее наблюдение"), ...r.config.scenarios.map(name)];
        table(section, cols, r.adaptive.history.map(row => [date(row.day), date(row.asOf), ...row.ids.map((id,j) => byId.get(id).name + " · " + btc(row.net[j]))]));
        sourceLink(section, "src/trading_olivie/adaptive/settled_experts.py", "SDK selection rule", "Правило выбора в SDK");
      }
    }
    if (r.excluded.length) {
      const skip = details(box, "Excluded strategies (" + r.excluded.length + ")", "Исключённые стратегии (" + r.excluded.length + ")");
      table(skip, [tr("Strategy","Стратегия"),tr("Reason","Причина"),tr("Missing dates (UTC)","Нет данных за даты (UTC)")],
        r.excluded.map(row => [byId.get(row.id).name + " · " + name(byId.get(row.id).protocol),name(row.reason),row.days.map(date).join(", ") || "—"]));
    }
  }
  function forecastReport(root, r) {
    const box = card(root), best = r.ranked[0];
    if (!best) {box.append(node("h2",tr("No comparable forecasts","Нет сопоставимых прогнозов"))); return;}
    box.append(node("h2",name(best.config.family) + " · " + name(best.config.bank)));
    box.append(node("p",params(best.config) + " · " + best.horizon + tr(" s. "," с. ") +
      tr("Compared " + r.ranked.length + " settings on " + r.prefix.map(date).join(", ") + ".",
         "Сравнено конфигураций: " + r.ranked.length + ". Даты отбора: " + r.prefix.map(date).join(", ") + ".")));
    const entries = [[tr("Selection error reduction","Снижение ошибки при отборе"), percent(best.score)]];
    if (r.validation.length) entries.push([tr("Later error reduction","Снижение ошибки при проверке"),percent(r.validation[0].skill)]);
    metrics(box, entries);
    if (r.validation.length) {
      const v = r.validation[0];
      box.append(node("p", tr("On " + date(v.day) + ", root mean squared error was " + format(v.rmse_bp, 3) + " bp across " + v.n + " forecasts.",
        "За " + date(v.day) + " корень из среднеквадратичной ошибки составил " + format(v.rmse_bp,3) + " б. п. по " + v.n + " прогнозам.")));
    } else paragraph(box,"Both selection dates were used. The archive has no remaining date with every trial measured.",
      "Обе даты использованы для отбора. В архиве больше нет записей с оценкой каждой конфигурации.");
    if (r.ties.length > 1) paragraph(box,"Equal scores use the published configuration and horizon order.",
      "При равенстве критерия используется опубликованный порядок конфигураций и горизонтов.");
    rankTable(box, r, true);
  }
  function nativeReport(root, r) {
    const box = card(root), rep = r.report;
    box.append(node("h2",tr("SDK model selection","Результат подбора в SDK")));
    box.append(node("p",tr("Fitted on ","Дата обучения: ") + date(rep.fit_day) + " · " + tr("SDK ","SDK ") + r.sdk_version));
    metrics(box,[[tr("Candidates tested","Проверено кандидатов"), rep.n_initial_candidates],
      [tr("Full evaluations","Полных оценок"),rep.n_rung1_candidates],
      [tr("Selected configurations","Выбрано конфигураций"),rep.active_candidates.length]]);
    const holdout = r.validation;
    const heads = [tr("Execution scenario","Сценарий исполнения"),tr("Selected configuration","Выбранная конфигурация")];
    if (holdout) heads.push(tr("Net on ","Результат за ") + date(holdout.day));
    table(box, heads, Object.entries(rep.scenarios).map(([scenario,c]) => {
      const cells = [name(scenario),c.dominant_candidate];
      if (holdout) cells.push(btc(holdout.net_btc?.[scenario]));
      return cells;
    }));
    if (holdout?.error) box.append(node("p", tr("Later replay unavailable. ","Проверка на поздней записи недоступна. ") + readableError(holdout.error)));
    const more = details(box, "Tested parameters and diagnostic scores", "Проверенные параметры и диагностические оценки");
    table(more, [tr("Configuration","Конфигурация"),tr("Settings","Настройки"),tr("5 ms correlation","Корреляция, 5 мс"),tr("50 ms correlation","Корреляция, 50 мс")],
      rep.candidates.map(c=>[c.candidate_id, Object.keys(c.param_overrides).length ? JSON.stringify(c.param_overrides) : tr("SDK defaults","По умолчанию в SDK"),
        format(c.touch_ic_5ms), format(c.touch_ic_50ms)]));
    if (r.missing_multimodal_inputs.length) box.append(node("p",tr("Omitted for missing news features: ","Пропущены из-за отсутствия новостных признаков: ") + r.missing_multimodal_inputs.join(", ")));
    paragraph(box,"The JSON report includes every attempted setting, the SDK scores, the recording fingerprints and the selection for each scenario.",
      "В JSON-отчёте приведены все проверенные настройки, оценки SDK, контрольные суммы записей и выбранная конфигурация для каждого сценария.");
  }
  function showResults() {
    const root = $("opt-results"); root.replaceChildren();
    const result = reports[active];
    $("opt-download").hidden = !result;
    if (!result) return;
    ({strategies:strategyReport,forecasts:forecastReport,native:nativeReport})[active](root, result);
  }
  function readableError(raw) {
    const text = String(raw || "");
    if (labels[text]) return name(text);
    const messages = {
      invalid_scenarios: ["Choose at least one execution scenario.","Выберите хотя бы один сценарий исполнения."],
      invalid_splits: ["Leave at least one later recording for validation.","Оставьте для проверки хотя бы одну более позднюю запись."],
      invalid_settings: ["Check the selected search settings.","Проверьте параметры подбора."],
      transport: ["Could not reach the SDK server. Connect it in the Server tab.","Не удалось связаться с SDK. Подключите его на вкладке сервера."],
      earlier: ["The check date must follow the fit date.","Дата проверки должна быть позже даты обучения."],
      no_date: ["Choose the UTC date for each attached tape.","Укажите дату UTC для каждой загруженной записи."],
      too_many: ["Attach one ctape file or a BitMEX and Deribit recorder pair per date.","Для каждой даты прикрепите один файл ctape либо пару записей BitMEX и Deribit."],
      unknown_job: ["The server no longer has this job. Submit a new search.","На сервере больше нет этой задачи. Запустите подбор ещё раз."],
    };
    if (messages[text]) return tr(...messages[text]);
    if (!ru()) return text;
    if (/No local recording for (\d{8})/.test(text)) return "Нет локальной записи за " + date(text.match(/\d{8}/)[0]) + ". Прикрепите файл с датой в имени или добавьте запись в кэш SDK.";
    if (text.includes("validation recording must follow")) return "Дата проверки должна быть позже даты обучения.";
    if (text.includes("recording date") || text.includes("date (YYYY")) return "Проверьте дату UTC в форме и имени файла.";
    if (text.includes("Recording date") || text.includes("UTC date")) return "Дата записи не совпадает с выбранной датой UTC.";
    if (/ctape|recorder file|companion recording/i.test(text)) return "Выберите один файл ctape NPZ или пару файлов регистратора BitMEX и Deribit за указанную дату.";
    if (/unsupported file extension|malformed|corrupted|zero valid|tape filename/i.test(text)) return "SDK не смог прочитать запись. Проверьте дату в имени файла, формат и содержимое.";
    return "SDK сообщил об ошибке. Подробности диагностики: " + text;
  }
  function updateStatus() {
    $("opt-status").textContent = status ? status() : "";
    const local = active === "native";
    $("opt-submit").textContent = loadError ? tr("Retry loading data","Загрузить данные ещё раз")
      : local ? tr("Fit model grid","Обучить модели") : name("run");
    $("opt-submit").disabled = !loadError && (!mounted || (local && (!context?.serverMode() || busy)));
    const nativeFields = document.querySelector('[data-opt-controls="native"]');
    if (nativeFields) nativeFields.disabled = !local || busy;
    $("opt-connect").hidden = !local || Boolean(context?.serverMode());
    if ($("opt-local-instructions")) $("opt-local-instructions").hidden = Boolean(context?.serverMode());
  }
  function present() {
    const descriptions = {
      strategies: ["Rank published strategies using earlier recordings, then check the chosen strategy on later dates.",
        "Сравните опубликованные стратегии на ранних записях, а затем проверьте выбранную стратегию на более поздних датах."],
      forecasts: ["Search 90 measured combinations of model, features, parameters and forecast horizon from the temporal forecasting study.",
        "Подберите семейство, входные признаки, параметры и горизонт по 90 измеренным конфигурациям исследования временных моделей."],
      native: ["Train the library’s AdaptiveMethodSelector on your recording and see which configuration it chooses for each execution scenario.",
        "Обучите AdaptiveMethodSelector из библиотеки на своей записи и посмотрите, какую конфигурацию он выберет для каждого сценария исполнения."],
    };
    $("opt-description").textContent = tr(...descriptions[active]);
    document.querySelectorAll("[data-opt-mode]").forEach(b => b.setAttribute("aria-pressed",String(b.dataset.optMode === active)));
    document.querySelectorAll("[data-opt-controls]").forEach(el => { el.hidden = el.dataset.optControls !== active; el.disabled = el.hidden; });
    updateStatus(); showResults();
  }
  function translate() {
    const root = $("panel-optimizer");
    root.querySelectorAll("[data-opt-key]").forEach(el => { el.textContent = name(el.dataset.optKey); });
    root.querySelectorAll("[data-opt-en]").forEach(el => { el.textContent = tr(el.dataset.optEn, el.dataset.optRu); });
    root.querySelectorAll("[data-opt-aria]").forEach(el => el.setAttribute("aria-label",name(el.dataset.optAria)));
    showLabComparison();
    present();
  }
  function showLabComparison() {
    let box = $("opt-lab-comparison");
    if (!labComparison?.ranked?.length) { box?.remove(); return; }
    if (!box) {
      box = node("details", undefined, "opt-card");
      box.id = "opt-lab-comparison";
      $("opt-form").before(box);
    }
    box.replaceChildren();
    const r = labComparison;
    box.append(node("summary", tr("Lab prior selection", "Отбор начальной модели в лаборатории") + " · " + r.winner));
    paragraph(box,
      "Lab selection window on " + r.day_utc + ", " + (r.end_row-r.start_row) + " snapshots. Scores sum the net BTC from four independent simulated accounts before fine-tuning.",
      "Отрезок отбора в лаборатории за " + r.day_utc + ", снимков стакана: " + (r.end_row-r.start_row) + ". Оценка суммирует чистую прибыль в BTC на четырёх независимых модельных счетах до дообучения.");
    table(box, [tr("Rank","Место"),tr("Adapter prior","Начальная модель"),tr("4-scenario total (BTC)","Итог по 4 сценариям (BTC)")],
      r.ranked.map(row => [row.rank,row.id,format(row.score,6,true)]));
    const back = label("a","Return to the lab","Вернуться в лабораторию");
    back.href = "#finetune"; box.append(back);
  }
  function clearCurrent() { delete reports[active]; status = null; updateStatus(); showResults(); }
  function binding() {
    const host = $("opt-controls");
    for (const [key,build] of [["strategies",strategyControls],["forecasts",forecastControls],["native",nativeControls]]) {
      const root = node("fieldset");
      root.dataset.optControls = key;
      root.setAttribute("aria-label",name(key)); root.dataset.optAria = key;
      host.append(root); build(root);
    }
    $("opt-calendar").addEventListener("change",daySplit);
    $("opt-protocol").addEventListener("change",visibleCandidates);
    $("opt-training").addEventListener("change",visibleCandidates);
    $("opt-form").addEventListener("change",clearCurrent);
    $("opt-download").addEventListener("click",() => {
      const report = reports[active]; if (!report) return;
      const url = URL.createObjectURL(new Blob([JSON.stringify(report,null,2)],{type:"application/json"}));
      const a = node("a"); a.href = url; a.download = "olivie-" + active + ".json"; a.click();
      setTimeout(() => URL.revokeObjectURL(url), 1000);
    });
    $("opt-connect").addEventListener("click",() => context?.connect());
  }
  async function activate() {
    if (mounted) { present(); return; }
    if (loading) return loading;
    loadError = false;
    status = () => tr("Loading measured search inputs…","Загрузка данных измерений…");
    translate();
    loading = (async () => {
      try {
        const response = await fetch(source);
        if (!response.ok) throw new Error(String(response.status));
        data = await response.json();
        data.methods.forEach(m => byId.set(m.id,m));
        binding(); mounted = true; status = null; translate();
      } catch (e) {
        loadError = true;
        status = () => tr("Search inputs could not be loaded.","Не удалось загрузить данные для подбора.");
        updateStatus();
      } finally { loading = null; }
    })();
    return loading;
  }
  function config() {
    const val = id => $("opt-" + id).value;
    const checked = key => Array.from(document.querySelectorAll('input[name="' + key + '"]:checked'),inp => inp.value);
    if (active === "strategies") return {
      protocol:val("protocol"), training:val("training"), calendar: val("calendar"), split:Number(val("split")), memory:Number(val("memory")),
      objective:val("objective"), scenarios:checked("opt-sc"), ids:checked("opt-method"),
    };
    return {family:val("family"),bank:val("bank"),horizon:Number(val("horizon")),rank:val("rank")};
  }
  async function runNative() {
    const form = new FormData();
    const day = $("opt-day").value, later = $("opt-validate").value;
    if (!day || ($("opt-validation-file").files.length && !later)) throw new Error("no_date");
    if (later && later <= day) throw new Error("earlier");
    form.set("day",day); form.set("validate_on",later);
    for (const key of ["catalog","search","configs","folds"]) form.set(key,$("opt-" + key).value);
    form.set("memory",$("opt-native-memory").value);
    for (const [id,key] of [["opt-fit-file","fit"],["opt-validation-file","validation"]]) {
      const files = $(id).files;
      if (files.length > 2) throw new Error("too_many");
      if (files[0]) form.set(key + "_file",files[0],files[0].name);
      if (files[1]) form.set(key + "_companion",files[1],files[1].name);
    }
    const endpoint = context.endpoint("/api/jobs/optimize");
    const res = await fetch(endpoint,{method:"POST",body:form});
    const started = await res.json().catch(()=>({}));
    if (!res.ok || !started.job_id) throw new Error(started.error || "transport");
    // Bind polling to the server that accepted the job, even if the application mode later changes.
    const url = new URL(encodeURIComponent(started.job_id), new URL(endpoint, location.href));
    for (;;) {
      const response = await fetch(url,{cache:"no-store"});
      if (!response.ok) throw new Error(response.status === 404 ? "unknown_job" : "transport");
      const msg = await response.json();
      if (msg.status === "failed") throw new Error(msg.error || "transport");
      if (msg.result) return msg.result;
      if (active === "native") {
        status = () => name(labels[msg.stage] ? msg.stage : "queued");
        updateStatus();
      }
      await new Promise(resolve=>setTimeout(resolve,1200));
    }
  }
  async function run(ev) {
    ev.preventDefault();
    if (!mounted) {await activate(); return;}
    const mode = active;
    if (mode === "native" && (busy || !context?.serverMode())) return;
    delete reports[mode]; showResults();
    try {
      if (mode === "native") {
        busy = true; status = () => name("queued"); updateStatus();
        reports.native = await runNative();
      } else {
        const search = mode === "strategies" ? window.OlivieOptimizer.searchStrategies : window.OlivieOptimizer.searchForecasts;
        reports[mode] = search(data,config());
      }
      if (active === mode) status = () => tr("Search complete.","Подбор завершён.");
    } catch (error) {
      const msg = error instanceof TypeError ? "transport" : error.message;
      if (active === mode) status = () => readableError(msg);
    } finally {
      if (mode === "native") busy = false;
      if (active === mode) {updateStatus(); showResults();}
    }
  }
  $("opt-form").addEventListener("submit",run);
  // The buttons can be clicked while the measured accounts are still downloading.
  document.querySelectorAll("[data-opt-mode]").forEach(b => b.addEventListener("click",() => {
    active = b.dataset.optMode;
    if (mounted) status = null;
    present();
  }));
  document.addEventListener("olivie:localechange",translate);
  window.OlivieOptimizerUI = {
    setLabComparison(receipt) {labComparison = receipt; showLabComparison();},
    configure(params) {context = params;},
    activate,
    runtimeChanged() {if (mounted) updateStatus();},
  };
})();
