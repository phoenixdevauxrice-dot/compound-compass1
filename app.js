const form = document.getElementById("forecastForm");

const contributionFrequencyInput = document.getElementById("contributionFrequency");
const contributionAmountInput = document.getElementById("contributionAmount");
const contributionAmountLabel = document.getElementById("contributionAmountLabel");
const budgetNormalizeInput = document.getElementById("budgetNormalize");
const contributionModeSummaryEl = document.getElementById("contributionModeSummary");
const yearsInput = document.getElementById("years");
const projectionStartDateInput = document.getElementById("projectionStartDate");
const annualReturnInput = document.getElementById("annualReturn");
const startingAmountInput = document.getElementById("startingAmount");
const annualStepUpInput = document.getElementById("annualStepUp");
const inflationRateInput = document.getElementById("inflationRate");
const platformFeeInput = document.getElementById("platformFee");
const fundFeeInput = document.getElementById("fundFee");
const tradingFeeInput = document.getElementById("tradingFee");
const taxModeInput = document.getElementById("taxMode");
const taxableDragInput = document.getElementById("taxableDrag");
const taxDragField = document.getElementById("taxDragField");
const sequenceModeInput = document.getElementById("sequenceMode");
const lowOffsetInput = document.getElementById("lowOffset");
const highOffsetInput = document.getElementById("highOffset");
const volatilityInput = document.getElementById("volatility");
const simulationRunsInput = document.getElementById("simulationRuns");
const targetValueInput = document.getElementById("targetValue");
const milestoneTargetsInput = document.getElementById("milestoneTargets");
const withdrawalYearsInput = document.getElementById("withdrawalYears");
const withdrawalAmountInput = document.getElementById("withdrawalAmount");
const withdrawalReturnInput = document.getElementById("withdrawalReturn");
const withdrawalInflationInput = document.getElementById("withdrawalInflation");
const comparisonEnabledInput = document.getElementById("comparisonEnabled");
const comparisonConfig = document.getElementById("comparisonConfig");
const planBFrequencyInput = document.getElementById("planBFrequency");
const planBAmountInput = document.getElementById("planBAmount");
const planBAnnualReturnInput = document.getElementById("planBAnnualReturn");
const planBStartingAmountInput = document.getElementById("planBStartingAmount");
const planBStepUpInput = document.getElementById("planBStepUp");
const currencyInput = document.getElementById("currency");
const localeInput = document.getElementById("locale");
const chartViewInput = document.getElementById("chartView");
const chartZoomInput = document.getElementById("chartZoom");
const oneOffTableBody = document.getElementById("oneOffTableBody");
const scheduleTableBody = document.getElementById("scheduleTableBody");
const addOneOffRowBtn = document.getElementById("addOneOffRow");
const addScheduleRowBtn = document.getElementById("addScheduleRow");
const validationMessage = document.getElementById("validationMessage");

const totalContributedEl = document.getElementById("totalContributed");
const futureValueEl = document.getElementById("futureValue");
const growthValueEl = document.getElementById("growthValue");
const realFutureValueEl = document.getElementById("realFutureValue");
const realGrowthValueEl = document.getElementById("realGrowthValue");
const netAnnualRateEl = document.getElementById("netAnnualRate");
const lowCaseEl = document.getElementById("lowCase");
const baseCaseEl = document.getElementById("baseCase");
const highCaseEl = document.getElementById("highCase");
const mcP10El = document.getElementById("mcP10");
const mcP50El = document.getElementById("mcP50");
const mcP90El = document.getElementById("mcP90");
const assumptionNoteEl = document.getElementById("assumptionNote");
const goalSeekSummaryEl = document.getElementById("goalSeekSummary");
const withdrawalSummaryEl = document.getElementById("withdrawalSummary");
const milestoneListEl = document.getElementById("milestoneList");
const yearlyHeaderEl = document.getElementById("yearlyHeader");
const yearlyRowsEl = document.getElementById("yearlyRows");
const comparisonSummaryEl = document.getElementById("comparisonSummary");
const comparePlanAEl = document.getElementById("comparePlanA");
const comparePlanBEl = document.getElementById("comparePlanB");
const compareDiffEl = document.getElementById("compareDiff");

const chartWrap = document.getElementById("chartWrap");
const chartEl = document.getElementById("growthChart");
const chartTooltipEl = document.getElementById("chartTooltip");

const planNameInput = document.getElementById("planName");
const savePlanBtn = document.getElementById("savePlanBtn");
const loadPlanBtn = document.getElementById("loadPlanBtn");
const deletePlanBtn = document.getElementById("deletePlanBtn");
const savedPlanSelect = document.getElementById("savedPlanSelect");
const saveStatusEl = document.getElementById("saveStatus");

const reminderEnabledInput = document.getElementById("reminderEnabled");
const reminderStartDateInput = document.getElementById("reminderStartDate");
const markContributionBtn = document.getElementById("markContributionBtn");
const notifyPermissionBtn = document.getElementById("notifyPermissionBtn");
const reminderStatusEl = document.getElementById("reminderStatus");

const exportCsvBtn = document.getElementById("exportCsvBtn");
const exportPdfBtn = document.getElementById("exportPdfBtn");
const presetButtons = Array.from(document.querySelectorAll(".preset-btn"));

const FREQUENCIES = {
  daily: { label: "Daily", periodsPerYear: 365 },
  weekly: { label: "Weekly", periodsPerYear: 52 },
  fortnightly: { label: "Fortnightly", periodsPerYear: 26 },
  monthly: { label: "Monthly", periodsPerYear: 12 },
  quarterly: { label: "Quarterly", periodsPerYear: 4 },
  yearly: { label: "Yearly", periodsPerYear: 1 },
};

const PRESETS = {
  cautious: { annualReturn: 4.0, volatility: 8.0, lowOffset: -1.5, highOffset: 1.5 },
  balanced: { annualReturn: 5.5, volatility: 12.0, lowOffset: -2.0, highOffset: 2.0 },
  growth: { annualReturn: 7.0, volatility: 16.0, lowOffset: -3.0, highOffset: 3.0 },
};

const STORAGE_KEYS = {
  plans: "pocket_compounder_plans_v2",
  contributions: "pocket_compounder_contribution_log_v2",
  reminderState: "pocket_compounder_reminder_state_v2",
};

let latestComputation = null;
let savedPlans = [];

function todayIsoDate() {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, "0");
  const day = String(now.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

function toLocalIsoDate(date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

function parseNumber(value, fallback = 0) {
  const parsed = Number.parseFloat(value);
  return Number.isFinite(parsed) ? parsed : fallback;
}

function parseInteger(value, fallback = 0) {
  const parsed = Number.parseInt(value, 10);
  return Number.isFinite(parsed) ? parsed : fallback;
}

function clamp(value, min, max) {
  return Math.min(max, Math.max(min, value));
}

function getFrequencyConfig(key) {
  return FREQUENCIES[key] || FREQUENCIES.monthly;
}

function getMoneyFormatter(locale, currency) {
  return new Intl.NumberFormat(locale, {
    style: "currency",
    currency,
    maximumFractionDigits: 0,
  });
}

function formatMoney(value, locale, currency) {
  return getMoneyFormatter(locale, currency).format(value);
}

function parseDateOnly(dateStr) {
  if (!dateStr) {
    return null;
  }
  const date = new Date(`${dateStr}T00:00:00`);
  if (Number.isNaN(date.getTime())) {
    return null;
  }
  return date;
}

function addFrequencyToDate(date, frequencyKey, count = 1) {
  const next = new Date(date.getTime());
  if (frequencyKey === "daily") {
    next.setDate(next.getDate() + count);
    return next;
  }
  if (frequencyKey === "weekly") {
    next.setDate(next.getDate() + 7 * count);
    return next;
  }
  if (frequencyKey === "fortnightly") {
    next.setDate(next.getDate() + 14 * count);
    return next;
  }
  if (frequencyKey === "monthly") {
    next.setMonth(next.getMonth() + count);
    return next;
  }
  if (frequencyKey === "quarterly") {
    next.setMonth(next.getMonth() + 3 * count);
    return next;
  }
  next.setFullYear(next.getFullYear() + count);
  return next;
}

function getContributionByMode(amountInput, frequencyConfig, budgetNormalize) {
  if (budgetNormalize) {
    const annualBudget = amountInput * 12;
    return {
      grossPerPeriod: annualBudget / frequencyConfig.periodsPerYear,
      annualOutOfPocket: annualBudget,
      modeText: `Using ${amountInput.toFixed(2)} as monthly budget.`,
    };
  }

  return {
    grossPerPeriod: amountInput,
    annualOutOfPocket: amountInput * frequencyConfig.periodsPerYear,
    modeText: `Using ${amountInput.toFixed(2)} per ${frequencyConfig.label.toLowerCase()} contribution.`,
  };
}

function computeNetAnnualRate(grossAnnualRate, platformFee, fundFee, taxMode, taxableDrag) {
  const taxDrag = taxMode === "taxable" ? taxableDrag : 0;
  const net = grossAnnualRate - platformFee - fundFee - taxDrag;
  return clamp(net, -95, 60);
}

function clampAnnualDecimal(rateDecimal) {
  return clamp(rateDecimal, -0.95, 0.8);
}

function buildAnnualReturnSeries(meanRatePercent, years, mode) {
  const annualRate = meanRatePercent / 100;
  const safeYears = Math.max(1, parseInteger(years, 1));
  const baseline = new Array(safeYears).fill(annualRate);

  if (mode === "flat") {
    return baseline;
  }

  if (mode === "early-dip" || mode === "late-dip") {
    const adjustments = new Array(safeYears).fill(0);
    if (safeYears === 1) {
      adjustments[0] = -0.08;
    } else {
      const dipA = -0.12;
      const dipB = -0.07;
      const compensation = -(dipA + dipB);
      const spreadCount = Math.max(1, safeYears - 2);
      const spread = compensation / spreadCount;
      for (let i = 0; i < safeYears; i += 1) {
        adjustments[i] = spread;
      }
      if (mode === "early-dip") {
        adjustments[0] = dipA;
        adjustments[1] = dipB;
      } else {
        adjustments[safeYears - 2] = dipB;
        adjustments[safeYears - 1] = dipA;
      }
    }

    return baseline.map((value, idx) => clampAnnualDecimal(value + adjustments[idx]));
  }

  const randomAdjustments = [];
  for (let i = 0; i < safeYears; i += 1) {
    randomAdjustments.push((Math.random() * 2 - 1) * 0.08);
  }
  const average = randomAdjustments.reduce((sum, v) => sum + v, 0) / safeYears;
  return baseline.map((value, idx) => clampAnnualDecimal(value + (randomAdjustments[idx] - average)));
}

function toPeriodIndex(startDateStr, eventDateStr, periodsPerYear, totalPeriods) {
  const startDate = parseDateOnly(startDateStr);
  const eventDate = parseDateOnly(eventDateStr);
  if (!startDate || !eventDate) {
    return null;
  }

  const dayMs = 24 * 60 * 60 * 1000;
  const diffDays = Math.floor((eventDate.getTime() - startDate.getTime()) / dayMs);
  if (diffDays < 0) {
    return null;
  }

  const daysPerPeriod = 365 / periodsPerYear;
  const period = Math.floor(diffDays / daysPerPeriod) + 1;
  if (period < 1 || period > totalPeriods) {
    return null;
  }

  return period;
}

function readOneOffRows() {
  const rows = Array.from(oneOffTableBody.querySelectorAll("tr"));
  return rows
    .map((row) => {
      const date = row.querySelector(".oneoff-date")?.value || "";
      const amount = parseNumber(row.querySelector(".oneoff-amount")?.value, 0);
      return { date, amount };
    })
    .filter((item) => item.date && item.amount > 0);
}

function readScheduleRows() {
  const rows = Array.from(scheduleTableBody.querySelectorAll("tr"));
  return rows
    .map((row) => {
      const startYear = parseInteger(row.querySelector(".schedule-start")?.value, 1);
      const endYear = parseInteger(row.querySelector(".schedule-end")?.value, 1);
      const multiplier = parseNumber(row.querySelector(".schedule-multiplier")?.value, 1);
      const pause = Boolean(row.querySelector(".schedule-pause")?.checked);
      return {
        startYear: Math.max(1, startYear),
        endYear: Math.max(1, endYear),
        multiplier: Math.max(0, multiplier),
        pause,
      };
    })
    .filter((rule) => rule.endYear >= rule.startYear);
}

function getScheduleForYear(rules, year) {
  let selected = null;
  for (const rule of rules) {
    if (year >= rule.startYear && year <= rule.endYear) {
      selected = rule;
    }
  }
  return selected;
}

function mapOneOffs(oneOffs, startDate, periodsPerYear, totalPeriods) {
  const periodMap = new Map();
  const yearMap = new Map();

  for (const item of oneOffs) {
    const periodIndex = toPeriodIndex(startDate, item.date, periodsPerYear, totalPeriods);
    if (!periodIndex) {
      continue;
    }

    periodMap.set(periodIndex, (periodMap.get(periodIndex) || 0) + item.amount);
    const yearIndex = Math.ceil(periodIndex / periodsPerYear);
    yearMap.set(yearIndex, (yearMap.get(yearIndex) || 0) + item.amount);
  }

  return { periodMap, yearMap };
}

function projectWithAnnualSeries(params) {
  const {
    grossPerPeriod,
    years,
    periodsPerYear,
    annualStepUpPercent,
    startingAmount,
    annualSeries,
    tradingFee,
    oneOffPeriodMap,
    scheduleRules,
    inflationRate,
  } = params;

  const totalPeriods = Math.max(1, Math.floor(years * periodsPerYear));
  const stepUpFactor = 1 + annualStepUpPercent / 100;

  let balance = startingAmount;
  let contributed = startingAmount;
  const timeline = [];

  for (let period = 1; period <= totalPeriods; period += 1) {
    const yearIndex = Math.min(annualSeries.length - 1, Math.floor((period - 1) / periodsPerYear));
    const yearNumber = yearIndex + 1;
    const scheduleRule = getScheduleForYear(scheduleRules, yearNumber);

    let grossContribution = grossPerPeriod * Math.pow(stepUpFactor, yearIndex);
    if (scheduleRule) {
      if (scheduleRule.pause) {
        grossContribution = 0;
      } else {
        grossContribution *= scheduleRule.multiplier;
      }
    }

    const netContribution = grossContribution > 0 ? Math.max(0, grossContribution - tradingFee) : 0;
    contributed += grossContribution;
    balance += netContribution;

    const oneOffAmount = oneOffPeriodMap.get(period) || 0;
    if (oneOffAmount > 0) {
      contributed += oneOffAmount;
      balance += oneOffAmount;
    }

    const periodicRate = Math.pow(1 + clampAnnualDecimal(annualSeries[yearIndex]), 1 / periodsPerYear) - 1;
    balance *= 1 + periodicRate;

    if (period % periodsPerYear === 0 || period === totalPeriods) {
      const timelineYear = period / periodsPerYear;
      const inflationFactor = Math.pow(1 + inflationRate / 100, timelineYear);
      timeline.push({
        year: timelineYear,
        contributed,
        balance,
        realBalance: balance / inflationFactor,
        realContributed: contributed / inflationFactor,
      });
    }
  }

  const finalRow = timeline[timeline.length - 1];
  return {
    contributed,
    balance,
    growth: balance - contributed,
    realBalance: finalRow.realBalance,
    realGrowth: finalRow.realBalance - finalRow.realContributed,
    timeline,
  };
}

function projectPlan(plan, shared) {
  const frequency = getFrequencyConfig(plan.frequency);
  const contributionConfig = getContributionByMode(plan.amount, frequency, shared.budgetNormalize);
  const netAnnualRate = computeNetAnnualRate(
    plan.annualReturn,
    shared.platformFee,
    shared.fundFee,
    shared.taxMode,
    shared.taxableDrag
  );

  const totalPeriods = shared.years * frequency.periodsPerYear;
  const mapped = mapOneOffs(shared.oneOffs, shared.startDate, frequency.periodsPerYear, totalPeriods);
  const sequenceSeries = buildAnnualReturnSeries(netAnnualRate, shared.years, shared.sequenceMode);

  const projection = projectWithAnnualSeries({
    grossPerPeriod: contributionConfig.grossPerPeriod,
    years: shared.years,
    periodsPerYear: frequency.periodsPerYear,
    annualStepUpPercent: plan.annualStepUp,
    startingAmount: plan.startingAmount,
    annualSeries: sequenceSeries,
    tradingFee: shared.tradingFee,
    oneOffPeriodMap: mapped.periodMap,
    scheduleRules: shared.scheduleRules,
    inflationRate: shared.inflationRate,
  });

  return {
    ...projection,
    netAnnualRate,
    frequency,
    contributionConfig,
    oneOffYearMap: mapped.yearMap,
    scheduleRules: shared.scheduleRules,
    years: shared.years,
    periodsPerYear: frequency.periodsPerYear,
    annualStepUp: plan.annualStepUp,
    startingAmount: plan.startingAmount,
    tradingFee: shared.tradingFee,
  };
}

function runScenario(plan, shared, annualRateOverride) {
  const scenarioPlan = { ...plan, annualReturn: annualRateOverride };
  return projectPlan(scenarioPlan, shared);
}

function normalRandom() {
  let u = 0;
  let v = 0;
  while (u === 0) {
    u = Math.random();
  }
  while (v === 0) {
    v = Math.random();
  }
  return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v);
}

function getAnnualContribForYear(planResult, yearIndex) {
  const year = yearIndex + 1;
  const rule = getScheduleForYear(planResult.scheduleRules, year);
  let grossPerPeriod = planResult.contributionConfig.grossPerPeriod * Math.pow(1 + planResult.annualStepUp / 100, yearIndex);

  if (rule) {
    if (rule.pause) {
      grossPerPeriod = 0;
    } else {
      grossPerPeriod *= rule.multiplier;
    }
  }

  const grossAnnual = grossPerPeriod * planResult.periodsPerYear;
  const netPerPeriod = grossPerPeriod > 0 ? Math.max(0, grossPerPeriod - planResult.tradingFee) : 0;
  const netAnnual = netPerPeriod * planResult.periodsPerYear;
  const oneOffAnnual = planResult.oneOffYearMap.get(year) || 0;

  return {
    grossAnnual: grossAnnual + oneOffAnnual,
    netAnnual: netAnnual + oneOffAnnual,
  };
}

function percentile(sortedValues, q) {
  if (!sortedValues.length) {
    return 0;
  }
  const index = (sortedValues.length - 1) * q;
  const lower = Math.floor(index);
  const upper = Math.ceil(index);
  if (lower === upper) {
    return sortedValues[lower];
  }
  const weight = index - lower;
  return sortedValues[lower] * (1 - weight) + sortedValues[upper] * weight;
}

function runMonteCarlo(planResult, runs, volatilityPercent) {
  const finalValues = [];
  const years = planResult.years;
  const mean = planResult.netAnnualRate / 100;
  const stdev = volatilityPercent / 100;

  for (let r = 0; r < runs; r += 1) {
    let balance = planResult.startingAmount;
    for (let yearIndex = 0; yearIndex < years; yearIndex += 1) {
      const annualContrib = getAnnualContribForYear(planResult, yearIndex);
      balance += annualContrib.netAnnual;
      const randomReturn = clampAnnualDecimal(mean + normalRandom() * stdev);
      balance *= 1 + randomReturn;
    }
    finalValues.push(balance);
  }

  finalValues.sort((a, b) => a - b);
  return {
    p10: percentile(finalValues, 0.1),
    p50: percentile(finalValues, 0.5),
    p90: percentile(finalValues, 0.9),
  };
}

function parseMilestones(text) {
  return text
    .split(",")
    .map((token) => parseNumber(token.trim(), NaN))
    .filter((value) => Number.isFinite(value) && value > 0)
    .sort((a, b) => a - b);
}

function computeMilestones(timeline, targets) {
  return targets.map((target) => {
    const hit = timeline.find((row) => row.balance >= target);
    return {
      target,
      year: hit ? hit.year : null,
    };
  });
}

function solveContributionForTarget(targetValue, plan, shared) {
  if (targetValue <= plan.startingAmount) {
    return 0;
  }

  const frequency = getFrequencyConfig(plan.frequency);
  const basePlan = { ...plan };
  let low = 0;
  let high = Math.max(50, targetValue / 10);

  for (let i = 0; i < 20; i += 1) {
    const testPlan = { ...basePlan, amount: high };
    const projected = projectPlan(testPlan, shared);
    if (projected.balance >= targetValue) {
      break;
    }
    high *= 2;
  }

  for (let i = 0; i < 45; i += 1) {
    const mid = (low + high) / 2;
    const testPlan = { ...basePlan, amount: mid };
    const projected = projectPlan(testPlan, shared);
    if (projected.balance >= targetValue) {
      high = mid;
    } else {
      low = mid;
    }
  }

  const requiredInputAmount = high;
  const monthlyEquivalent = shared.budgetNormalize
    ? requiredInputAmount
    : (requiredInputAmount * frequency.periodsPerYear) / 12;

  return { requiredInputAmount, monthlyEquivalent };
}

function simulateWithdrawal(startBalance, years, annualReturn, annualWithdrawal, withdrawalInflation) {
  let balance = startBalance;
  let depletedYear = null;

  for (let year = 1; year <= years; year += 1) {
    balance *= 1 + annualReturn / 100;
    const adjustedWithdrawal = annualWithdrawal * Math.pow(1 + withdrawalInflation / 100, year - 1);
    balance -= adjustedWithdrawal;
    if (balance <= 0) {
      depletedYear = year;
      balance = 0;
      break;
    }
  }

  return { finalBalance: balance, depletedYear };
}

function renderMilestones(milestones, locale, currency) {
  milestoneListEl.innerHTML = "";
  if (!milestones.length) {
    const li = document.createElement("li");
    li.textContent = "No valid milestones entered.";
    milestoneListEl.appendChild(li);
    return;
  }

  milestones.forEach((item) => {
    const li = document.createElement("li");
    if (item.year) {
      li.textContent = `${formatMoney(item.target, locale, currency)} around year ${item.year.toFixed(1)}`;
    } else {
      li.textContent = `${formatMoney(item.target, locale, currency)} not reached in selected horizon`;
    }
    milestoneListEl.appendChild(li);
  });
}

function renderYearlyTable(primary, secondary, compareEnabled, locale, currency) {
  if (compareEnabled) {
    yearlyHeaderEl.innerHTML = `
      <tr>
        <th>Year</th>
        <th>Plan A invested</th>
        <th>Plan A value</th>
        <th>Plan B invested</th>
        <th>Plan B value</th>
      </tr>
    `;
  } else {
    yearlyHeaderEl.innerHTML = `
      <tr>
        <th>Year</th>
        <th>Plan A invested</th>
        <th>Plan A value</th>
      </tr>
    `;
  }

  yearlyRowsEl.innerHTML = "";
  for (let i = 0; i < primary.timeline.length; i += 1) {
    const rowA = primary.timeline[i];
    const row = document.createElement("tr");

    if (compareEnabled && secondary) {
      const rowB = secondary.timeline[i];
      row.innerHTML = `
        <td>${rowA.year.toFixed(1)}</td>
        <td>${formatMoney(rowA.contributed, locale, currency)}</td>
        <td>${formatMoney(rowA.balance, locale, currency)}</td>
        <td>${formatMoney(rowB.contributed, locale, currency)}</td>
        <td>${formatMoney(rowB.balance, locale, currency)}</td>
      `;
    } else {
      row.innerHTML = `
        <td>${rowA.year.toFixed(1)}</td>
        <td>${formatMoney(rowA.contributed, locale, currency)}</td>
        <td>${formatMoney(rowA.balance, locale, currency)}</td>
      `;
    }

    yearlyRowsEl.appendChild(row);
  }
}

function getZoomedTimeline(timeline, zoomSetting) {
  if (zoomSetting === "all") {
    return timeline;
  }
  const zoomYears = parseInteger(zoomSetting, 0);
  if (!zoomYears || !timeline.length) {
    return timeline;
  }
  const maxYear = timeline[timeline.length - 1].year;
  const minYear = Math.max(0, maxYear - zoomYears);
  return timeline.filter((row) => row.year >= minYear);
}

function drawChart(primary, secondary, compareEnabled, viewMode, zoomSetting, locale, currency) {
  const width = 760;
  const height = 340;
  const padX = 58;
  const padY = 34;

  const primaryTimeline = getZoomedTimeline(primary.timeline, zoomSetting);
  const secondaryTimeline = secondary ? getZoomedTimeline(secondary.timeline, zoomSetting) : [];

  const series = [];
  if (viewMode === "value" || viewMode === "both") {
    series.push({
      id: "a-value",
      label: "Plan A value",
      color: "#1f7a72",
      points: primaryTimeline.map((row) => ({ x: row.year, y: row.balance })),
    });

    if (compareEnabled && secondary) {
      series.push({
        id: "b-value",
        label: "Plan B value",
        color: "#e88a2e",
        points: secondaryTimeline.map((row) => ({ x: row.year, y: row.balance })),
      });
    }
  }

  if (viewMode === "contributed" || viewMode === "both") {
    series.push({
      id: "a-contrib",
      label: "Plan A invested",
      color: "#245e8a",
      points: primaryTimeline.map((row) => ({ x: row.year, y: row.contributed })),
    });

    if (compareEnabled && secondary) {
      series.push({
        id: "b-contrib",
        label: "Plan B invested",
        color: "#9b4d3d",
        points: secondaryTimeline.map((row) => ({ x: row.year, y: row.contributed })),
      });
    }
  }

  const allPoints = series.flatMap((item) => item.points);
  const maxY = Math.max(...allPoints.map((point) => point.y), 1);
  const minYear = Math.min(...allPoints.map((point) => point.x));
  const maxYear = Math.max(...allPoints.map((point) => point.x));
  const yearRange = Math.max(0.1, maxYear - minYear);

  const scaleX = (x) => padX + ((x - minYear) / yearRange) * (width - padX * 2);
  const scaleY = (y) => height - padY - (y / maxY) * (height - padY * 2);

  const gridLines = [0.25, 0.5, 0.75, 1]
    .map((ratio) => {
      const yPos = height - padY - ratio * (height - padY * 2);
      const label = formatMoney(maxY * ratio, locale, currency);
      return `
        <line x1="${padX}" y1="${yPos.toFixed(2)}" x2="${(width - padX).toFixed(2)}" y2="${yPos.toFixed(2)}" stroke="rgba(17,35,33,0.15)" stroke-dasharray="4 6" />
        <text x="10" y="${(yPos + 4).toFixed(2)}" font-size="11" fill="#4c5f5b">${label}</text>
      `;
    })
    .join("");

  const seriesSvg = series
    .map((line) => {
      const points = line.points.map((p) => `${scaleX(p.x).toFixed(2)},${scaleY(p.y).toFixed(2)}`).join(" ");
      const circles = line.points
        .map((p) => {
          const cx = scaleX(p.x).toFixed(2);
          const cy = scaleY(p.y).toFixed(2);
          return `<circle class="chart-point" cx="${cx}" cy="${cy}" r="3.2" fill="${line.color}" data-label="${line.label}" data-year="${p.x.toFixed(
            1
          )}" data-value="${formatMoney(p.y, locale, currency)}" />`;
        })
        .join("");

      return `
        <polyline fill="none" stroke="${line.color}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" points="${points}" />
        ${circles}
      `;
    })
    .join("");

  chartEl.innerHTML = `
    <rect x="0" y="0" width="${width}" height="${height}" fill="rgba(255,255,255,0.93)" />
    <line x1="${padX}" y1="${height - padY}" x2="${width - padX}" y2="${height - padY}" stroke="#35504b" stroke-width="1" />
    <line x1="${padX}" y1="${padY}" x2="${padX}" y2="${height - padY}" stroke="#35504b" stroke-width="1" />
    ${gridLines}
    ${seriesSvg}
    <text x="${width - padX}" y="${height - 8}" text-anchor="end" font-size="12" fill="#35504b">Year ${maxYear.toFixed(1)}</text>
    <text x="${padX}" y="20" font-size="12" fill="#35504b">Projected series</text>
  `;

  const points = chartEl.querySelectorAll(".chart-point");
  points.forEach((point) => {
    point.addEventListener("mouseenter", (event) => {
      const label = event.target.getAttribute("data-label");
      const year = event.target.getAttribute("data-year");
      const value = event.target.getAttribute("data-value");
      chartTooltipEl.textContent = `${label} | Year ${year} | ${value}`;
      chartTooltipEl.hidden = false;
    });

    point.addEventListener("mousemove", (event) => {
      const wrapRect = chartWrap.getBoundingClientRect();
      chartTooltipEl.style.left = `${event.clientX - wrapRect.left}px`;
      chartTooltipEl.style.top = `${event.clientY - wrapRect.top - 8}px`;
    });

    point.addEventListener("mouseleave", () => {
      chartTooltipEl.hidden = true;
    });
  });
}

function addOneOffRow(data = {}) {
  const row = document.createElement("tr");
  row.innerHTML = `
    <td><input class="oneoff-date" type="date" value="${data.date || ""}"></td>
    <td><input class="oneoff-amount" type="number" min="0" step="1" value="${data.amount || ""}"></td>
    <td><button type="button" class="remove-row">Remove</button></td>
  `;

  row.querySelector(".remove-row").addEventListener("click", () => {
    row.remove();
    updateForecast();
  });

  oneOffTableBody.appendChild(row);
}

function addScheduleRow(data = {}) {
  const row = document.createElement("tr");
  row.innerHTML = `
    <td><input class="schedule-start" type="number" min="1" step="1" value="${data.startYear || 1}"></td>
    <td><input class="schedule-end" type="number" min="1" step="1" value="${data.endYear || 1}"></td>
    <td><input class="schedule-multiplier" type="number" min="0" step="0.1" value="${data.multiplier || 1}"></td>
    <td><input class="schedule-pause" type="checkbox" ${data.pause ? "checked" : ""}></td>
    <td><button type="button" class="remove-row">Remove</button></td>
  `;

  row.querySelector(".remove-row").addEventListener("click", () => {
    row.remove();
    updateForecast();
  });

  scheduleTableBody.appendChild(row);
}

function collectSettings() {
  const shared = {
    years: Math.max(1, parseInteger(yearsInput.value, 10)),
    startDate: projectionStartDateInput.value,
    budgetNormalize: budgetNormalizeInput.checked,
    inflationRate: Math.max(0, parseNumber(inflationRateInput.value, 2.5)),
    platformFee: Math.max(0, parseNumber(platformFeeInput.value, 0.15)),
    fundFee: Math.max(0, parseNumber(fundFeeInput.value, 0.2)),
    tradingFee: Math.max(0, parseNumber(tradingFeeInput.value, 0)),
    taxMode: taxModeInput.value,
    taxableDrag: Math.max(0, parseNumber(taxableDragInput.value, 1)),
    sequenceMode: sequenceModeInput.value,
    lowOffset: parseNumber(lowOffsetInput.value, -2),
    highOffset: parseNumber(highOffsetInput.value, 2),
    volatility: Math.max(1, parseNumber(volatilityInput.value, 12)),
    simulationRuns: clamp(parseInteger(simulationRunsInput.value, 500), 100, 5000),
    targetValue: Math.max(0, parseNumber(targetValueInput.value, 10000)),
    milestones: parseMilestones(milestoneTargetsInput.value),
    withdrawalYears: Math.max(1, parseInteger(withdrawalYearsInput.value, 25)),
    withdrawalAmount: Math.max(0, parseNumber(withdrawalAmountInput.value, 1200)),
    withdrawalReturn: parseNumber(withdrawalReturnInput.value, 4),
    withdrawalInflation: Math.max(0, parseNumber(withdrawalInflationInput.value, 2)),
    oneOffs: readOneOffRows(),
    scheduleRules: readScheduleRows(),
    currency: currencyInput.value,
    locale: localeInput.value,
    chartView: chartViewInput.value,
    chartZoom: chartZoomInput.value,
  };

  const planA = {
    frequency: contributionFrequencyInput.value,
    amount: Math.max(0, parseNumber(contributionAmountInput.value, 0)),
    annualReturn: parseNumber(annualReturnInput.value, 5.5),
    startingAmount: Math.max(0, parseNumber(startingAmountInput.value, 0)),
    annualStepUp: Math.max(0, parseNumber(annualStepUpInput.value, 0)),
  };

  const planB = {
    frequency: planBFrequencyInput.value,
    amount: Math.max(0, parseNumber(planBAmountInput.value, 0)),
    annualReturn: parseNumber(planBAnnualReturnInput.value, 6),
    startingAmount: Math.max(0, parseNumber(planBStartingAmountInput.value, 0)),
    annualStepUp: Math.max(0, parseNumber(planBStepUpInput.value, 0)),
  };

  return {
    shared,
    planA,
    planB,
    compareEnabled: comparisonEnabledInput.checked,
    reminderEnabled: reminderEnabledInput.checked,
    reminderStartDate: reminderStartDateInput.value,
  };
}

function updateContributionLabelAndSummary(settings) {
  const frequency = getFrequencyConfig(settings.planA.frequency);
  if (settings.shared.budgetNormalize) {
    contributionAmountLabel.textContent = "Monthly budget amount";
  } else {
    contributionAmountLabel.textContent = `${frequency.label} contribution amount`;
  }

  const contributionMode = getContributionByMode(
    settings.planA.amount,
    frequency,
    settings.shared.budgetNormalize
  );

  contributionModeSummaryEl.textContent = `${contributionMode.modeText} Annual out-of-pocket: ${formatMoney(
    contributionMode.annualOutOfPocket,
    settings.shared.locale,
    settings.shared.currency
  )}.`;
}

function setTaxFieldVisibility() {
  if (taxModeInput.value === "taxable") {
    taxDragField.hidden = false;
  } else {
    taxDragField.hidden = true;
  }
}

function setComparisonVisibility() {
  comparisonConfig.hidden = !comparisonEnabledInput.checked;
}

function exportCsv() {
  if (!latestComputation) {
    saveStatusEl.textContent = "Run a projection first, then export CSV.";
    return;
  }

  const rows = [];
  const { primary, secondary, compareEnabled } = latestComputation;

  if (compareEnabled && secondary) {
    rows.push(["Year", "PlanA_Invested", "PlanA_Value", "PlanB_Invested", "PlanB_Value"]);
    primary.timeline.forEach((row, idx) => {
      const rowB = secondary.timeline[idx];
      rows.push([
        row.year.toFixed(1),
        row.contributed.toFixed(2),
        row.balance.toFixed(2),
        rowB.contributed.toFixed(2),
        rowB.balance.toFixed(2),
      ]);
    });
  } else {
    rows.push(["Year", "PlanA_Invested", "PlanA_Value"]);
    primary.timeline.forEach((row) => {
      rows.push([row.year.toFixed(1), row.contributed.toFixed(2), row.balance.toFixed(2)]);
    });
  }

  const csv = rows.map((line) => line.join(",")).join("\n");
  const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = "compound-compass-projection.csv";
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
  saveStatusEl.textContent = "CSV exported.";
}

function exportPdf() {
  window.print();
}

function collectPlanSnapshot() {
  return {
    values: {
      contributionFrequency: contributionFrequencyInput.value,
      contributionAmount: contributionAmountInput.value,
      budgetNormalize: budgetNormalizeInput.checked,
      years: yearsInput.value,
      projectionStartDate: projectionStartDateInput.value,
      annualReturn: annualReturnInput.value,
      startingAmount: startingAmountInput.value,
      annualStepUp: annualStepUpInput.value,
      inflationRate: inflationRateInput.value,
      platformFee: platformFeeInput.value,
      fundFee: fundFeeInput.value,
      tradingFee: tradingFeeInput.value,
      taxMode: taxModeInput.value,
      taxableDrag: taxableDragInput.value,
      sequenceMode: sequenceModeInput.value,
      lowOffset: lowOffsetInput.value,
      highOffset: highOffsetInput.value,
      volatility: volatilityInput.value,
      simulationRuns: simulationRunsInput.value,
      targetValue: targetValueInput.value,
      milestoneTargets: milestoneTargetsInput.value,
      withdrawalYears: withdrawalYearsInput.value,
      withdrawalAmount: withdrawalAmountInput.value,
      withdrawalReturn: withdrawalReturnInput.value,
      withdrawalInflation: withdrawalInflationInput.value,
      comparisonEnabled: comparisonEnabledInput.checked,
      planBFrequency: planBFrequencyInput.value,
      planBAmount: planBAmountInput.value,
      planBAnnualReturn: planBAnnualReturnInput.value,
      planBStartingAmount: planBStartingAmountInput.value,
      planBStepUp: planBStepUpInput.value,
      currency: currencyInput.value,
      locale: localeInput.value,
      chartView: chartViewInput.value,
      chartZoom: chartZoomInput.value,
      reminderEnabled: reminderEnabledInput.checked,
      reminderStartDate: reminderStartDateInput.value,
    },
    oneOffs: readOneOffRows(),
    scheduleRules: readScheduleRows(),
  };
}

function applyPlanSnapshot(snapshot) {
  const values = snapshot.values || {};

  contributionFrequencyInput.value = values.contributionFrequency || "monthly";
  contributionAmountInput.value = values.contributionAmount || "25";
  budgetNormalizeInput.checked = Boolean(values.budgetNormalize);
  yearsInput.value = values.years || "10";
  projectionStartDateInput.value = values.projectionStartDate || todayIsoDate();
  annualReturnInput.value = values.annualReturn || "5.5";
  startingAmountInput.value = values.startingAmount || "0";
  annualStepUpInput.value = values.annualStepUp || "0";
  inflationRateInput.value = values.inflationRate || "2.5";
  platformFeeInput.value = values.platformFee || "0.15";
  fundFeeInput.value = values.fundFee || "0.2";
  tradingFeeInput.value = values.tradingFee || "0";
  taxModeInput.value = values.taxMode || "isa";
  taxableDragInput.value = values.taxableDrag || "1";
  sequenceModeInput.value = values.sequenceMode || "flat";
  lowOffsetInput.value = values.lowOffset || "-2";
  highOffsetInput.value = values.highOffset || "2";
  volatilityInput.value = values.volatility || "12";
  simulationRunsInput.value = values.simulationRuns || "500";
  targetValueInput.value = values.targetValue || "10000";
  milestoneTargetsInput.value = values.milestoneTargets || "5000,10000,25000,50000";
  withdrawalYearsInput.value = values.withdrawalYears || "25";
  withdrawalAmountInput.value = values.withdrawalAmount || "1200";
  withdrawalReturnInput.value = values.withdrawalReturn || "4";
  withdrawalInflationInput.value = values.withdrawalInflation || "2";
  comparisonEnabledInput.checked = Boolean(values.comparisonEnabled);
  planBFrequencyInput.value = values.planBFrequency || "monthly";
  planBAmountInput.value = values.planBAmount || "30";
  planBAnnualReturnInput.value = values.planBAnnualReturn || "6";
  planBStartingAmountInput.value = values.planBStartingAmount || "0";
  planBStepUpInput.value = values.planBStepUp || "0";
  currencyInput.value = values.currency || "GBP";
  localeInput.value = values.locale || "en-GB";
  chartViewInput.value = values.chartView || "value";
  chartZoomInput.value = values.chartZoom || "all";
  reminderEnabledInput.checked = Boolean(values.reminderEnabled);
  reminderStartDateInput.value = values.reminderStartDate || todayIsoDate();

  oneOffTableBody.innerHTML = "";
  (snapshot.oneOffs || []).forEach((item) => addOneOffRow(item));
  if (!snapshot.oneOffs || !snapshot.oneOffs.length) {
    addOneOffRow();
  }

  scheduleTableBody.innerHTML = "";
  (snapshot.scheduleRules || []).forEach((item) => addScheduleRow(item));
  if (!snapshot.scheduleRules || !snapshot.scheduleRules.length) {
    addScheduleRow();
  }

  setTaxFieldVisibility();
  setComparisonVisibility();
  updateForecast();
}

function loadSavedPlans() {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.plans);
    savedPlans = raw ? JSON.parse(raw) : [];
    if (!Array.isArray(savedPlans)) {
      savedPlans = [];
    }
  } catch (error) {
    savedPlans = [];
  }
}

function persistSavedPlans() {
  localStorage.setItem(STORAGE_KEYS.plans, JSON.stringify(savedPlans));
}

function refreshSavedPlanSelect() {
  savedPlanSelect.innerHTML = "";
  if (!savedPlans.length) {
    const option = document.createElement("option");
    option.value = "";
    option.textContent = "No saved plans";
    savedPlanSelect.appendChild(option);
    return;
  }

  savedPlans.forEach((plan) => {
    const option = document.createElement("option");
    option.value = plan.id;
    option.textContent = `${plan.name} (${plan.updatedAt})`;
    savedPlanSelect.appendChild(option);
  });
}

function saveCurrentPlan() {
  const name = (planNameInput.value || "My plan").trim() || "My plan";
  const snapshot = collectPlanSnapshot();
  const id = `plan_${Date.now()}`;
  const updatedAt = new Date().toLocaleString();

  savedPlans.unshift({ id, name, updatedAt, snapshot });
  persistSavedPlans();
  refreshSavedPlanSelect();
  savedPlanSelect.value = id;
  saveStatusEl.textContent = "Plan saved locally.";
}

function loadSelectedPlan() {
  const selectedId = savedPlanSelect.value;
  const plan = savedPlans.find((item) => item.id === selectedId);
  if (!plan) {
    saveStatusEl.textContent = "Select a saved plan first.";
    return;
  }

  applyPlanSnapshot(plan.snapshot);
  planNameInput.value = plan.name;
  saveStatusEl.textContent = "Saved plan loaded.";
}

function deleteSelectedPlan() {
  const selectedId = savedPlanSelect.value;
  const before = savedPlans.length;
  savedPlans = savedPlans.filter((item) => item.id !== selectedId);
  if (savedPlans.length === before) {
    saveStatusEl.textContent = "Select a plan to delete.";
    return;
  }
  persistSavedPlans();
  refreshSavedPlanSelect();
  saveStatusEl.textContent = "Saved plan deleted.";
}

function getContributionLog() {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.contributions);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch (error) {
    return [];
  }
}

function setContributionLog(items) {
  localStorage.setItem(STORAGE_KEYS.contributions, JSON.stringify(items));
}

function getReminderState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.reminderState);
    return raw ? JSON.parse(raw) : {};
  } catch (error) {
    return {};
  }
}

function setReminderState(state) {
  localStorage.setItem(STORAGE_KEYS.reminderState, JSON.stringify(state));
}

function maybeNotifyMissedContribution(message, dueDateIso) {
  if (!("Notification" in window) || Notification.permission !== "granted") {
    return;
  }

  const reminderState = getReminderState();
  if (reminderState.lastNotifiedDueDate === dueDateIso) {
    return;
  }

  const note = new Notification("Compound Compass reminder", {
    body: message,
  });
  note.onclick = () => window.focus();
  reminderState.lastNotifiedDueDate = dueDateIso;
  setReminderState(reminderState);
}

function evaluateReminder(settings) {
  if (!settings.reminderEnabled) {
    reminderStatusEl.textContent = "Reminders are off.";
    return;
  }

  const anchor = parseDateOnly(settings.reminderStartDate);
  if (!anchor) {
    reminderStatusEl.textContent = "Set a valid reminder anchor date.";
    return;
  }

  const today = parseDateOnly(todayIsoDate());
  const frequencyKey = settings.planA.frequency;
  const contributionLog = getContributionLog().map((item) => parseDateOnly(item)).filter(Boolean);
  const lastContribution = contributionLog.length
    ? contributionLog.sort((a, b) => b.getTime() - a.getTime())[0]
    : null;

  let lastDue = new Date(anchor.getTime());
  let guard = 0;
  while (guard < 5000) {
    const nextDueCandidate = addFrequencyToDate(lastDue, frequencyKey, 1);
    if (nextDueCandidate.getTime() > today.getTime()) {
      break;
    }
    lastDue = nextDueCandidate;
    guard += 1;
  }
  const nextDue = addFrequencyToDate(lastDue, frequencyKey, 1);

  const isMissed = !lastContribution || lastContribution.getTime() < lastDue.getTime();
  const dueIso = toLocalIsoDate(lastDue);
  const nextDueIso = toLocalIsoDate(nextDue);

  if (isMissed) {
    reminderStatusEl.textContent = `Missed contribution for ${dueIso}. Next due: ${nextDueIso}.`;
    maybeNotifyMissedContribution(`Contribution was due on ${dueIso}.`, dueIso);
  } else {
    reminderStatusEl.textContent = `On track. Last logged contribution: ${lastContribution
      .getFullYear()}-${String(lastContribution.getMonth() + 1).padStart(2, "0")}-${String(
      lastContribution.getDate()
    ).padStart(2, "0")}. Next due: ${nextDueIso}.`;
  }
}

function markContributionToday() {
  const today = todayIsoDate();
  const log = getContributionLog();
  if (!log.includes(today)) {
    log.push(today);
    setContributionLog(log);
  }
  reminderStatusEl.textContent = `Contribution logged for ${today}.`;
  updateForecast();
}

function requestNotificationPermission() {
  if (!("Notification" in window)) {
    reminderStatusEl.textContent = "Browser notifications are not supported on this device.";
    return;
  }
  Notification.requestPermission().then((permission) => {
    reminderStatusEl.textContent = `Notification permission: ${permission}.`;
  });
}

function applyPreset(presetKey) {
  const preset = PRESETS[presetKey];
  if (!preset) {
    return;
  }

  annualReturnInput.value = preset.annualReturn.toFixed(1);
  volatilityInput.value = preset.volatility.toFixed(1);
  lowOffsetInput.value = preset.lowOffset.toFixed(1);
  highOffsetInput.value = preset.highOffset.toFixed(1);
  updateForecast();
}

function updateForecast(event) {
  if (event) {
    event.preventDefault();
  }

  setTaxFieldVisibility();
  setComparisonVisibility();

  const settings = collectSettings();
  updateContributionLabelAndSummary(settings);

  if (settings.planA.amount <= 0 || settings.shared.years <= 0) {
    validationMessage.textContent = "Contribution amount and years must be above 0.";
    return;
  }

  validationMessage.textContent = "";

  const primary = projectPlan(settings.planA, settings.shared);

  const lowRate = settings.planA.annualReturn + settings.shared.lowOffset;
  const highRate = settings.planA.annualReturn + settings.shared.highOffset;
  const lowCase = runScenario(settings.planA, settings.shared, lowRate);
  const highCase = runScenario(settings.planA, settings.shared, highRate);

  const compareEnabled = settings.compareEnabled;
  const secondary = compareEnabled ? projectPlan(settings.planB, settings.shared) : null;

  const mcResult = runMonteCarlo(primary, settings.shared.simulationRuns, settings.shared.volatility);

  const goalSeek = solveContributionForTarget(settings.shared.targetValue, settings.planA, settings.shared);
  const withdrawal = simulateWithdrawal(
    primary.balance,
    settings.shared.withdrawalYears,
    settings.shared.withdrawalReturn,
    settings.shared.withdrawalAmount,
    settings.shared.withdrawalInflation
  );

  const milestones = computeMilestones(primary.timeline, settings.shared.milestones);

  totalContributedEl.textContent = formatMoney(primary.contributed, settings.shared.locale, settings.shared.currency);
  futureValueEl.textContent = formatMoney(primary.balance, settings.shared.locale, settings.shared.currency);
  growthValueEl.textContent = formatMoney(primary.growth, settings.shared.locale, settings.shared.currency);
  realFutureValueEl.textContent = formatMoney(primary.realBalance, settings.shared.locale, settings.shared.currency);
  realGrowthValueEl.textContent = formatMoney(primary.realGrowth, settings.shared.locale, settings.shared.currency);
  netAnnualRateEl.textContent = `${primary.netAnnualRate.toFixed(2)}%`;

  lowCaseEl.textContent = `${formatMoney(lowCase.balance, settings.shared.locale, settings.shared.currency)} (${lowRate.toFixed(
    2
  )}%)`;
  baseCaseEl.textContent = `${formatMoney(primary.balance, settings.shared.locale, settings.shared.currency)} (${settings.planA.annualReturn.toFixed(
    2
  )}%)`;
  highCaseEl.textContent = `${formatMoney(highCase.balance, settings.shared.locale, settings.shared.currency)} (${highRate.toFixed(
    2
  )}%)`;

  mcP10El.textContent = formatMoney(mcResult.p10, settings.shared.locale, settings.shared.currency);
  mcP50El.textContent = formatMoney(mcResult.p50, settings.shared.locale, settings.shared.currency);
  mcP90El.textContent = formatMoney(mcResult.p90, settings.shared.locale, settings.shared.currency);

  if (compareEnabled && secondary) {
    comparisonSummaryEl.hidden = false;
    comparePlanAEl.textContent = formatMoney(primary.balance, settings.shared.locale, settings.shared.currency);
    comparePlanBEl.textContent = formatMoney(secondary.balance, settings.shared.locale, settings.shared.currency);
    const diff = secondary.balance - primary.balance;
    compareDiffEl.textContent = `${diff >= 0 ? "+" : ""}${formatMoney(diff, settings.shared.locale, settings.shared.currency)}`;
  } else {
    comparisonSummaryEl.hidden = true;
  }

  goalSeekSummaryEl.textContent = `To target ${formatMoney(
    settings.shared.targetValue,
    settings.shared.locale,
    settings.shared.currency
  )}, required input amount is ${formatMoney(goalSeek.requiredInputAmount, settings.shared.locale, settings.shared.currency)} (${formatMoney(
    goalSeek.monthlyEquivalent,
    settings.shared.locale,
    settings.shared.currency
  )} monthly equivalent).`;

  if (withdrawal.depletedYear) {
    withdrawalSummaryEl.textContent = `Portfolio depletes around withdrawal year ${withdrawal.depletedYear}. Ending balance: ${formatMoney(
      withdrawal.finalBalance,
      settings.shared.locale,
      settings.shared.currency
    )}.`;
  } else {
    withdrawalSummaryEl.textContent = `Portfolio survives ${settings.shared.withdrawalYears} withdrawal years with ending balance ${formatMoney(
      withdrawal.finalBalance,
      settings.shared.locale,
      settings.shared.currency
    )}.`;
  }

  renderMilestones(milestones, settings.shared.locale, settings.shared.currency);
  renderYearlyTable(primary, secondary, compareEnabled, settings.shared.locale, settings.shared.currency);
  drawChart(
    primary,
    secondary,
    compareEnabled,
    settings.shared.chartView,
    settings.shared.chartZoom,
    settings.shared.locale,
    settings.shared.currency
  );

  assumptionNoteEl.textContent = `Net annual return includes fees and tax mode. Sequence mode: ${settings.shared.sequenceMode}. Inflation-adjusted values use ${settings.shared.inflationRate.toFixed(
    1
  )}% inflation.`;

  evaluateReminder(settings);

  latestComputation = {
    settings,
    primary,
    secondary,
    compareEnabled,
  };
}

function initializeDefaults() {
  projectionStartDateInput.value = todayIsoDate();
  reminderStartDateInput.value = todayIsoDate();
  addOneOffRow();
  addScheduleRow();
  setTaxFieldVisibility();
  setComparisonVisibility();
  loadSavedPlans();
  refreshSavedPlanSelect();
}

form.addEventListener("submit", updateForecast);
form.addEventListener("input", updateForecast);
form.addEventListener("change", updateForecast);

addOneOffRowBtn.addEventListener("click", () => {
  addOneOffRow();
});

addScheduleRowBtn.addEventListener("click", () => {
  addScheduleRow();
});

savePlanBtn.addEventListener("click", saveCurrentPlan);
loadPlanBtn.addEventListener("click", loadSelectedPlan);
deletePlanBtn.addEventListener("click", deleteSelectedPlan);
markContributionBtn.addEventListener("click", markContributionToday);
notifyPermissionBtn.addEventListener("click", requestNotificationPermission);
exportCsvBtn.addEventListener("click", exportCsv);
exportPdfBtn.addEventListener("click", exportPdf);

presetButtons.forEach((button) => {
  button.addEventListener("click", () => applyPreset(button.dataset.preset));
});

initializeDefaults();
updateForecast();
