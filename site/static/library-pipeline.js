/* The recorded-session path and the optional research tools use the same
 * component in Studio and the book. All displayed terms are authored locally. */
(() => {
  "use strict";

  const repository = "https://github.com/daniil-777/tradingOlivie/blob/main/src/trading_olivie/";
  const book = (id, en, ru) => ({ type: "book", id, en, ru });
  const studio = (id, en, ru) => ({ type: "studio", id, en, ru });
  const source = (id, name) => ({ type: "source", id, en: name, ru: name });

  // Each edition uses [stage label, explanation, input, output]. The first six
  // stages follow one recorded session. Each optional tool names its related stage.
  const stages = [
    {
      id: "recordings",
      en: ["Recordings", "Read the two exchanges’ historical feeds. Keep the exchange timestamp and the time each message reached the observer.",
        "Timestamped order-book updates and trades from BitMEX and Deribit.", "A day of market events for each venue, with its price tick and contract lot size."],
      ru: ["Рыночные записи", "Загрузчик читает историю двух бирж. Для каждого сообщения он сохраняет время события на бирже и время, когда сообщение получил наблюдатель.",
        "Обновления стакана и сделки BitMEX и Deribit с временными метками.", "События торгового дня по каждой бирже, шаг цены и размер лота контракта."],
      links: [book("chapter-0-foundations", "Market data and clocks", "Рыночные данные и часы"), source("data/raw_loader.py", "raw_loader.py"), source("engine/tapes.py", "DayTapes")],
    },
    {
      id: "features",
      en: ["Causal features", "Build the model’s view from messages already received. Order-book depth and trade flow describe the market. Optional news enters when it becomes available.",
        "Received bid and ask quotes, displayed sizes, trades and optional timestamped news.", "A time-aligned vector of observable features for each decision."],
      ru: ["Признаки", "Признаки строятся по уже полученным сообщениям. Глубина стакана и поток сделок описывают рынок. Если используются новости, текст учитывается с момента, когда он стал доступен.",
        "Полученные цены и объёмы заявок, сделки и, при наличии, новости с временными метками.", "Вектор признаков, известных к моменту каждого решения."],
      links: [book("news-attribution", "How news enters a forecast", "Как новости попадают в прогноз"), source("processors/orderbook.py", "OrderBookFeatureExtractor"), source("processors/multimodal_sync.py", "multimodal_sync.py")],
    },
    {
      id: "models",
      en: ["Forecasts", "Load a fitted model from the registry and score the current features. Ridge regression, tree ensembles and neural networks can express the same forecasting task differently.",
        "The features at decision time, model configuration and fitted weights.", "A forecast for the model’s horizon, such as a signed price-movement score."],
      ru: ["Прогнозы", "Реестр загружает обученную модель, которая оценивает текущие признаки. Для одной задачи прогноза можно использовать гребневую регрессию, ансамбль деревьев или нейросеть.",
        "Признаки на момент решения, конфигурация модели и обученные веса.", "Прогноз на заданный горизонт, например оценка направления и величины движения цены."],
      links: [book("ridge", "Ridge model in the book", "Гребневая регрессия в книге"), source("models/auto.py", "AutoModel")],
    },
    {
      id: "policy",
      en: ["Order policy", "The controller combines the forecast with current inventory, prices and trading costs. A calibrated expected return can guide the choice to buy, sell or wait.",
        "Forecast, current holdings, observable book, applicable fees and risk limits.", "A proposed order with venue, side and size, or a decision to wait."],
      ru: ["Выбор заявки", "Контроллер учитывает прогноз, текущую позицию, цены и торговые издержки. Калиброванная оценка доходности помогает решить, покупать, продавать или ждать.",
        "Прогноз, позиция, видимый стакан, комиссии и ограничения по риску.", "Предложение заявки с биржей, стороной и объёмом либо решение подождать."],
      links: [book("chapter-g5-simplified-math-and-trust", "From forecast to order", "От прогноза к заявке"), source("controllers/auto.py", "AutoController"), source("calibration/calibrator.py", "JointLeverageCalibrator")],
    },
    {
      id: "execution",
      en: ["Order execution", "Replay checks whether the order is admissible. After the one-way delay, it walks the depth available at the exchange. A partial fill changes inventory when the acknowledgement arrives.",
        "Proposed orders, exchange book, wire delay, order limits and outstanding acknowledgements.", "Executed quantities and prices, with submission, execution and acknowledgement times."],
      ru: ["Исполнение", "Симулятор проверяет заявку. С учётом задержки до биржи он исполняет доступный объём по уровням стакана. Контроллер видит изменение позиции после получения подтверждения, в том числе при частичном исполнении.",
        "Предложенные заявки, стакан на бирже, сетевая задержка, лимиты и ожидаемые подтверждения.", "Цены и объёмы исполнения, время отправки заявки, исполнения и получения подтверждения."],
      links: [book("chapter-g5-simplified-math-and-trust", "How the replay treats a fill", "Как симулятор учитывает исполнение"), source("engine/session.py", "Session"), source("engine/book.py", "VenueBook")],
    },
    {
      id: "ledger",
      en: ["Cash ledger", "Each fill changes the USD position and contributes cash and fees in BTC. When both venues close flat, the sum of these cash flows gives the account’s net profit or loss.",
        "Venue, side, filled USD notional, execution price and taker fee for every fill.", "Net BTC, fees, turnover and the final and peak USD position for each fee-and-delay scenario."],
      ru: ["Учёт сделок", "Каждое исполнение меняет позицию в долларах и отражается на балансе в BTC с учётом комиссии. Когда обе позиции закрыты, сумма денежных потоков даёт чистую прибыль или убыток счёта.",
        "Биржа, сторона, исполненный номинал в долларах, цена и комиссия тейкера по каждой сделке.", "Чистый результат в BTC, комиссии, оборот, а также конечная и пиковая позиции в долларах для каждого сценария комиссий и задержки."],
      links: [book("chapter-g5-simplified-math-and-trust", "Fees and net BTC", "Комиссии и чистый результат в BTC"), source("engine/ledger.py", "fill_cash"), source("researcher_test_solution.py", "verify_exact_inverse_pnl_formula")],
    },
    {
      id: "training", related: "models",
      en: ["Train a model", "Fit weights on historical examples before using the model on a later window. Time-block splits can reserve a gap between fit and validation observations.",
        "Training features and targets, a model configuration and a temporal split.", "Fitted weights and validation results. The saved model can then produce forecasts."],
      ru: ["Обучение", "Веса обучаются на исторических примерах до применения модели на последующем отрезке. При разбиении по времени можно оставить зазор между обучающей и проверочной выборками.",
        "Обучающие признаки и целевые значения, конфигурация модели и разбиение по времени.", "Обученные веса и результаты проверки. Сохранённая модель готова к прогнозированию."],
      links: [studio("finetune", "Open the training lab", "Открыть лабораторию обучения"), source("trainer/trainer.py", "OlivieTrainer"), source("data/splits.py", "make_oneday_purged_blocks")],
    },
    {
      id: "selection", related: "policy",
      en: ["Model selection", "Compare candidates on validation blocks. A separate grid search tests controller settings under the chosen execution scenarios.",
        "Candidate forecasts or policies, validation data and the selection metric.", "A selected model, a combination of scores or a set of controller parameters."],
      ru: ["Подбор моделей", "Селектор сравнивает кандидатов на проверочных блоках. Отдельный поиск по сетке оценивает параметры контроллера при выбранных условиях исполнения.",
        "Прогнозы или стратегии-кандидаты, проверочные данные и критерий выбора.", "Выбранная модель, комбинация прогнозов или параметры контроллера."],
      links: [studio("optimizer", "Open the model optimizer", "Открыть подбор моделей"), source("selection/selector.py", "AdaptiveMethodSelector"), source("trainer/controller_optim.py", "optimize_hjb_controller")],
    },
    {
      id: "export", related: "models",
      en: ["Export", "Export a supported fitted model to ONNX or package a supported strategy for the native C++ runtime. The export target determines which components travel with the weights.",
        "Fitted weights, feature layout and export settings for a supported model or strategy.", "An ONNX graph or a C++ strategy bundle for inference outside the Python training process."],
      ru: ["Экспорт", "Поддерживаемую обученную модель можно экспортировать в ONNX, а стратегию — собрать для исполнения на C++. Состав пакета зависит от формата экспорта.",
        "Обученные веса, порядок признаков и параметры экспорта поддерживаемой модели или стратегии.", "Граф ONNX или пакет стратегии для C++, пригодный для расчёта прогнозов вне обучающего процесса Python."],
      links: [source("export/onnx_exporter.py", "onnx_exporter.py"), source("export/cpp_bridge.py", "cpp_bridge.py")],
    },
    {
      id: "analysis", related: "ledger",
      en: ["Compare results", "Compare methods using the same fit scope, day, fees and delay. The account ledger supplies net BTC. A position or equity trace also shows when the result accumulated.",
        "Comparable scenario accounts and their intraday position and equity histories.", "Method comparisons and charts of net BTC and exposure over the session."],
      ru: ["Сравнение", "Методы сопоставляют при одинаковых данных обучения, дне проверки, комиссиях и задержке. Чистый результат берут из учёта сделок. Графики позиции и капитала показывают, когда он сформировался.",
        "Сопоставимые результаты счетов по сценариям и внутридневная история позиций и капитала.", "Сравнение методов и графики чистого результата в BTC и открытой позиции за сессию."],
      links: [studio("benchmarks", "Open the method benchmarks", "Открыть сравнение методов"), book("chapter-g0-methods-at-a-glance", "What helped and what didn’t", "Что помогло и что не помогло"), source("visualization/plots.py", "plot_session_pnl_and_position")],
    },
  ];

  const copy = {
    en: { title: "Library pipeline", intro: "Follow a market recording through to net profit or loss in bitcoin (BTC). Select a block to see its inputs and outputs.",
      replay: "Recorded session", optional: "Optional workflows", group: "Library stages and optional workflows", input: "Input", output: "Output", related: "Related stage", references: "Read more", full: "Full architecture diagram", server: "Server connection and telemetry" },
    ru: { title: "Конвейер библиотеки", intro: "Проследите путь от записи рынка до чистой прибыли или убытка в биткоинах (BTC). Выберите блок, чтобы увидеть его входные данные и результат.",
      replay: "Воспроизведение сессии", optional: "Дополнительные задачи", group: "Этапы работы библиотеки и дополнительные задачи", input: "Входные данные", output: "Результат", related: "Связанный этап", references: "Подробнее", full: "Полная схема библиотеки", server: "Подключение к серверу и телеметрия" },
  };
  let nextId = 0;

  function element(tag, className, text) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text) node.textContent = text;
    return node;
  }

  class LibraryPipeline extends HTMLElement {
    connectedCallback() {
      this.setAttribute("translate", "no");
      if (!this.uid) this.initialize();
      this.refresh = () => this.render();
      document.addEventListener("olivie:localechange", this.refresh);
      this.render();
    }

    disconnectedCallback() {
      document.removeEventListener("olivie:localechange", this.refresh);
    }

    initialize() {
      this.uid = "library-pipeline-" + ++nextId;
      const requested = new URLSearchParams(window.location.search).get("stage");
      this.selected = stages.find(stage => stage.id === requested) || stages[0];
      this.buttons = new Map();
      // Native buttons activate with Enter or Space. The tablist also supports
      // arrow, Home and End keys, so the whole diagram is one keyboard stop.
      this.innerHTML = `<section class="pipeline-sheet">
        <header class="pipeline-heading"><h2></h2><p></p></header>
        <div class="pipeline-layout"><div class="pipeline-graph" role="tablist">
          <div class="pipeline-group-label" data-group="core"></div><div class="pipeline-path" role="presentation"></div>
          <div class="pipeline-group-label pipeline-optional-label" data-group="optional"></div><div class="pipeline-branches" role="presentation"></div>
        </div><section class="pipeline-detail" role="tabpanel" tabindex="0"></section></div>
        <footer class="pipeline-footer"><details class="pipeline-full"><summary></summary><olivie-overview-figure kind="sdk-architecture"></olivie-overview-figure></details></footer></section>`;
      this.panel = this.querySelector(".pipeline-detail");
      this.panel.id = this.uid + "-detail";
      this.tablist = this.querySelector(".pipeline-graph");
      this.inBook = Boolean(this.closest("#chapter-0-foundations"));
      for (const stage of stages) {
        const branch = Boolean(stage.related);
        const tile = element("div", "pipeline-tile");
        tile.dataset.block = stage.id;
        tile.setAttribute("role", "presentation");
        const button = element("button", branch ? "pipeline-branch-button" : "pipeline-stage-button");
        button.type = "button";
        button.dataset.stage = stage.id;
        button.id = this.uid + "-" + stage.id;
        button.setAttribute("role", "tab");
        button.setAttribute("aria-controls", this.panel.id);
        tile.append(button);
        if (!branch && stage.id !== "ledger") {
          const arrow = element("span", "pipeline-wire", "→");
          arrow.setAttribute("aria-hidden", "true");
          tile.append(arrow);
        }
        this.querySelector(branch ? ".pipeline-branches" : ".pipeline-path").append(tile);
        this.buttons.set(stage.id, button);
      }
      if (!this.inBook) {
        const link = element("a", "pipeline-server");
        link.href = "#arch-mode-bridge-card";
        this.querySelector(".pipeline-footer").append(link);
      }
      this.addEventListener("click", event => {
        const button = event.target.closest("[data-stage], [data-related]");
        if (button) {
          const related = button.hasAttribute("data-related");
          this.select(button.dataset.stage || button.dataset.related, related);
          // On a phone the details follow the graph. A tap reveals the answer
          // if the heading would otherwise stay below the viewport.
          if (!related && event.detail && matchMedia("(max-width: 650px)").matches &&
              this.panel.getBoundingClientRect().top > window.innerHeight - 72) {
            this.panel.scrollIntoView({block: "start", behavior: "instant"});
          }
        }
        const tab = event.target.closest("a[data-studio-tab]");
        if (tab && location.hash === tab.hash && !event.metaKey && !event.ctrlKey && !event.shiftKey && !event.altKey) {
          // The Studio may have switched tab since this fragment was written.
          document.getElementById("tab-btn-" + tab.dataset.studioTab)?.click();
        }
      });
      this.tablist.addEventListener("keydown", event => {
        const button = event.target.closest("[data-stage]");
        if (!button) return;
        const current = stages.findIndex(stage => stage.id === button.dataset.stage);
        let next;
        switch (event.key) {
          case "Home": next = 0; break;
          case "End": next = stages.length - 1; break;
          case "ArrowRight":
          case "ArrowDown": next = (current + 1) % stages.length; break;
          case "ArrowLeft":
          case "ArrowUp": next = (current + stages.length - 1) % stages.length; break;
          default: return;
        }
        event.preventDefault();
        this.select(stages[next].id, true);
      });
    }

    select(id, focus) {
      const stage = stages.find(item => item.id === id);
      if (!stage) return;
      this.selected = stage;
      // README links open individual blocks. Preserve the current tab, language
      // and book anchor when a reader copies the address after choosing another.
      const url = new URL(window.location.href);
      url.searchParams.set("stage", id);
      history.replaceState(history.state, "", url);
      this.renderDetail();
      if (focus) this.buttons.get(id).focus({preventScroll: false});
    }

    render() {
      this.lang = document.documentElement.lang === "ru" ? "ru" : "en";
      const t = copy[this.lang];
      this.querySelector(".pipeline-heading h2").textContent = t.title;
      this.querySelector(".pipeline-heading p").textContent = t.intro;
      this.querySelector('[data-group="core"]').textContent = t.replay;
      this.querySelector('[data-group="optional"]').textContent = t.optional;
      this.querySelector(".pipeline-full summary").textContent = t.full;
      const server = this.querySelector(".pipeline-server");
      if (server) server.textContent = t.server;
      this.tablist.setAttribute("aria-label", t.group);
      for (const stage of stages) this.buttons.get(stage.id).textContent = stage[this.lang][0];
      this.renderDetail();
    }

    renderDetail() {
      const stage = this.selected;
      const t = copy[this.lang];
      const [title, explanation, input, output] = stage[this.lang];
      for (const [id, button] of this.buttons) {
        button.tabIndex = id === stage.id ? 0 : -1;
        button.setAttribute("aria-selected", String(id === stage.id));
        button.classList.toggle("pipeline-associated", stage.related === id);
      }
      this.panel.setAttribute("aria-labelledby", this.buttons.get(stage.id).id);
      const heading = element("h3", "", title);
      const definition = element("dl", "pipeline-io");
      for (const [term, value] of [[t.input, input], [t.output, output]]) {
        const row = element("div");
        row.append(element("dt", "", term), element("dd", "", value));
        definition.append(row);
      }
      this.panel.replaceChildren(heading, element("p", "", explanation), definition);
      if (stage.related) {
        const relation = element("div", "pipeline-relation");
        const button = element("button", "", this.buttons.get(stage.related).textContent);
        button.type = "button";
        button.dataset.related = stage.related;
        relation.append(element("span", "", t.related), button);
        this.panel.append(relation);
      }
      const references = element("nav", "pipeline-links");
      references.setAttribute("aria-label", t.references);
      for (const ref of stage.links) {
        const link = element("a", ref.type === "source" ? "pipeline-source" : "", ref[this.lang]);
        if (ref.type === "source") {
          link.href = repository + ref.id;
        } else if ((ref.type === "book") === this.inBook) {
          link.setAttribute("href", "#" + ref.id);
          if (ref.type === "studio") link.dataset.studioTab = ref.id;
        } else {
          const url = new URL(ref.type === "book" ? "book.html" : "index.html", document.baseURI);
          url.searchParams.set("lang", this.lang);
          url.hash = ref.id;
          link.href = url.href;
        }
        references.append(link);
      }
      this.panel.append(references);
    }
  }

  customElements.define("olivie-library-pipeline", LibraryPipeline);
})();
