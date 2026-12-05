/**
 * 肉类加工页面小工具
 */

// ============================================================
// 1. 状态管理
// ============================================================

/** 当前步骤，从1开始 */
let nwCurrentStep = 1;

/** 存储用户选择数据 */
const nwFormData = {
  meatState: '',
  process: '',
  capacity: ''
};

// ============================================================
// 2. 产品数据库（基于 Newin 官方产品目录）
// ============================================================

const nwProductDB = [
  {
    id: 'QX-250',
    name: 'Newin QX-250 Commercial Meat Cutter Machine (250kg/h)',
    capacity: '250',
    meatState: ['fresh', 'frozen'],
    process: ['slice'],
    description: 'Features a vertical slicing blade assembly with removable blade sets for easy cleaning. Ideal for medium commissaries and dining chains.',
    lineCombo: ['DMS-201 Floor Meat Grinder', 'NWTR8SH Tenderizer Machine']
  },
  {
    id: 'QE-500',
    name: 'Newin QE-500 Vertical Commercial Meat Cutter Machine (500kg/h)',
    capacity: '500',
    meatState: ['fresh'],
    process: ['slice'],
    description: 'Heavy-duty stainless steel vertical structure built for central kitchens, delivering continuous high-speed precision slicing.',
    lineCombo: ['DS-180 Industrial Cutter', 'Vacuum Packaging System']
  },
  {
    id: 'NW-800',
    name: 'Newin Heavy-Duty Industrial Meat Cutter Machine (800kg/h)',
    capacity: '800',
    meatState: ['fresh', 'frozen'],
    process: ['slice'],
    description: 'Designed for continuous industrial production lines with extra-wide feed chute, high-hardness alloy blades, and variable speed frequency control.',
    lineCombo: ['Vacuum Tumbler Machine', 'Automatic Conveyor Line']
  },
  {
    id: 'NW-200',
    name: 'Newin NW-200 304 Stainless Steel Fresh Chicken Cutter Machine',
    capacity: '250',
    meatState: ['bone'],
    process: ['slice'],
    description: 'Special hardened alloy saw-blades slice cleanly through bone-in cuts and whole poultry without bone splinters.',
    lineCombo: ['High-Pressure Washer', 'Marinade Tumbling Machine']
  },
  {
    id: 'DMS-201',
    name: 'Newin DMS-201 Multi-Functional Floor-Type Meat Grinder Machine',
    capacity: '250',
    meatState: ['fresh', 'frozen'],
    process: ['grind'],
    description: 'High-torque industrial motor engineered for smooth meat fiber preservation, continuous extrusion, and effortless sanitation.',
    lineCombo: ['Meat Mixer', 'Meatball Forming Machine']
  },
  {
    id: 'NWTR8SH',
    name: 'Newin NWTR8SH Commercial Meat Tenderizer Machine',
    capacity: '150',
    meatState: ['fresh'],
    process: ['tender'],
    description: 'Dual-row tenderizing rollers break down tough muscle fibers rapidly to enhance tenderness and accelerate marinade absorption.',
    lineCombo: ['QX-250 Slicer Machine', 'Vacuum Marinating Container']
  },
  {
    id: 'PORK-SKIN',
    name: 'Commercial Pork Peeling & Derinding Machine',
    capacity: '250',
    meatState: ['skin'],
    process: ['skinning'],
    description: 'Precision skinning and fat depth adjustment with minimal yield loss, conforming to strict food hygiene standards.',
    lineCombo: ['DH-300 Horizontal Slitting Machine']
  }
];

// ============================================================
// 3. 核心交互函数
// ============================================================

/**
 * 选择选项卡片
 * @param {string} key - 数据键名 (meatState, process, capacity)
 * @param {string} val - 选中的值
 * @param {HTMLElement} element - 被点击的卡片元素
 */
function nwSelectOption(key, val, element) {
  nwFormData[key] = val;
  const parent = element.parentElement;
  parent.querySelectorAll('.nw-option-card').forEach(c => c.classList.remove('nw-selected'));
  element.classList.add('nw-selected');
}

/**
 * 切换步骤
 * @param {number} delta - 步进值 (+1 或 -1)
 */
function nwChangeStep(delta) {
  // 向前时进行必填校验
  if (delta > 0) {
    if (nwCurrentStep === 1 && !nwFormData.meatState) {
      alert('Please select meat raw material condition');
      return;
    }
    if (nwCurrentStep === 2 && !nwFormData.process) {
      alert('Please select processing craft');
      return;
    }
    if (nwCurrentStep === 3 && !nwFormData.capacity) {
      alert('Please select required output capacity');
      return;
    }
  }

  nwCurrentStep += delta;

  // 更新步骤显示
  document.querySelectorAll('.nw-wizard-step').forEach((s, i) => {
    s.classList.toggle('nw-active', i + 1 === nwCurrentStep);
  });
  document.querySelectorAll('.nw-step-item').forEach((ind, i) => {
    ind.classList.toggle('nw-active', i + 1 <= nwCurrentStep);
  });

  // 控制按钮状态
  const prevBtn = document.getElementById('nwPrevBtn');
  const nextBtn = document.getElementById('nwNextBtn');
  
  if (prevBtn) {
    prevBtn.disabled = nwCurrentStep === 1;
  }
  
  if (nwCurrentStep === 4) {
    if (nextBtn) nextBtn.style.display = 'none';
    nwRenderRecommendations();
  } else {
    if (nextBtn) nextBtn.style.display = 'block';
  }
}

// ============================================================
// 4. 推荐结果渲染
// ============================================================

/**
 * 渲染推荐结果
 * 根据用户选择匹配最佳设备，并展示主机及产线组合
 */
function nwRenderRecommendations() {
  let matched = nwProductDB.find(p => 
    p.meatState.includes(nwFormData.meatState) && 
    p.process.includes(nwFormData.process) &&
    (p.capacity === nwFormData.capacity || parseInt(p.capacity) >= parseInt(nwFormData.capacity))
  );

  // 如果没有完全匹配，则回退到工艺匹配或第一个产品
  if (!matched) {
    matched = nwProductDB.find(p => p.process.includes(nwFormData.process)) || nwProductDB[0];
  }

  const html = `
    <div class="nw-result-box">
      <div class="nw-result-header">
        <h3 style="margin:0;">🏆 Recommended Standalone Machine: ${matched.name}</h3>
        <span class="nw-badge">Best Match</span>
      </div>
      <p><strong>Key Highlights:</strong> ${matched.description}</p>
      <p><strong>Capacity Rating:</strong> Rated up to ${nwFormData.capacity} kg/h</p>
    </div>

    <div class="nw-result-box" style="background:#eef7ff;">
      <h4 style="margin-top:0;">🔗 Recommended Production Line Combination:</h4>
      <ul>
        <li><strong>Pre-Processing:</strong> Raw Material Washing & Defrosting Station</li>
        <li><strong>Core Cutting Unit:</strong> ${matched.name}</li>
        <li><strong>Auxiliary Line Setup:</strong> ${matched.lineCombo.join(' + ')}</li>
      </ul>
    </div>
  `;

  const resultContainer = document.getElementById('nwResultContent');
  if (resultContainer) {
    resultContainer.innerHTML = html;
  }
}

// ============================================================
// 5. 辅助功能函数
// ============================================================

/**
 * 导出/打印 PDF (调用浏览器打印)
 */
function nwExportPDF() {
  window.print();
}


// END




// 肉类加工小工具js

    function updateSliderVal(id, targetId, unit) {
        var el = document.getElementById(id);
        var target = document.getElementById(targetId);
        if (el && target) {
            var val = parseFloat(el.value);
            target.innerText = val.toLocaleString() + unit;
        }
    }

    function calculateROI() {
        var catEl = document.getElementById('equipmentCategory');
        if (!catEl) return;

        var category = catEl.value;
        var dailyVolume = parseFloat(document.getElementById('dailyVolume').value) || 0;
        var staffCount = parseFloat(document.getElementById('staffCount').value) || 0;
        var monthlyWage = parseFloat(document.getElementById('monthlyWage').value) || 0;
        var equipCost = parseFloat(document.getElementById('equipCost').value) || 0;

        var replaceRatio = 0.70;
        var yieldBoostRatio = 0.020;
        var modelName = "";

        if (category === 'cutting_slicing') {
            replaceRatio = 0.75;
            yieldBoostRatio = 0.025;
            modelName = dailyVolume > 8000 ? "Newin Industrial High-Speed Meat Dicing & Slicing Production Line" : "Newin Heavy-Duty Commercial Meat Cutter & Slicer Machine";
        } else if (category === 'grinding_chopping') {
            replaceRatio = 0.80;
            yieldBoostRatio = 0.018;
            modelName = dailyVolume > 8000 ? "Newin High-Capacity Commercial Meat Bowl Chopper & Mincer Line" : "Newin Heavy-Duty Industrial Meat Grinder & Mincer";
        } else if (category === 'flaking_sawing') {
            replaceRatio = 0.70;
            yieldBoostRatio = 0.015;
            modelName = dailyVolume > 8000 ? "Newin Automated Frozen Meat Flaker & Band Bone Saw Station" : "Newin High-Precision Commercial Bone Saw Machine";
        } else if (category === 'tumbling_marinating') {
            replaceRatio = 0.65;
            yieldBoostRatio = 0.035;
            modelName = dailyVolume > 8000 ? "Newin Industrial Hydraulic Vacuum Meat Tumbler System" : "Newin Commercial Vacuum Meat Tumbler & Marinating Machine";
        } else if (category === 'sausage_smoking') {
            replaceRatio = 0.70;
            yieldBoostRatio = 0.020;
            modelName = dailyVolume > 8000 ? "Newin Automatic Sausage Stuffer & Commercial Smokehouse Plant" : "Newin Hydraulic Sausage Stuffer & Vacuum Filler";
        }

        var savedStaff = Math.max(1, Math.round(staffCount * replaceRatio));
        var actualRatioPercent = Math.round((savedStaff / staffCount) * 100);

        var annualMaterialSavings = dailyVolume * 260 * yieldBoostRatio * 2.50;
        var monthlyLaborSavings = savedStaff * monthlyWage;
        var annualLaborSavings = monthlyLaborSavings * 12;
        var totalAnnualSavings = annualLaborSavings + annualMaterialSavings;

        var paybackMonths = 0;
        if (totalAnnualSavings > 0) {
            paybackMonths = (equipCost / (totalAnnualSavings / 12)).toFixed(1);
        }

        var threeYearNet = (totalAnnualSavings * 3) - equipCost;

        document.getElementById('paybackMonths').innerHTML = paybackMonths + ' <small>Months to Full Payback</small>';
        document.getElementById('annualSavings').innerText = '$ ' + Math.round(totalAnnualSavings).toLocaleString();
        document.getElementById('replaceRatio').innerText = actualRatioPercent + '% (Saves ' + savedStaff + ' FTEs)';
        document.getElementById('threeYearNet').innerText = '$ ' + Math.round(threeYearNet).toLocaleString();
        document.getElementById('yieldBoost').innerText = '+ ' + (yieldBoostRatio * 100).toFixed(1) + '%';
        document.getElementById('recommendedModel').innerText = modelName;
    }

    document.addEventListener('DOMContentLoaded', function() {
        calculateROI();
    });


