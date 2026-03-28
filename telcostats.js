/**
 * telcostats.js
 * Telecom Statistics page — chart rendering, filtering, search, i18n.
 * Requires Chart.js loaded before this file.
 * Loaded via <script src="telcostats.js" defer></script>
 *
 * Security: no innerHTML assignments, no eval(), textContent used throughout.
 */

'use strict';

/* ══════════════════════════════════════════════════
   TELECOM STATISTICS TRANSLATIONS
   Merged with main.js TRANSLATIONS via window.TS_EXTRA
   ══════════════════════════════════════════════════ */
const TS_TRANSLATIONS = {
  en: {
    /* Hero */
    stats_label:          'Market Intelligence',
    stats_hero_title:     'Telecom Statistics',
    stats_hero_sub:       'Comprehensive quarterly market data, subscriber counts, and sector performance indicators for Botswana\'s regulated communications industry.',
    stats_period:         'Period: March 2024',
    stats_updated:        'Last updated: Q1 2024',
    stats_download_report:'Download Full Report (PDF)',
    search_placeholder:   'Search BOCRA…',

    /* KPIs */
    kpi_mobile_money:     'Mobile Money Subscriptions',
    kpi_mobile_broadband: 'Mobile Broadband',
    kpi_fixed_broadband:  'Fixed Broadband',
    kpi_fixed_telephony:  'Fixed Telephony',
    kpi_mobile_telephony: 'Mobile Telephony',

    /* Filters */
    filter_period:        'Period',
    filter_sector:        'Sector',
    period_2020:          '2020',
    period_2021:          '2021',
    period_2022:          '2022',
    period_all:           'All Years',
    sector_all:           'All',
    sector_mobile:        'Mobile',
    sector_fixed:         'Fixed',
    sector_internet:      'Internet',
    stats_search_placeholder: 'Search charts…',
    export_csv:           'Export CSV',

    /* Chart cards */
    chart_mobile_money_label:    'Mobile Money',
    chart_mobile_money_title:    'Mobile Money Subscriptions',
    chart_mobile_broadband_label:'Mobile Internet',
    chart_mobile_broadband_title:'Mobile Broadband Subscriptions',
    chart_fixed_broadband_label: 'Fixed Internet',
    chart_fixed_broadband_title: 'Fixed Broadband Subscriptions',
    chart_fixed_tel_label:       'Fixed Telephony',
    chart_fixed_tel_title:       'Fixed Telephony Subscriptions',
    chart_prepaid_label:         'Mobile Telephony',
    chart_prepaid_title:         'Prepaid & Postpaid Subscriptions',
    chart_mobile_tel_label:      'Mobile Operators',
    chart_mobile_tel_title:      'Mobile Telephony Subscriptions',
    chart_period_march:          'as at March 2024',

    /* Insight */
    insight_label: 'Market Insight',
    insight_title: 'Operator Market Share',

    /* Table */
    table_label: 'Raw Data',
    table_title: 'Subscription Summary Table',
    table_sub:   'Quarterly subscriber data across all regulated sectors.',
    download_csv:'Download CSV',
    th_quarter:           'Quarter',
    th_mobile_money:      'Mobile Money',
    th_mobile_broadband:  'Mobile Broadband',
    th_fixed_broadband:   'Fixed Broadband',
    th_fixed_tel:         'Fixed Telephony',
    th_mobile_tel:        'Mobile Telephony',
    th_prepaid:           'Prepaid',
    th_postpaid:          'Postpaid',

    /* Resources */
    resources_label: 'Publications',
    resources_title: 'Download Reports & Data',
    resources_sub:   'Access full quarterly statistical reports and archived datasets.',
    res_q1_2024:     'Q1 2024 Telecom Statistics Report',
    res_q4_2023:     'Q4 2023 Telecom Statistics Report',
    res_subscriber_data: 'Subscriber Data 2017–2024',
    res_annual_2023: 'Annual Sector Performance Report 2023',

    /* No results */
    no_results_title: 'No charts match your search',
    no_results_sub:   'Try different keywords or clear your filters.',
    reset_filters:    'Reset Filters',
  },

  tn: {
    stats_label:          'Tshedimoso ya Mmaraka',
    stats_hero_title:     'Dipalopalo tsa Thekenoloji ya Dikomunikasho',
    stats_hero_sub:       'Tshedimoso ya kotara ya mmaraka, palo ya barekisi, le dipalopalo tsa tiriso mo indusetere ya dikomunikasho tse di rulagantsweng mo Botswana.',
    stats_period:         'Nako: Mopitlwe 2024',
    stats_updated:        'Go nneetswa: Q1 2024',
    stats_download_report:'Laisa Tlalelopele (PDF)',
    search_placeholder:   'Batla BOCRA…',

    kpi_mobile_money:     'Dirulaganyetso tsa Madi a Megala',
    kpi_mobile_broadband: 'Inthanete ya Megala',
    kpi_fixed_broadband:  'Inthanete e e Emisitsweng',
    kpi_fixed_telephony:  'Mogala o o Emisitsweng',
    kpi_mobile_telephony: 'Mogala wa Megala',

    filter_period:        'Nako',
    filter_sector:        'Lefapha',
    period_2020:          '2020',
    period_2021:          '2021',
    period_2022:          '2022',
    period_all:           'Dingwaga Tsotlhe',
    sector_all:           'Tsotlhe',
    sector_mobile:        'Megala',
    sector_fixed:         'E e Emisitsweng',
    sector_internet:      'Inthanete',
    stats_search_placeholder: 'Batla ditshwantsho…',
    export_csv:           'Romela CSV',

    chart_mobile_money_label:    'Madi a Megala',
    chart_mobile_money_title:    'Dirulaganyetso tsa Madi a Megala',
    chart_mobile_broadband_label:'Inthanete ya Megala',
    chart_mobile_broadband_title:'Dirulaganyetso tsa Inthanete ya Megala',
    chart_fixed_broadband_label: 'Inthanete e e Emisitsweng',
    chart_fixed_broadband_title: 'Dirulaganyetso tsa Inthanete e e Emisitsweng',
    chart_fixed_tel_label:       'Mogala o o Emisitsweng',
    chart_fixed_tel_title:       'Dirulaganyetso tsa Mogala o o Emisitsweng',
    chart_prepaid_label:         'Mogala wa Megala',
    chart_prepaid_title:         'Dirulaganyetso tsa Prepaid le Postpaid',
    chart_mobile_tel_label:      'Bakopi ba Megala',
    chart_mobile_tel_title:      'Dirulaganyetso tsa Mogala wa Megala',
    chart_period_march:          'go ya ka Mopitlwe 2024',

    insight_label: 'Tshedimoso ya Mmaraka',
    insight_title: 'Kabelo ya Mmaraka ya Bakopi',

    table_label: 'Tshedimoso ya Botlhe',
    table_title: 'Tafole ya Sekao sa Barulaganyetsi',
    table_sub:   'Tshedimoso ya kotara ya barulaganyetsi mo mafapheng otlhe.',
    download_csv:'Laisa CSV',
    th_quarter:           'Kotara',
    th_mobile_money:      'Madi a Megala',
    th_mobile_broadband:  'Inthanete ya Megala',
    th_fixed_broadband:   'Inthanete e e Emisitsweng',
    th_fixed_tel:         'Mogala o o Emisitsweng',
    th_mobile_tel:        'Mogala wa Megala',
    th_prepaid:           'Prepaid',
    th_postpaid:          'Postpaid',

    resources_label: 'Dikgatiso',
    resources_title: 'Laisa Dipegelo le Tshedimoso',
    resources_sub:   'Bona dipegelo tsa kotara tse di feletseng le makgetho a go batlwa.',
    res_q1_2024:     'Tlalelopele ya Q1 2024',
    res_q4_2023:     'Tlalelopele ya Q4 2023',
    res_subscriber_data: 'Tshedimoso ya Barulaganyetsi 2017–2024',
    res_annual_2023: 'Tlalelopele ya Ngwaga wa 2023',

    no_results_title: 'Ga go na ditshwantsho tse di dumalanang le go batlwa ga gago',
    no_results_sub:   'Leka mafoko a mangwe kgotsa phimola ditseletsele.',
    reset_filters:    'Phimola Ditseletsele',
  }
};

/* ══════════════════════════════════════════════════
   DATA
   ══════════════════════════════════════════════════ */
const QUARTERS = ['Mar-07','Mar-08','Mar-09','Mar-20','Mar-21','Mar-22','Mar-23','Mar-24'];

const DATA = {
  mobileMoney: {
    labels: QUARTERS,
    datasets: [
      { label: 'Mascom', data: [280000,420000,610000,1100000,1380000,1650000,1940000,2200000], backgroundColor: '#0074AF' },
      { label: 'Orange', data: [190000,310000,480000,870000,1040000,1230000,1410000,1590000], backgroundColor: '#F5A623' },
      { label: 'BTC',    data: [40000,80000,130000,310000,390000,490000,580000,660000],       backgroundColor: '#1A7A4A' },
      { label: 'Botswana Fibre', data: [0,0,0,80000,130000,200000,260000,320000],             backgroundColor: '#C0392B' },
    ]
  },
  mobileBroadband: {
    labels: QUARTERS,
    datasets: [
      { label: 'Mascom', data: [210000,340000,510000,900000,1100000,1310000,1540000,1760000], backgroundColor: '#0074AF' },
      { label: 'Orange', data: [150000,240000,380000,640000,780000,960000,1120000,1290000],   backgroundColor: '#F5A623' },
      { label: 'BTC',    data: [30000,60000,100000,220000,310000,400000,490000,570000],       backgroundColor: '#1A7A4A' },
      { label: 'Botswana Fibre', data: [0,0,0,50000,90000,150000,200000,250000],             backgroundColor: '#C0392B' },
    ]
  },
  fixedBroadband: {
    labels: QUARTERS,
    datasets: [
      { label: 'Phuthego', data: [8000,15000,26000,58000,74000,90000,108000,126000],  backgroundColor: '#9B59B6' },
      { label: 'Otesha',   data: [5000,10000,18000,36000,47000,60000,73000,85000],    backgroundColor: '#F5A623' },
      { label: 'BTC',      data: [12000,22000,35000,65000,80000,98000,118000,138000], backgroundColor: '#1A7A4A' },
      { label: 'Botswana Fibre', data: [0,0,0,14000,24000,36000,48000,60000],         backgroundColor: '#C0392B' },
    ]
  },
  fixedTelephony: {
    labels: QUARTERS,
    datasets: [
      { label: 'BTC', data: [160000,165000,162000,160000,158000,150000,144000,142000], backgroundColor: '#9B59B6' },
    ]
  },
  prepaidPostpaid: {
    labels: QUARTERS,
    datasets: [
      { label: 'Prepaid',  data: [800000,1000000,1300000,2800000,3200000,3600000,4000000,4300000], backgroundColor: '#0074AF' },
      { label: 'Postpaid', data: [60000,80000,110000,240000,290000,340000,380000,410000],           backgroundColor: '#F5A623' },
    ]
  },
  mobileTelephony: {
    labels: QUARTERS,
    datasets: [
      { label: 'Otesha',   data: [300000,480000,700000,1400000,1670000,1900000,2100000,2300000],   backgroundColor: '#0074AF' },
      { label: 'Mascom',   data: [250000,380000,560000,1100000,1310000,1490000,1680000,1880000],   backgroundColor: '#F5A623' },
      { label: 'BTC',      data: [80000,130000,190000,400000,490000,570000,640000,710000],         backgroundColor: '#1A7A4A' },
      { label: 'Botswana Fibre', data: [0,0,0,110000,180000,270000,340000,420000],               backgroundColor: '#C0392B' },
    ]
  },
  marketShare: {
    labels: ['Mascom', 'Orange', 'BTC', 'Botswana Fibre'],
    data:   [42, 35, 15, 8],
    colors: ['#0074AF', '#F5A623', '#1A7A4A', '#C0392B'],
  }
};

/* Table summary data */
const TABLE_ROWS = [
  { q:'Mar-2024', mm:'3,200,000', mb:'2,800,000', fb:'185,000', ft:'142,000', mt:'4,100,000', pre:'3,680,000', post:'420,000' },
  { q:'Mar-2023', mm:'2,940,000', mb:'2,490,000', fb:'165,000', ft:'148,000', mt:'3,760,000', pre:'3,380,000', post:'380,000' },
  { q:'Mar-2022', mm:'2,650,000', mb:'2,140,000', fb:'148,000', ft:'154,000', mt:'3,300,000', pre:'2,960,000', post:'340,000' },
  { q:'Mar-2021', mm:'2,340,000', mb:'1,870,000', fb:'130,000', ft:'158,000', mt:'2,950,000', pre:'2,660,000', post:'290,000' },
  { q:'Mar-2020', mm:'2,050,000', mb:'1,590,000', fb:'108,000', ft:'162,000', mt:'2,550,000', pre:'2,310,000', post:'240,000' },
  { q:'Mar-2009', mm:'610,000',   mb:'510,000',   fb:'26,000',  ft:'165,000', mt:'1,560,000', pre:'1,450,000', post:'110,000' },
  { q:'Mar-2008', mm:'420,000',   mb:'340,000',   fb:'15,000',  ft:'166,000', mt:'1,100,000', pre:'1,020,000', post:'80,000' },
  { q:'Mar-2007', mm:'280,000',   mb:'210,000',   fb:'8,000',   ft:'160,000', mt:'860,000',   pre:'800,000',   post:'60,000' },
];

/* Search index for chart cards */
const CHART_SEARCH_INDEX = [
  { id: 1, keywords: 'mobile money madi megala mascom orange btc financial payment' },
  { id: 2, keywords: 'mobile broadband internet connectivity data subscriptions megala inthanete' },
  { id: 3, keywords: 'fixed broadband internet wired connectivity btc phuthego otesha' },
  { id: 4, keywords: 'fixed telephony landline phone btc mogala emisitsweng' },
  { id: 5, keywords: 'prepaid postpaid telephony mobile subscriptions pay go' },
  { id: 6, keywords: 'mobile telephony operators mascom orange btc subscriptions megala mogala' },
];

/* ══════════════════════════════════════════════════
   CHART DEFAULTS
   ══════════════════════════════════════════════════ */
const CHART_DEFAULTS = {
  font: { family: "'DM Sans', sans-serif", size: 11 },
  responsive: true,
  maintainAspectRatio: false,
  animation: { duration: 600, easing: 'easeInOutQuart' },
  plugins: {
    legend: {
      position: 'bottom',
      labels: {
        boxWidth: 12,
        padding: 14,
        font: { family: "'DM Sans', sans-serif", size: 11 }
      }
    },
    tooltip: {
      backgroundColor: '#0A2540',
      titleFont:  { family: "'DM Sans', sans-serif", size: 12, weight: '600' },
      bodyFont:   { family: "'DM Sans', sans-serif", size: 11 },
      padding: 10,
      cornerRadius: 6,
      callbacks: {
        label: ctx => ' ' + ctx.dataset.label + ': ' + ctx.parsed.y.toLocaleString()
      }
    }
  },
  scales: {
    x: {
      grid: { display: false },
      ticks: { font: { family: "'DM Sans', sans-serif", size: 10 } }
    },
    y: {
      grid: { color: 'rgba(214,220,229,.5)' },
      ticks: {
        font: { family: "'DM Sans', sans-serif", size: 10 },
        callback: v => v >= 1000000 ? (v/1000000).toFixed(1)+'M'
                     : v >= 1000    ? (v/1000).toFixed(0)+'K'
                     : v
      }
    }
  }
};

/* ══════════════════════════════════════════════════
   CHART REGISTRY
   ══════════════════════════════════════════════════ */
const chartInstances = {};

function buildBarConfig(dataObj, stacked) {
  return {
    type: 'bar',
    data: {
      labels: dataObj.labels,
      datasets: dataObj.datasets.map(d => ({
        ...d,
        borderRadius: 3,
        borderSkipped: 'bottom',
        hoverBackgroundColor: d.backgroundColor,
      }))
    },
    options: {
      ...JSON.parse(JSON.stringify(CHART_DEFAULTS)),
      plugins: {
        ...JSON.parse(JSON.stringify(CHART_DEFAULTS.plugins)),
        legend: { ...JSON.parse(JSON.stringify(CHART_DEFAULTS.plugins.legend)) }
      },
      scales: {
        x: {
          ...JSON.parse(JSON.stringify(CHART_DEFAULTS.scales.x)),
          stacked: !!stacked,
        },
        y: {
          ...JSON.parse(JSON.stringify(CHART_DEFAULTS.scales.y)),
          stacked: !!stacked,
        }
      }
    }
  };
}

function buildLineConfig(dataObj) {
  return {
    type: 'line',
    data: {
      labels: dataObj.labels,
      datasets: dataObj.datasets.map(d => ({
        ...d,
        backgroundColor: d.backgroundColor + '22',
        borderColor: d.backgroundColor,
        borderWidth: 2.5,
        pointRadius: 4,
        pointHoverRadius: 6,
        fill: false,
        tension: 0.35,
      }))
    },
    options: {
      ...JSON.parse(JSON.stringify(CHART_DEFAULTS)),
      plugins: {
        ...JSON.parse(JSON.stringify(CHART_DEFAULTS.plugins)),
        legend: { ...JSON.parse(JSON.stringify(CHART_DEFAULTS.plugins.legend)) }
      },
      scales: JSON.parse(JSON.stringify(CHART_DEFAULTS.scales))
    }
  };
}

function buildDoughnutConfig(dataObj) {
  return {
    type: 'doughnut',
    data: {
      labels: dataObj.labels,
      datasets: [{
        data: dataObj.data,
        backgroundColor: dataObj.colors,
        borderWidth: 2,
        borderColor: '#fff',
        hoverOffset: 8,
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      cutout: '68%',
      animation: { duration: 600 },
      plugins: {
        legend: {
          display: false,
        },
        tooltip: {
          backgroundColor: '#0A2540',
          callbacks: {
            label: ctx => ' ' + ctx.label + ': ' + ctx.parsed + '%'
          }
        }
      }
    }
  };
}

function initChart(id, config) {
  const canvas = document.getElementById('chart' + id);
  if (!canvas) return;
  if (chartInstances[id]) chartInstances[id].destroy();
  chartInstances[id] = new Chart(canvas, config);
}

function initAllCharts() {
  initChart(1, buildBarConfig(DATA.mobileMoney));
  initChart(2, buildBarConfig(DATA.mobileBroadband));
  initChart(3, buildBarConfig(DATA.fixedBroadband));
  initChart(4, buildBarConfig(DATA.fixedTelephony));
  initChart(5, buildBarConfig(DATA.prepaidPostpaid));
  initChart(6, buildBarConfig(DATA.mobileTelephony));

  /* Market share doughnut */
  const msCanvas = document.getElementById('chartMarketShare');
  if (msCanvas) {
    if (chartInstances['ms']) chartInstances['ms'].destroy();
    chartInstances['ms'] = new Chart(msCanvas, buildDoughnutConfig(DATA.marketShare));
  }
}

/* ══════════════════════════════════════════════════
   CHART TYPE TOGGLE
   ══════════════════════════════════════════════════ */
document.querySelectorAll('.chart-type-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    const chartId = btn.getAttribute('data-chart');
    const type    = btn.getAttribute('data-type');

    /* Update button states */
    document.querySelectorAll('.chart-type-btn[data-chart="' + chartId + '"]').forEach(b => {
      b.classList.remove('active');
      b.setAttribute('aria-pressed', 'false');
    });
    btn.classList.add('active');
    btn.setAttribute('aria-pressed', 'true');

    /* Get data for this chart */
    const dataMap = {
      '1': DATA.mobileMoney,
      '2': DATA.mobileBroadband,
      '3': DATA.fixedBroadband,
      '4': DATA.fixedTelephony,
      '5': DATA.prepaidPostpaid,
      '6': DATA.mobileTelephony,
    };
    const dataObj = dataMap[chartId];
    if (!dataObj) return;

    let cfg;
    if (type === 'bar')      cfg = buildBarConfig(dataObj);
    else if (type === 'line') cfg = buildLineConfig(dataObj);
    else if (type === 'doughnut') {
      /* Prepaid/postpaid doughnut: use last values */
      const dData = {
        labels: dataObj.datasets.map(d => d.label),
        data:   dataObj.datasets.map(d => Math.round(d.data[d.data.length-1] / 10000)),
        colors: dataObj.datasets.map(d => d.backgroundColor),
      };
      cfg = buildDoughnutConfig(dData);
    }
    if (cfg) initChart(parseInt(chartId), cfg);
  });
});

/* ══════════════════════════════════════════════════
   CHART DOWNLOAD
   ══════════════════════════════════════════════════ */
document.querySelectorAll('.chart-download-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    const chartId = btn.getAttribute('data-chart');
    const inst = chartInstances[parseInt(chartId)];
    if (!inst) return;
    const link = document.createElement('a');
    link.download = 'bocra-chart-' + chartId + '.png';
    link.href = inst.canvas.toDataURL('image/png');
    link.click();
  });
});

/* ══════════════════════════════════════════════════
   SECTOR FILTER
   ══════════════════════════════════════════════════ */
let activeSector = 'all';
let activeSearch = '';

function applyFilters() {
  const cards   = document.querySelectorAll('.chart-card');
  const noRes   = document.getElementById('statsNoResults');
  let visible   = 0;
  const needle  = activeSearch.toLowerCase().trim();

  cards.forEach(card => {
    const sectorAttr = card.getAttribute('data-sector') || '';
    const titleEn    = (card.getAttribute('data-title-en') || '').toLowerCase();
    const titleTn    = (card.getAttribute('data-title-tn') || '').toLowerCase();
    const chartId    = parseInt(card.querySelector('[data-chart]') ?
                        card.querySelector('[data-chart]').getAttribute('data-chart') : '0');
    const searchEntry = CHART_SEARCH_INDEX.find(e => e.id === chartId);
    const keywords   = searchEntry ? searchEntry.keywords.toLowerCase() : '';

    const sectorMatch = activeSector === 'all' || sectorAttr.indexOf(activeSector) !== -1;
    const searchMatch = !needle
      || titleEn.indexOf(needle) !== -1
      || titleTn.indexOf(needle) !== -1
      || keywords.indexOf(needle) !== -1;

    if (sectorMatch && searchMatch) {
      card.hidden = false;
      visible++;
    } else {
      card.hidden = true;
    }
  });

  if (noRes) noRes.hidden = visible > 0;
}

document.querySelectorAll('.stats-sector-tab').forEach(tab => {
  tab.addEventListener('click', () => {
    activeSector = tab.getAttribute('data-sector');
    document.querySelectorAll('.stats-sector-tab').forEach(t => {
      t.classList.remove('active');
      t.setAttribute('aria-selected', 'false');
    });
    tab.classList.add('active');
    tab.setAttribute('aria-selected', 'true');
    applyFilters();
  });
});

/* Stats search input */
const statsSearchEl = document.getElementById('statsSearch');
if (statsSearchEl) {
  let searchTimer;
  statsSearchEl.addEventListener('input', () => {
    clearTimeout(searchTimer);
    searchTimer = setTimeout(() => {
      activeSearch = statsSearchEl.value;
      applyFilters();
    }, 250);
  });
}

/* Reset */
const resetBtn = document.getElementById('statsResetBtn');
if (resetBtn) {
  resetBtn.addEventListener('click', () => {
    activeSector = 'all';
    activeSearch = '';
    if (statsSearchEl) statsSearchEl.value = '';
    document.querySelectorAll('.stats-sector-tab').forEach(t => {
      t.classList.remove('active');
      t.setAttribute('aria-selected', 'false');
    });
    const allTab = document.querySelector('.stats-sector-tab[data-sector="all"]');
    if (allTab) { allTab.classList.add('active'); allTab.setAttribute('aria-selected', 'true'); }
    applyFilters();
  });
}

/* ══════════════════════════════════════════════════
   PERIOD FILTER (visual – future: re-slice data)
   ══════════════════════════════════════════════════ */
document.querySelectorAll('.stats-period-tab').forEach(tab => {
  tab.addEventListener('click', () => {
    document.querySelectorAll('.stats-period-tab').forEach(t => {
      t.classList.remove('active');
      t.setAttribute('aria-selected', 'false');
    });
    tab.classList.add('active');
    tab.setAttribute('aria-selected', 'true');

    const period = tab.getAttribute('data-period');
    /* Filter chart data labels by year */
    const yearMap = { '2020': 4, '2021': 5, '2022': 6, all: QUARTERS.length };
    const upTo    = yearMap[period] || QUARTERS.length;
    const slicedQ = QUARTERS.slice(0, upTo);

    const dataKeys = ['mobileMoney','mobileBroadband','fixedBroadband','fixedTelephony','prepaidPostpaid','mobileTelephony'];
    const chartIds = [1, 2, 3, 4, 5, 6];

    dataKeys.forEach((key, i) => {
      const inst = chartInstances[chartIds[i]];
      if (!inst) return;
      inst.data.labels = slicedQ;
      inst.data.datasets = DATA[key].datasets.map(ds => ({
        ...ds,
        data: ds.data.slice(0, upTo)
      }));
      inst.update();
    });
  });
});

/* ══════════════════════════════════════════════════
   CSV EXPORT
   ══════════════════════════════════════════════════ */
const exportBtn = document.getElementById('statsExportBtn');
if (exportBtn) {
  exportBtn.addEventListener('click', () => {
    const headers = ['Quarter','Mobile Money','Mobile Broadband','Fixed Broadband','Fixed Telephony','Mobile Telephony','Prepaid','Postpaid'];
    const rows    = TABLE_ROWS.map(r => [r.q, r.mm, r.mb, r.fb, r.ft, r.mt, r.pre, r.post].join(','));
    const csv     = [headers.join(','), ...rows].join('\n');
    const blob    = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url     = URL.createObjectURL(blob);
    const link    = document.createElement('a');
    link.href     = url;
    link.download = 'bocra-telecom-stats.csv';
    link.click();
    URL.revokeObjectURL(url);
  });
}

/* ══════════════════════════════════════════════════
   TABLE POPULATION
   ══════════════════════════════════════════════════ */
function populateTable() {
  const tbody = document.getElementById('statsTableBody');
  if (!tbody) return;
  tbody.textContent = '';

  TABLE_ROWS.forEach((row, idx) => {
    const tr = document.createElement('tr');
    const cells = [row.q, row.mm, row.mb, row.fb, row.ft, row.mt, row.pre, row.post];
    cells.forEach((cell, ci) => {
      const td = document.createElement('td');
      td.textContent = cell;
      if (idx === 0 && ci > 0) td.className = 'td-highlight';
      tr.appendChild(td);
    });
    tbody.appendChild(tr);
  });
}

/* ══════════════════════════════════════════════════
   i18n EXTENSION
   Merge TS_TRANSLATIONS into main.js TRANSLATIONS if available
   Otherwise apply locally.
   ══════════════════════════════════════════════════ */
function applyTsTranslations(lang) {
  const t = TS_TRANSLATIONS[lang] || TS_TRANSLATIONS.en;
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    if (t[key]) el.textContent = t[key];
  });
  document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
    const key = el.getAttribute('data-i18n-placeholder');
    if (t[key]) el.setAttribute('placeholder', t[key]);
  });
  /* Update chart card titles from data-title attributes */
  document.querySelectorAll('.chart-card').forEach(card => {
    const attr = 'data-title-' + lang;
    const title = card.getAttribute(attr) || card.getAttribute('data-title-en');
    if (title) {
      const h2 = card.querySelector('.chart-card-title');
      if (h2 && !h2.getAttribute('data-i18n')) h2.textContent = title;
    }
  });
}

/* Listen for language toggle — cooperate with main.js */
document.querySelectorAll('.lang-toggle button').forEach(btn => {
  btn.addEventListener('click', () => {
    const lang = btn.getAttribute('data-lang') || 'en';
    setTimeout(() => applyTsTranslations(lang), 10); /* after main.js runs */
  });
});

/* ══════════════════════════════════════════════════
   EXTEND MAIN.JS SEARCH INDEX
   ══════════════════════════════════════════════════ */
(function extendSearchIndex() {
  /* Wait for main.js to define SITE_INDEX, then add telcostats entries */
  const extra = [
    { title: 'Telecom Statistics – Mobile Money', desc: 'Quarterly mobile money subscription data by operator', href: 'telcostats.html', label: 'Statistics' },
    { title: 'Telecom Statistics – Mobile Broadband', desc: 'Mobile broadband subscriber trends in Botswana', href: 'telcostats.html', label: 'Statistics' },
    { title: 'Telecom Statistics – Fixed Broadband', desc: 'Fixed broadband subscriptions by provider', href: 'telcostats.html', label: 'Statistics' },
    { title: 'Telecom Statistics – Fixed Telephony', desc: 'Fixed telephony trends and BTC subscriber data', href: 'telcostats.html', label: 'Statistics' },
    { title: 'Telecom Statistics – Market Share', desc: 'Operator market share breakdown for Botswana telecoms', href: 'telcostats.html', label: 'Statistics' },
    { title: 'Telecom Statistics – Prepaid & Postpaid', desc: 'Prepaid vs postpaid mobile telephony subscriptions', href: 'telcostats.html', label: 'Statistics' },
    { title: 'Q1 2024 Telecom Statistics Report', desc: 'Full quarterly report for March 2024', href: 'telcostats.html', label: 'Report' },
    { title: 'Annual Sector Performance Report 2023', desc: 'Annual review of all regulated communications sectors', href: 'telcostats.html', label: 'Report' },
  ];

  function tryInject() {
    if (typeof window.SITE_INDEX !== 'undefined') {
      window.SITE_INDEX = window.SITE_INDEX.concat(extra);
    } else {
      /* Define it so main.js can pick it up or fall through */
      window.TS_EXTRA_INDEX = extra;
    }
  }
  /* Try immediately and after a tick */
  tryInject();
  setTimeout(tryInject, 100);
})();

/* ══════════════════════════════════════════════════
   INIT
   ══════════════════════════════════════════════════ */
document.addEventListener('DOMContentLoaded', () => {
  initAllCharts();
  populateTable();
  applyTsTranslations('en');
});
