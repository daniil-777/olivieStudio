// Stable method links from the public Studio. The descriptions explain the ideas in plain language.
const methods = [
  ["book-homog", "Scale-aware book models", "A model reads the queues of buyers and sellers. Rescaling the inputs changes its response in a prescribed way."],
  ["rung1", "Single-book ensemble", "Several descriptions of book pressure share the forecasting work. A controller acts on the resulting estimate."],
  ["rung1-dv", "Two-book ensemble", "The predictor observes two markets. The controller can decide which book offers a more favorable trade."],
  ["flow-rule", "Order-flow rules", "A sequence of tests asks whether recent buying or selling pressure has persisted long enough to matter."],
  ["flow-pillar", "Flow with a refill check", "Recent orders can arrive in bursts. A refill check asks whether depleted liquidity is already returning."],
  ["ridge", "Ridge regression", "A weighted linear combination of inputs predicts the outcome. A penalty shrinks coefficients toward zero."],
  ["kramers", "Damped price motion", "Separate state variables describe a displacement and its velocity. Friction lets a brief shock fade."],
  ["telegraph", "Finite-speed propagation", "A wave equation represents a disturbance that travels over time instead of appearing everywhere at once."],
  ["lob9-de4", "Book and dynamics ensembles", "A book ensemble and a dynamics ensemble contribute different descriptions of the same market state."],
  ["lob-ts28", "Book with slow state", "Slow-moving summaries give a fast book forecast some context about recent market conditions."],
  ["five-day", "Short multi-session fit", "An estimator pools several trading sessions. More variety in the fit can help, but also changes which comparisons are fair."],
  ["n6-sv", "Text-gated market forecast", "A learned gate lets text adjust a market-only prediction. With a closed gate, the market prediction passes through."],
  ["n6-dv", "Text gate with venue choice", "Text adjusts the forecast while a separate controller chooses where to trade."],
  ["n6-nested", "Nested model selection", "An inner split chooses settings. A separate outer split measures the result of that choice."],
  ["n6-forward", "Expanding-time fit", "A strategy fits on an early interval, then predicts a later one. Expanding the fit preserves calendar order."],
  ["resattn-sv", "Book-guided text attention", "Current market features determine which text representations receive more weight in the forecast."],
  ["intraday-mood", "Intraday regime filter", "The model estimates a persistent market state. The controller considers that state before changing its position."],
  ["mm96-de-dv", "Multimodal planning across venues", "The forecast combines several information sources. A dynamic program compares the expected value of actions at each venue."],
  ["mm96-de-sv", "Multimodal planning on one venue", "A controller may prefer to wait when the predicted benefit of acting now is small."],
  ["rung5", "Horizon-specific planning", "Separate forecast heads estimate outcomes at different horizons. Longer-lived signals can support different actions from brief ones."],
  ["rung4", "Single-venue planning control", "Restricting the available actions helps measure how much of a strategy comes from routing."],
  ["resattn-multi-dv", "Residual attention with routing", "Attention adds a learned adjustment to the market forecast. Venue choice happens after forecasting."],
  ["router", "Router using settled outcomes", "The router updates the balance between existing forecasts as their past predictions become measurable."],
  ["router-bank", "Fixed routing reference", "A frozen mixture provides a reference for deciding whether a changing router adds value."],
  ["mood-hjb", "State-aware inventory control", "A value calculation weighs trading now against holding inventory while the market state evolves."],
  ["market-mood", "Persistent regime estimation", "Switching states carries a cost, so one unusual observation need not change the inferred regime."],
  ["iql", "Implicit Q-learning", "An offline value estimate emphasizes relatively good actions in the data. A policy can favor those actions without freely extrapolating."],
  ["scpi", "Supported policy iteration", "A policy improves within actions supported by recorded experience. A reference policy covers poorly observed cases."],
  ["rl-pillar", "Distributional control", "A critic estimates a distribution of possible outcomes so the controller can account for more than the average payoff."],
  ["runtime", "Portable inference", "A common model representation lets two runtimes evaluate the same predictor. Numerical agreement and elapsed time measure different things."],
  ["ref9", "Reference forecast bank", "Several model families see the same decision from different perspectives. Their mixture supplies a baseline forecast."],
  ["tree", "Symmetric trees with linear leaves", "Tree splits select a region of feature space. A small linear model supplies the prediction within each region."],
  ["ref-tree", "Trees added to an ensemble", "A tree forecast contributes alongside other model families. It can capture interactions that a linear combination of features misses."],
  ["equal10", "Equal family weights", "Each family gets the same share of the blend, so adding models inside one family does not give that family more votes."],
  ["xl", "Supervised entry thresholds", "Paper accounts try several entry thresholds. A live policy periodically chooses among them using completed outcomes."],
  ["l", "One entry controller", "A calibrated forecast feeds one inventory controller. This provides a simpler comparison for a policy with a supervisor."],
  ["m", "Linear and tree student", "A small linear model and a tree model learn to approximate a larger forecasting ensemble."],
  ["s", "Linear student", "A single regularized linear model imitates the larger teacher. Its coefficients make inference inexpensive."],
  ["lowcharge", "Disagreement hurdle", "Forecasts that disagree can raise the hurdle for trading, even when their average points in one direction."],
  ["stu1", "Single neural student", "A neural network learns to reproduce the forecasts of a larger teacher."],
  ["stu4", "Multiple students", "Averaging several student networks can reduce variability across individual fits."],
  ["selector-online", "Adaptive model selection", "An initial selection narrows the candidates. Later, completed observations can adjust how their predictions are used."],
  ["selector-static", "Fixed model selection", "The selection and weights are frozen after fitting, making this a reference for online adaptation."],
  ["v43a", "Robust averaging", "Iterative reweighting reduces the influence of forecasts that lie far from the rest of the group."],
  ["v43p", "Participation pacing", "A feedback controller adjusts trading activity using the difference between a target rate and the observed rate."],
  ["fam03q", "Adaptive final layer", "Updating only the last prediction layer can react quickly. Correlated observations can also make it react too strongly."],
  ["probnet", "Probabilistic stacking", "A network combines several forecasts into a distribution. A sharper fitted distribution can still give worse trading decisions."],
  ["probgate", "Uncertainty gate", "A confidence requirement can suppress uncertain trades and discard some worthwhile trades as well."],
  ["t2", "Burst-aware calibration", "Reducing repeated observations from the same burst changes the influence of intense trading episodes on a fit."],
  ["fusion", "Combining training scopes", "Forecasts fitted over different histories can be blended. The resulting system inherits the data requirements of both."],
];

const list = document.getElementById("method-list");
const query = document.getElementById("query");
for (const [slug, title, description] of methods) {
  const article = document.createElement("article");
  article.id = slug;
  const heading = document.createElement("h3"), link = document.createElement("a");
  link.href = "#" + slug; link.textContent = title; heading.append(link);
  const text = document.createElement("p"); text.textContent = description;
  article.append(heading, text);
  list.append(article);
}
function filter() {
  const term = query.value.toLowerCase().trim();
  let visible = 0;
  for (const article of list.children) {
    article.hidden = !(article.id + " " + article.textContent.toLowerCase()).includes(term);
    if (!article.hidden) visible++;
  }
  document.getElementById("match-count").textContent = visible + " of " + methods.length + " methods";
}
function followLink() {
  // The original guide linked its three parts to these starting methods.
  const groups = {"part-1": "book-homog", "part-2": "mm96-de-dv", "part-3": "equal10",
    "part-g": "chapter-g1-what-worked-math", "chapter-0-foundations": "lab-rules",
    "chapter-4-capstone": "read-run"};
  const slug = location.hash.slice(1);
  const item = document.getElementById(groups[slug] || slug);
  if (item) { query.value = ""; filter(); item.scrollIntoView(); }
}
query.addEventListener("input", filter);
document.addEventListener("olivie:localechange", filter);
document.addEventListener("olivie:localeready", filter);
window.addEventListener("hashchange", followLink);
filter(); followLink();
