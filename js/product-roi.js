/**
 * Interactive Production & Profitability Estimator for JEE Series (430, 960, 1800, 2160, 2700, 2880, 3780, 4860)
 * ES2022+ | Zero inline handlers | Indian locale formatting
 */

const MACHINE_SHIFT_HOURS = {
  'jee-4860': 8,
  'jee-3780': 8,
  'jee-2880': 7.5,
  'jee-2700': 8,
  'jee-2160': 8,
  'jee-1800': 8,
  'jee-960': 8,
  'jee-430': 8,
};

const MACHINE_PRESETS = {
  'jee-4860': {
    brick9: {
      label: 'Fly Ash Bricks (230×110×75 mm)',
      unit: 'Bricks',
      perHour: 4860,
      min: 10000,
      max: 45000,
      step: 500,
      defaultQty: 38880,
      sellMin: 4.0,
      sellMax: 9.0,
      sellStep: 0.25,
      sellDefault: 5.5,
      costMin: 2.5,
      costMax: 6.0,
      costStep: 0.1,
      costDefault: 3.6,
    },
    brick10: {
      label: 'Fly Ash Bricks (250×125×75 mm)',
      unit: 'Bricks',
      perHour: 3780,
      min: 8000,
      max: 35000,
      step: 500,
      defaultQty: 30240,
      sellMin: 5.0,
      sellMax: 12.0,
      sellStep: 0.25,
      sellDefault: 7.0,
      costMin: 3.0,
      costMax: 8.0,
      costStep: 0.1,
      costDefault: 4.5,
    },
    paver: {
      label: 'Zig Zag Paver Block (225×112.5×80 mm)',
      unit: 'Pavers',
      perHour: 3780,
      min: 8000,
      max: 35000,
      step: 500,
      defaultQty: 30240,
      sellMin: 12.0,
      sellMax: 28.0,
      sellStep: 0.5,
      sellDefault: 18.0,
      costMin: 8.0,
      costMax: 20.0,
      costStep: 0.5,
      costDefault: 12.5,
    },
    block: {
      label: 'Concrete Block (400×200×150 mm)',
      unit: 'Blocks',
      perHour: 1440,
      min: 3000,
      max: 14000,
      step: 200,
      defaultQty: 11520,
      sellMin: 28.0,
      sellMax: 60.0,
      sellStep: 1.0,
      sellDefault: 40.0,
      costMin: 18.0,
      costMax: 42.0,
      costStep: 1.0,
      costDefault: 28.0,
    },
  },
  'jee-3780': {
    brick9: {
      label: 'Fly Ash Bricks (230×110×75 mm)',
      unit: 'Bricks',
      perHour: 3780,
      min: 8000,
      max: 35000,
      step: 500,
      defaultQty: 30240,
      sellMin: 4.0,
      sellMax: 9.0,
      sellStep: 0.25,
      sellDefault: 5.5,
      costMin: 2.5,
      costMax: 6.0,
      costStep: 0.1,
      costDefault: 3.6,
    },
    brick10: {
      label: 'Fly Ash Bricks (250×125×75 mm)',
      unit: 'Bricks',
      perHour: 3240,
      min: 6000,
      max: 30000,
      step: 400,
      defaultQty: 25920,
      sellMin: 5.0,
      sellMax: 12.0,
      sellStep: 0.25,
      sellDefault: 7.0,
      costMin: 3.0,
      costMax: 8.0,
      costStep: 0.1,
      costDefault: 4.5,
    },
    paver: {
      label: 'Zig Zag Paver Block (225×112.5×80 mm)',
      unit: 'Pavers',
      perHour: 3240,
      min: 6000,
      max: 30000,
      step: 400,
      defaultQty: 25920,
      sellMin: 12.0,
      sellMax: 28.0,
      sellStep: 0.5,
      sellDefault: 18.0,
      costMin: 8.0,
      costMax: 20.0,
      costStep: 0.5,
      costDefault: 12.5,
    },
    solidBlock: {
      label: 'Solid Concrete Block (400×200×200 mm)',
      unit: 'Blocks',
      perHour: 1440,
      min: 3000,
      max: 14000,
      step: 200,
      defaultQty: 11520,
      sellMin: 32.0,
      sellMax: 70.0,
      sellStep: 1.0,
      sellDefault: 46.0,
      costMin: 20.0,
      costMax: 50.0,
      costStep: 1.0,
      costDefault: 32.0,
    },
    hollowBlock: {
      label: 'Hollow Concrete Block (400×200×200 mm)',
      unit: 'Blocks',
      perHour: 1080,
      min: 2000,
      max: 11000,
      step: 200,
      defaultQty: 8640,
      sellMin: 30.0,
      sellMax: 65.0,
      sellStep: 1.0,
      sellDefault: 42.0,
      costMin: 18.0,
      costMax: 46.0,
      costStep: 1.0,
      costDefault: 29.0,
    },
  },
  'jee-2880': {
    brick9: {
      label: 'Fly Ash Bricks (230×110×75 mm)',
      unit: 'Bricks',
      perHour: 2880,
      min: 6000,
      max: 25000,
      step: 400,
      defaultQty: 21600,
      sellMin: 4.0,
      sellMax: 9.0,
      sellStep: 0.25,
      sellDefault: 5.5,
      costMin: 2.5,
      costMax: 6.0,
      costStep: 0.1,
      costDefault: 3.6,
    },
    brick10: {
      label: 'Fly Ash Bricks (250×125×75 mm)',
      unit: 'Bricks',
      perHour: 2520,
      min: 5000,
      max: 22000,
      step: 400,
      defaultQty: 18900,
      sellMin: 5.0,
      sellMax: 12.0,
      sellStep: 0.25,
      sellDefault: 7.0,
      costMin: 3.0,
      costMax: 8.0,
      costStep: 0.1,
      costDefault: 4.5,
    },
    paver: {
      label: 'Zig Zag Paver Block (225×112.5×80 mm)',
      unit: 'Pavers',
      perHour: 2160,
      min: 4000,
      max: 20000,
      step: 400,
      defaultQty: 16200,
      sellMin: 12.0,
      sellMax: 28.0,
      sellStep: 0.5,
      sellDefault: 18.0,
      costMin: 8.0,
      costMax: 20.0,
      costStep: 0.5,
      costDefault: 12.5,
    },
    solidBlock: {
      label: 'Solid Concrete Block (400×200×200 mm)',
      unit: 'Blocks',
      perHour: 720,
      min: 1600,
      max: 7000,
      step: 200,
      defaultQty: 5400,
      sellMin: 32.0,
      sellMax: 70.0,
      sellStep: 1.0,
      sellDefault: 46.0,
      costMin: 20.0,
      costMax: 50.0,
      costStep: 1.0,
      costDefault: 32.0,
    },
    hollowBlock: {
      label: 'Hollow Concrete Block (400×200×200 mm)',
      unit: 'Blocks',
      perHour: 720,
      min: 1600,
      max: 7000,
      step: 200,
      defaultQty: 5400,
      sellMin: 30.0,
      sellMax: 65.0,
      sellStep: 1.0,
      sellDefault: 42.0,
      costMin: 18.0,
      costMax: 46.0,
      costStep: 1.0,
      costDefault: 29.0,
    },
  },
  'jee-2700': {
    brick9: {
      label: 'Fly Ash Bricks (230×110×75 mm)',
      unit: 'Bricks',
      perHour: 2700,
      min: 6000,
      max: 25000,
      step: 400,
      defaultQty: 21600,
      sellMin: 4.0,
      sellMax: 9.0,
      sellStep: 0.25,
      sellDefault: 5.5,
      costMin: 2.5,
      costMax: 6.0,
      costStep: 0.1,
      costDefault: 3.6,
    },
    brick10: {
      label: 'Fly Ash Bricks (250×125×75 mm)',
      unit: 'Bricks',
      perHour: 2160,
      min: 4800,
      max: 20000,
      step: 400,
      defaultQty: 17280,
      sellMin: 5.0,
      sellMax: 12.0,
      sellStep: 0.25,
      sellDefault: 7.0,
      costMin: 3.0,
      costMax: 8.0,
      costStep: 0.1,
      costDefault: 4.5,
    },
    paver: {
      label: 'Zig Zag Paver Block (225×112.5×80 mm)',
      unit: 'Pavers',
      perHour: 1800,
      min: 4000,
      max: 18000,
      step: 400,
      defaultQty: 14400,
      sellMin: 12.0,
      sellMax: 28.0,
      sellStep: 0.5,
      sellDefault: 18.0,
      costMin: 8.0,
      costMax: 20.0,
      costStep: 0.5,
      costDefault: 12.5,
    },
    solidBlock: {
      label: 'Solid Concrete Block (400×200×200 mm)',
      unit: 'Blocks',
      perHour: 720,
      min: 1600,
      max: 7000,
      step: 200,
      defaultQty: 5760,
      sellMin: 32.0,
      sellMax: 70.0,
      sellStep: 1.0,
      sellDefault: 46.0,
      costMin: 20.0,
      costMax: 50.0,
      costStep: 1.0,
      costDefault: 32.0,
    },
    hollowBlock: {
      label: 'Hollow Concrete Block (400×200×200 mm)',
      unit: 'Blocks',
      perHour: 720,
      min: 1600,
      max: 7000,
      step: 200,
      defaultQty: 5760,
      sellMin: 30.0,
      sellMax: 65.0,
      sellStep: 1.0,
      sellDefault: 42.0,
      costMin: 18.0,
      costMax: 46.0,
      costStep: 1.0,
      costDefault: 29.0,
    },
  },
  'jee-2160': {
    brick9: {
      label: 'Fly Ash Bricks (230×110×75 mm)',
      unit: 'Bricks',
      perHour: 2160,
      min: 4000,
      max: 20000,
      step: 400,
      defaultQty: 17280,
      sellMin: 4.0,
      sellMax: 9.0,
      sellStep: 0.25,
      sellDefault: 5.5,
      costMin: 2.5,
      costMax: 6.0,
      costStep: 0.1,
      costDefault: 3.6,
    },
    brick10: {
      label: 'Fly Ash Bricks (250×125×75 mm)',
      unit: 'Bricks',
      perHour: 1800,
      min: 4000,
      max: 18000,
      step: 400,
      defaultQty: 14400,
      sellMin: 5.0,
      sellMax: 12.0,
      sellStep: 0.25,
      sellDefault: 7.0,
      costMin: 3.0,
      costMax: 8.0,
      costStep: 0.1,
      costDefault: 4.5,
    },
    paver: {
      label: 'Zig Zag Paver Block (225×112.5×80 mm)',
      unit: 'Pavers',
      perHour: 1800,
      min: 4000,
      max: 18000,
      step: 400,
      defaultQty: 14400,
      sellMin: 12.0,
      sellMax: 28.0,
      sellStep: 0.5,
      sellDefault: 18.0,
      costMin: 8.0,
      costMax: 20.0,
      costStep: 0.5,
      costDefault: 12.5,
    },
    solidBlock: {
      label: 'Solid Concrete Block (400×200×200 mm)',
      unit: 'Blocks',
      perHour: 540,
      min: 1200,
      max: 5600,
      step: 200,
      defaultQty: 4320,
      sellMin: 32.0,
      sellMax: 70.0,
      sellStep: 1.0,
      sellDefault: 46.0,
      costMin: 20.0,
      costMax: 50.0,
      costStep: 1.0,
      costDefault: 32.0,
    },
    hollowBlock: {
      label: 'Hollow Concrete Block (400×200×200 mm)',
      unit: 'Blocks',
      perHour: 540,
      min: 1200,
      max: 5600,
      step: 200,
      defaultQty: 4320,
      sellMin: 30.0,
      sellMax: 65.0,
      sellStep: 1.0,
      sellDefault: 42.0,
      costMin: 18.0,
      costMax: 46.0,
      costStep: 1.0,
      costDefault: 29.0,
    },
  },
  'jee-1800': {
    brick9: {
      label: 'Fly Ash Bricks (230×110×75 mm)',
      unit: 'Bricks',
      perHour: 1800,
      min: 4000,
      max: 16000,
      step: 400,
      defaultQty: 14400,
      sellMin: 4.0,
      sellMax: 9.0,
      sellStep: 0.25,
      sellDefault: 5.5,
      costMin: 2.5,
      costMax: 6.0,
      costStep: 0.1,
      costDefault: 3.6,
    },
    brick10: {
      label: 'Fly Ash Bricks (250×125×75 mm)',
      unit: 'Bricks',
      perHour: 1440,
      min: 3200,
      max: 14000,
      step: 400,
      defaultQty: 11520,
      sellMin: 5.0,
      sellMax: 12.0,
      sellStep: 0.25,
      sellDefault: 7.0,
      costMin: 3.0,
      costMax: 8.0,
      costStep: 0.1,
      costDefault: 4.5,
    },
    paver: {
      label: 'Zig Zag Paver Block (225×112.5×80 mm)',
      unit: 'Pavers',
      perHour: 1440,
      min: 3200,
      max: 14000,
      step: 400,
      defaultQty: 11520,
      sellMin: 12.0,
      sellMax: 28.0,
      sellStep: 0.5,
      sellDefault: 18.0,
      costMin: 8.0,
      costMax: 20.0,
      costStep: 0.5,
      costDefault: 12.5,
    },
    solidBlock: {
      label: 'Solid Concrete Block (400×200×200 mm)',
      unit: 'Blocks',
      perHour: 360,
      min: 800,
      max: 4000,
      step: 100,
      defaultQty: 2880,
      sellMin: 32.0,
      sellMax: 70.0,
      sellStep: 1.0,
      sellDefault: 46.0,
      costMin: 20.0,
      costMax: 50.0,
      costStep: 1.0,
      costDefault: 32.0,
    },
    hollowBlock: {
      label: 'Hollow Concrete Block (400×200×200 mm)',
      unit: 'Blocks',
      perHour: 360,
      min: 800,
      max: 4000,
      step: 100,
      defaultQty: 2880,
      sellMin: 30.0,
      sellMax: 65.0,
      sellStep: 1.0,
      sellDefault: 42.0,
      costMin: 18.0,
      costMax: 46.0,
      costStep: 1.0,
      costDefault: 29.0,
    },
  },
  'jee-960': {
    brick9: {
      label: 'Fly Ash Bricks (230×110×75 mm)',
      unit: 'Bricks',
      perHour: 960,
      min: 2000,
      max: 10000,
      step: 200,
      defaultQty: 7600,
      sellMin: 4.0,
      sellMax: 9.0,
      sellStep: 0.25,
      sellDefault: 5.5,
      costMin: 2.5,
      costMax: 6.0,
      costStep: 0.1,
      costDefault: 3.6,
    },
    brick10: {
      label: 'Fly Ash Bricks (250×125×75 mm)',
      unit: 'Bricks',
      perHour: 960,
      min: 2000,
      max: 10000,
      step: 200,
      defaultQty: 7600,
      sellMin: 5.0,
      sellMax: 12.0,
      sellStep: 0.25,
      sellDefault: 7.0,
      costMin: 3.0,
      costMax: 8.0,
      costStep: 0.1,
      costDefault: 4.5,
    },
  },
  'jee-430': {
    brick9: {
      label: 'Fly Ash Bricks (9×4×3 inch)',
      unit: 'Bricks',
      note: 'Reference rated output: 4,500 bricks per shift (9×4×3 inch; 3 bricks per operation).',
      min: 1500,
      max: 6000,
      step: 100,
      defaultQty: 4500,
      sellMin: 4.0,
      sellMax: 9.0,
      sellStep: 0.25,
      sellDefault: 5.5,
      costMin: 2.5,
      costMax: 6.0,
      costStep: 0.1,
      costDefault: 3.6,
    },
    brick96: {
      label: 'Fly Ash Bricks (9×6×3 inch)',
      unit: 'Bricks',
      note: 'Reference rated output: 3,500 bricks per shift (9×6×3 inch).',
      min: 1000,
      max: 5000,
      step: 100,
      defaultQty: 3500,
      sellMin: 6.0,
      sellMax: 14.0,
      sellStep: 0.25,
      sellDefault: 8.5,
      costMin: 3.5,
      costMax: 9.5,
      costStep: 0.1,
      costDefault: 5.5,
    },
    paver: {
      label: 'Zigzag Paver Block',
      unit: 'Pavers',
      note: 'Reference rated output: 3,500 zigzag paver blocks per shift.',
      min: 1000,
      max: 5000,
      step: 100,
      defaultQty: 3500,
      sellMin: 12.0,
      sellMax: 28.0,
      sellStep: 0.5,
      sellDefault: 18.0,
      costMin: 8.0,
      costMax: 20.0,
      costStep: 0.5,
      costDefault: 12.5,
    },
  },
};

const inrFormatter = new Intl.NumberFormat('en-IN', {
  maximumFractionDigits: 0,
});

function formatINR(amount) {
  if (amount >= 10000000) {
    return `₹ ${(amount / 10000000).toFixed(2)} Cr`;
  }
  if (amount >= 100000) {
    return `₹ ${(amount / 100000).toFixed(2)} Lakh`;
  }
  return `₹ ${inrFormatter.format(Math.round(amount))}`;
}

function initProductPage() {
  // Set current year dynamically
  const yearEl = document.getElementById('currentYear');
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  const machineKey = document.body?.dataset?.machine || 'jee-4860';
  const PRESETS = MACHINE_PRESETS[machineKey] || MACHINE_PRESETS['jee-4860'];
  const shiftHours = MACHINE_SHIFT_HOURS[machineKey] || 8;

  const qtyInput = document.getElementById('roiShiftOutput');
  const sellInput = document.getElementById('roiSellingPrice');
  const costInput = document.getElementById('roiCostPrice');
  const daysInput = document.getElementById('roiWorkingDays');
  const presetButtons = document.querySelectorAll('.roi-preset-btn');

  if (!qtyInput || !sellInput || !costInput || !daysInput) return;

  const qtyValEl = document.getElementById('roiShiftOutputVal');
  const qtyLabelEl = document.getElementById('roiShiftOutputLabel');
  const sellValEl = document.getElementById('roiSellingPriceVal');
  const sellLabelEl = document.getElementById('roiSellingPriceLabel');
  const costValEl = document.getElementById('roiCostPriceVal');
  const costLabelEl = document.getElementById('roiCostPriceLabel');
  const daysValEl = document.getElementById('roiWorkingDaysVal');
  const presetNoteEl = document.getElementById('roiPresetNote');

  const dailyRevEl = document.getElementById('roiDailyRevenue');
  const dailyProfitEl = document.getElementById('roiDailyProfit');
  const monthlyUnitsEl = document.getElementById('roiMonthlyUnits');
  const monthlyProfitEl = document.getElementById('roiMonthlyProfit');
  const marginPctEl = document.getElementById('roiMarginPct');

  let activePreset = PRESETS.brick9;

  const calculate = () => {
    const qty = Number.parseFloat(qtyInput.value) || activePreset.defaultQty;
    const sellPrice = Number.parseFloat(sellInput.value) || activePreset.sellDefault;
    const costPrice = Number.parseFloat(costInput.value) || activePreset.costDefault;
    const days = Number.parseInt(daysInput.value, 10) || 25;

    const unitProfit = sellPrice - costPrice;
    const dailyRevenue = qty * sellPrice;
    const dailyProfit = qty * unitProfit;
    const monthlyUnits = qty * days;
    const monthlyProfit = dailyProfit * days;
    const marginPct = sellPrice > 0 ? (unitProfit / sellPrice) * 100 : 0;

    if (qtyValEl) qtyValEl.textContent = `${inrFormatter.format(qty)} ${activePreset.unit}`;
    if (sellValEl) sellValEl.textContent = `₹ ${sellPrice.toFixed(2)}`;
    if (costValEl) costValEl.textContent = `₹ ${costPrice.toFixed(2)}`;
    if (daysValEl) daysValEl.textContent = `${days} Days`;

    if (dailyRevEl) dailyRevEl.textContent = formatINR(dailyRevenue);
    if (dailyProfitEl) {
      dailyProfitEl.textContent = dailyProfit >= 0 ? formatINR(dailyProfit) : `- ${formatINR(Math.abs(dailyProfit))}`;
      dailyProfitEl.classList.toggle('roi-metric-success', dailyProfit >= 0);
      dailyProfitEl.classList.toggle('roi-metric-danger', dailyProfit < 0);
    }
    if (monthlyUnitsEl) {
      monthlyUnitsEl.textContent = `${inrFormatter.format(monthlyUnits)} ${activePreset.unit}`;
    }
    if (monthlyProfitEl) {
      monthlyProfitEl.textContent =
        monthlyProfit >= 0 ? formatINR(monthlyProfit) : `- ${formatINR(Math.abs(monthlyProfit))}`;
      monthlyProfitEl.classList.toggle('roi-metric-accent', monthlyProfit >= 0);
      monthlyProfitEl.classList.toggle('roi-metric-danger', monthlyProfit < 0);
    }
    if (marginPctEl) {
      marginPctEl.textContent = `${marginPct.toFixed(1)}% Gross Margin`;
      marginPctEl.classList.toggle('roi-metric-accent', marginPct >= 0);
      marginPctEl.classList.toggle('roi-metric-danger', marginPct < 0);
    }
  };

  const applyPreset = (presetKey) => {
    const preset = PRESETS[presetKey];
    if (!preset) return;
    activePreset = preset;

    qtyInput.min = String(preset.min);
    qtyInput.max = String(preset.max);
    qtyInput.step = String(preset.step);
    qtyInput.value = String(preset.defaultQty);

    sellInput.min = String(preset.sellMin);
    sellInput.max = String(preset.sellMax);
    sellInput.step = String(preset.sellStep);
    sellInput.value = String(preset.sellDefault);

    costInput.min = String(preset.costMin);
    costInput.max = String(preset.costMax);
    costInput.step = String(preset.costStep);
    costInput.value = String(preset.costDefault);

    if (qtyLabelEl) qtyLabelEl.textContent = `Production per Shift (${preset.unit}/Shift)`;
    if (sellLabelEl) sellLabelEl.textContent = `Est. Selling Price per Unit (₹)`;
    if (costLabelEl) costLabelEl.textContent = `Est. Production Cost per Unit (₹)`;
    if (presetNoteEl) {
      presetNoteEl.textContent = preset.note
        ? preset.note
        : `Reference rated output: ${inrFormatter.format(preset.perHour)} ${preset.unit.toLowerCase()}/hr (${inrFormatter.format(Math.round(preset.perHour * shiftHours))} per ${shiftHours}-hr rated shift).`;
    }

    presetButtons.forEach((btn) => {
      const isMatch = btn.dataset.preset === presetKey;
      btn.classList.toggle('is-active', isMatch);
      btn.setAttribute('aria-pressed', String(isMatch));
    });

    calculate();
  };

  presetButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const key = btn.dataset.preset;
      if (key) applyPreset(key);
    });
  });

  [qtyInput, sellInput, costInput, daysInput].forEach((input) => {
    input.addEventListener('input', calculate);
  });

  // Initialize defaults
  applyPreset('brick9');
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initProductPage, { once: true });
} else {
  initProductPage();
}
