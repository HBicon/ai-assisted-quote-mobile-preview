(() => {
  const orders = [
    {
      id: "CB-2603-0185",
      model: "iPhone 17e",
      brand: "苹果",
      storage: "256GB",
      region: "海南",
      grade: "靓机",
      expected: 100,
      countdown: 110,
      submitted: "7 分钟前",
      status: "pending",
      source: "门店提交",
      category: "手机",
      image: "assets/phone-front.svg",
      imei: "490000000000001",
      scarcity: "竞价稀缺"
    },
    {
      id: "CB-2603-0181",
      model: "iPhone XS",
      brand: "苹果",
      storage: "256GB",
      region: "国行",
      grade: "小花",
      expected: 780,
      countdown: 286,
      submitted: "12 分钟前",
      status: "pending",
      source: "买家提交",
      category: "手机",
      image: "assets/phone-stack.svg",
      imei: "490000000000002",
      scarcity: ""
    },
    {
      id: "CB-2603-0177",
      model: "vivo X Fold3 Pro",
      brand: "vivo",
      storage: "512GB",
      region: "国行",
      grade: "大花",
      expected: 1200,
      countdown: 520,
      submitted: "18 分钟前",
      status: "pending",
      source: "门店提交",
      category: "手机",
      image: "assets/phone-angle.svg",
      imei: "490000000000003",
      scarcity: ""
    },
    {
      id: "CB-2603-0164",
      model: "Mate 60 Pro",
      brand: "华为",
      storage: "512GB",
      region: "国行",
      grade: "靓机",
      expected: 1290,
      countdown: 345,
      submitted: "24 分钟前",
      status: "quoting",
      source: "门店提交",
      category: "手机",
      image: "assets/phone-front.svg",
      imei: "490000000000004",
      scarcity: ""
    },
    {
      id: "CB-2603-0146",
      model: "Xiaomi 15",
      brand: "小米",
      storage: "256GB",
      region: "国行",
      grade: "小花",
      expected: 1500,
      countdown: 0,
      submitted: "今天 09:42",
      status: "quoted",
      source: "买家提交",
      category: "手机",
      image: "assets/phone-angle.svg",
      imei: "490000000000005",
      scarcity: ""
    },
    {
      id: "CB-2603-0139",
      model: "Pura 70 Pro",
      brand: "华为",
      storage: "256GB",
      region: "国行",
      grade: "小花",
      expected: 900,
      countdown: 598,
      submitted: "今天 09:36",
      status: "unquoted",
      source: "门店提交",
      category: "手机",
      image: "assets/phone-stack.svg",
      imei: "490000000000006",
      scarcity: ""
    }
  ];

  const state = {
    status: "pending",
    brand: "all",
    grade: "all",
    priceRange: "all",
    currentOrderId: orders[0].id,
    openFilter: null,
    galleryIndex: 0,
    quotePrice: 100,
    issueSelections: {},
    skippedOrderIds: [],
    activeScene: "list"
  };

  const gallerySources = [
    "assets/phone-detail.svg",
    "assets/phone-front.svg",
    "assets/phone-angle.svg",
    "assets/phone-stack.svg"
  ];

  const scenes = {
    list: {
      index: "01",
      title: "待报价列表",
      summary: "先看时效与预出价，再用低成本筛选缩小范围。列表卡片同时承担摘要、倒计时和详情入口。",
      points: [
        "顶部按待报价、报价中、已报价和未报价切换订单状态。",
        "高级筛选保留品牌、AI 成色和价格段，数量角标随组合条件更新。",
        "订单卡片显示机型、配置、成色、预出价和紧迫性。",
        "底部导航移除，点击整张订单卡片进入报价详情。"
      ],
      interaction: "先切换报价状态，再按品牌、AI 成色或价格段筛选；四类条件可组合使用。"
    },
    detail: {
      index: "02",
      title: "报价详情",
      summary: "把桌面端分散的照片、订单信息和 AI 报告重排为纵向核验路径，价格判断集中到提交报价时完成。",
      points: [
        "照片缩略图用于快速切换核验范围。",
        "AI 成色、命中减扣和补充问题项分层展示。",
        "详情页聚焦订单核验，底部报价入口始终可触达。"
      ],
      interaction: "可切换照片和成色；补充问题项支持多选修正，底部可跳过本单或立即报价。"
    },
    quote: {
      index: "03",
      title: "提交报价",
      summary: "报价面板先展示买家价格，再衔接闪回有品价格、金额输入和微调操作，让价格比较集中发生在提交前。",
      points: [
        "买家价格并列展示五档成色价格，并高亮当前成色。",
        "闪回有品价格并列展示靓机、小花、外爆和内爆。",
        "数字键盘与 ±10 / ±50 快捷调整并存。"
      ],
      interaction: "输入或快捷调整金额后确认报价；成功状态提供结果等待反馈。"
    }
  };

  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => Array.from(root.querySelectorAll(selector));

  const elements = {
    listPage: $("#listPage"),
    detailPage: $("#detailPage"),
    listScroll: $("#listScroll"),
    detailScroll: $("#detailScroll"),
    orderList: $("#orderList"),
    listEmpty: $("#listEmpty"),
    resultTitle: $("#orderResultTitle"),
    resultCount: $("#orderResultCount"),
    filterBrandValue: $("#filterBrandValue"),
    filterGradeValue: $("#filterGradeValue"),
    filterPriceValue: $("#filterPriceValue"),
    filterBrandCount: $("#filterBrandCount"),
    filterGradeCount: $("#filterGradeCount"),
    filterPriceCount: $("#filterPriceCount"),
    statusPendingCount: $("#statusPendingCount"),
    statusQuotingCount: $("#statusQuotingCount"),
    statusQuotedCount: $("#statusQuotedCount"),
    statusUnquotedCount: $("#statusUnquotedCount"),
    advancedFilters: $(".advanced-filters"),
    filterPopover: $("#filterPopover"),
    backdrop: $("#sheetBackdrop"),
    quoteSheet: $("#quoteSheet"),
    quoteSheetContent: $("#quoteSheetContent"),
    quoteSuccess: $("#quoteSuccess"),
    quoteInput: $("#quoteInput"),
    submitQuote: $("#submitQuote"),
    toast: $("#toast"),
    detailModel: $("#detailModel"),
    detailOrderId: $("#detailOrderId"),
    detailImei: $("#detailImei"),
    detailExpectedPrice: $("#detailExpectedPrice"),
    buyerPriceExcellent: $("#buyerPriceExcellent"),
    buyerPriceSmall: $("#buyerPriceSmall"),
    buyerPriceLarge: $("#buyerPriceLarge"),
    buyerPriceExterior: $("#buyerPriceExterior"),
    buyerPriceInterior: $("#buyerPriceInterior"),
    flashPriceExcellent: $("#flashPriceExcellent"),
    flashPriceSmall: $("#flashPriceSmall"),
    flashPriceExterior: $("#flashPriceExterior"),
    flashPriceInterior: $("#flashPriceInterior"),
    detailRegionGrade: $("#detailRegionGrade"),
    selectedGrade: $("#selectedGrade"),
    detailTags: $("#detailTags"),
    issueSelectionSummary: $("#issueSelectionSummary"),
    detailCountdown: $("#detailCountdown"),
    quoteCountdown: $("#quoteCountdown"),
    quoteModel: $("#quoteModel"),
    quoteCondition: $("#quoteCondition"),
    quoteOrderLabel: $("#quoteOrderLabel"),
    pricingExpected: $("#pricingExpected"),
    successPrice: $("#successPrice"),
    galleryImage: $("#galleryImage"),
    sideCountdown: $("#sideCountdown")
  };

  function formatMoney(value) {
    return `¥${Number(value).toLocaleString("zh-CN")}`;
  }

  function formatClock(totalSeconds) {
    const safe = Math.max(0, Number(totalSeconds) || 0);
    const minutes = Math.floor(safe / 60);
    const seconds = safe % 60;
    return `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;
  }

  function statusLabel(status) {
    return {
      pending: "待报价",
      quoting: "报价中",
      quoted: "已报价",
      unquoted: "未报价"
    }[status] || "待报价";
  }

  function getCurrentOrder() {
    return orders.find((order) => order.id === state.currentOrderId) || orders[0];
  }

  const listedBrands = ["苹果", "华为", "小米", "三星", "OPPO", "vivo", "荣耀"];
  const listedGrades = ["靓机", "小花", "大花", "外爆", "内爆"];

  function matchesFacet(order, filterName, value) {
    if (value === "all") return true;
    if (filterName === "brand") {
      return value === "other" ? !listedBrands.includes(order.brand) : order.brand === value;
    }
    if (filterName === "grade") {
      return value === "other" ? !listedGrades.includes(order.grade) : order.grade === value;
    }
    const [priceMin, priceMax] = value.split("-").map(Number);
    return order.expected >= priceMin && order.expected <= priceMax;
  }

  function matchesFilters(order, { facetName = null, facetValue = null } = {}) {
    return order.status === state.status
      && matchesFacet(order, "brand", facetName === "brand" ? facetValue : state.brand)
      && matchesFacet(order, "grade", facetName === "grade" ? facetValue : state.grade)
      && matchesFacet(order, "price", facetName === "price" ? facetValue : state.priceRange);
  }

  function getVisibleOrders() {
    return orders.filter((order) => matchesFilters(order)).sort((a, b) => a.countdown - b.countdown);
  }

  function getFacetCount(filterName, value) {
    return orders.filter((order) => matchesFilters(order, { facetName: filterName, facetValue: value })).length;
  }

  function updateStatusTabs() {
    const statusCounts = {
      pending: elements.statusPendingCount,
      quoting: elements.statusQuotingCount,
      quoted: elements.statusQuotedCount,
      unquoted: elements.statusUnquotedCount
    };
    Object.entries(statusCounts).forEach(([status, element]) => {
      element.textContent = String(orders.filter((order) => order.status === status).length);
    });
    $$("[data-status-tab]").forEach((tab) => {
      const isActive = tab.dataset.statusTab === state.status;
      tab.classList.toggle("is-active", isActive);
      tab.setAttribute("aria-selected", String(isActive));
      tab.tabIndex = isActive ? 0 : -1;
    });
  }

  function cardTemplate(order) {
    const urgent = order.status === "pending" && order.countdown <= 180;
    const timerText = order.countdown > 0 ? formatClock(order.countdown) : "已结束";
    const scarcity = order.scarcity
      ? `<span class="order-scarcity">${order.scarcity}</span>`
      : "";
    return `
      <article class="order-card${urgent ? " urgent" : ""}" role="button" tabindex="0" data-order-id="${order.id}" aria-label="${order.model} ${order.storage}，${order.grade}，预出价 ${formatMoney(order.expected)}，查看详情">
        <div class="order-card-head">
          <div class="order-model"><strong>${order.model}</strong></div>
          <span class="order-timer${urgent ? " urgent" : ""}">
            <svg aria-hidden="true"><use href="#i-clock"></use></svg>${timerText}
          </span>
        </div>
        <div class="order-card-body">
          <div class="order-thumb"><img src="${order.image}" alt=""><span>1 / 4</span></div>
          <div class="order-card-info">
            <div class="order-spec">
              <span>${order.storage}</span>
              <span>${order.region}</span>
              <span class="grade">${order.grade}</span>
            </div>
            <div class="order-price-row">
              <div class="order-price"><small>预出价</small><strong>${formatMoney(order.expected)}</strong></div>
              ${scarcity}
            </div>
          </div>
        </div>
      </article>
    `;
  }

  function setSelected(buttons, predicate) {
    buttons.forEach((button) => {
      const active = predicate(button);
      button.classList.toggle("is-active", active);
      if (button.matches("[role='tab']")) button.setAttribute("aria-selected", active ? "true" : "false");
    });
  }

  const filterGroups = {
    brand: {
      stateKey: "brand",
      title: "品牌",
      options: [
        ["all", "全部"],
        ["苹果", "苹果"],
        ["华为", "华为"],
        ["小米", "小米"],
        ["三星", "三星"],
        ["OPPO", "OPPO"],
        ["vivo", "VIVO"],
        ["荣耀", "荣耀"],
        ["other", "其他"]
      ]
    },
    grade: {
      stateKey: "grade",
      title: "AI成色",
      options: [
        ["all", "全部"],
        ["靓机", "靓机"],
        ["小花", "小花"],
        ["大花", "大花"],
        ["外爆", "外爆"],
        ["内爆", "内爆"],
        ["other", "其他"]
      ]
    },
    price: {
      stateKey: "priceRange",
      title: "价格段筛选",
      options: [
        ["all", "全部"],
        ["500-999", "500–999"],
        ["1000-1999", "1000–1999"],
        ["2000-2999", "2000–2999"],
        ["3000-9999", "3000–9999"]
      ]
    }
  };

  function filterValueLabel(group, value) {
    return group.options.find(([optionValue]) => optionValue === value)?.[1] || "全部";
  }

  function updateFilterFields() {
    elements.filterBrandValue.textContent = filterValueLabel(filterGroups.brand, state.brand);
    elements.filterGradeValue.textContent = filterValueLabel(filterGroups.grade, state.grade);
    elements.filterPriceValue.textContent = filterValueLabel(filterGroups.price, state.priceRange);
    elements.filterBrandCount.textContent = String(getFacetCount("brand", state.brand));
    elements.filterGradeCount.textContent = String(getFacetCount("grade", state.grade));
    elements.filterPriceCount.textContent = String(getFacetCount("price", state.priceRange));
    $$("[data-open-filter]", elements.advancedFilters).forEach((field) => {
      const group = filterGroups[field.dataset.openFilter];
      const count = $(`#filter${field.dataset.openFilter[0].toUpperCase()}${field.dataset.openFilter.slice(1)}Count`, elements.advancedFilters)?.textContent;
      field.classList.toggle("has-value", state[group.stateKey] !== "all");
      field.setAttribute("aria-label", `${group.title}，当前 ${filterValueLabel(group, state[group.stateKey])}，${count} 单`);
    });
  }

  function renderFilterPopover(filterName) {
    const group = filterGroups[filterName];
    const currentValue = state[group.stateKey];
    elements.filterPopover.innerHTML = `
      <div class="filter-popover-head">
        <strong>选择${group.title}<span>${getFacetCount(filterName, currentValue)} 单</span></strong>
        <button type="button" data-close-filter-popover aria-label="收起筛选选项">
          收起 <svg aria-hidden="true"><use href="#i-close"></use></svg>
        </button>
      </div>
      <div class="filter-popover-options">
        ${group.options.map(([value, label]) => {
          const isActive = currentValue === value;
          const count = getFacetCount(filterName, value);
          return `<button class="${isActive ? "is-active" : ""}" type="button" data-filter-option="${filterName}" data-value="${value}" aria-pressed="${isActive}" aria-label="${label}，${count} 单"><span class="filter-option-label">${label}</span><em class="filter-option-count">${count}</em></button>`;
        }).join("")}
      </div>
    `;
  }

  function closeFilterPopover() {
    state.openFilter = null;
    if (elements.filterPopover) {
      elements.filterPopover.hidden = true;
      elements.filterPopover.innerHTML = "";
    }
    $$(".filter-field", elements.advancedFilters).forEach((field) => {
      field.classList.remove("is-open");
      field.setAttribute("aria-expanded", "false");
    });
  }

  function openFilterPopover(filterName) {
    if (state.openFilter === filterName) {
      closeFilterPopover();
      return;
    }
    closeFilterPopover();
    state.openFilter = filterName;
    const trigger = $(`[data-open-filter="${filterName}"]`, elements.advancedFilters);
    trigger.classList.add("is-open");
    trigger.setAttribute("aria-expanded", "true");
    renderFilterPopover(filterName);
    elements.filterPopover.hidden = false;
  }

  function renderOrders({ announce = false } = {}) {
    const visible = getVisibleOrders();
    elements.orderList.innerHTML = visible.map(cardTemplate).join("");
    elements.orderList.hidden = visible.length === 0;
    elements.listEmpty.hidden = visible.length !== 0;
    elements.resultTitle.textContent = `${statusLabel(state.status)}订单`;
    elements.resultCount.textContent = `${visible.length} 单`;
    updateStatusTabs();
    updateFilterFields();
    bindOrderCards();
    if (announce) showToast(`已切换为${statusLabel(state.status)}，共 ${visible.length} 单`);
  }

  function bindOrderCards() {
    $$(".order-card", elements.orderList).forEach((card) => {
      const open = () => openDetail(card.dataset.orderId);
      card.addEventListener("click", open);
      card.addEventListener("keydown", (event) => {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          open();
        }
      });
    });
  }

  function updateSceneNotes(sceneKey) {
    const scene = scenes[sceneKey];
    state.activeScene = sceneKey;
    $("#notesSceneIndex").textContent = scene.index;
    $("#notesTitle").textContent = scene.title;
    $("#notesSummary").textContent = scene.summary;
    $("#notesInteraction").textContent = scene.interaction;
    const list = $("#notesPoints");
    list.innerHTML = scene.points.map((point) => `<li>${point}</li>`).join("");
    setSelected($$(".scene-button"), (button) => button.dataset.scene === sceneKey);
  }

  function showList({ updateNotes = true } = {}) {
    closeSheets();
    elements.detailPage.classList.remove("is-active");
    elements.listPage.classList.add("is-active");
    if (updateNotes) updateSceneNotes("list");
    renderOrders();
  }

  function openDetail(orderId, { updateNotes = true } = {}) {
    const order = orders.find((item) => item.id === orderId);
    if (!order) return;
    state.currentOrderId = order.id;
    state.galleryIndex = 0;
    updateDetail();
    elements.listPage.classList.remove("is-active");
    elements.detailPage.classList.add("is-active");
    elements.detailScroll.scrollTop = 0;
    if (updateNotes) updateSceneNotes("detail");
  }

  function updateDetail() {
    const order = getCurrentOrder();
    const detailGradePrices = [1, 0.92, 0.82, 0.7, 0.6, 0.5];
    elements.detailModel.textContent = order.model;
    elements.detailOrderId.textContent = order.id;
    elements.detailImei.textContent = order.imei;
    elements.detailExpectedPrice.textContent = formatMoney(order.expected);
    elements.buyerPriceExcellent.textContent = formatMoney(Math.round(order.expected * detailGradePrices[0]));
    elements.buyerPriceSmall.textContent = formatMoney(Math.round(order.expected * detailGradePrices[1]));
    elements.buyerPriceLarge.textContent = formatMoney(Math.round(order.expected * detailGradePrices[2]));
    elements.buyerPriceExterior.textContent = formatMoney(Math.round(order.expected * detailGradePrices[3]));
    elements.buyerPriceInterior.textContent = formatMoney(Math.round(order.expected * detailGradePrices[4]));
    elements.flashPriceExcellent.textContent = formatMoney(Math.round(order.expected * detailGradePrices[0]));
    elements.flashPriceSmall.textContent = formatMoney(Math.round(order.expected * detailGradePrices[1]));
    elements.flashPriceExterior.textContent = formatMoney(Math.round(order.expected * detailGradePrices[3]));
    elements.flashPriceInterior.textContent = formatMoney(Math.round(order.expected * detailGradePrices[4]));
    elements.selectedGrade.textContent = order.grade;
    elements.detailCountdown.textContent = order.countdown > 0 ? formatClock(order.countdown) : "已结束";
    elements.quoteCountdown.textContent = order.countdown > 0 ? formatClock(order.countdown) : "已结束";
    elements.quoteModel.textContent = `${order.model} · ${order.storage}`;
    elements.quoteCondition.textContent = `${order.region} · ${order.grade}`;
    elements.quoteOrderLabel.textContent = `订单 ${order.id}`;
    elements.pricingExpected.textContent = formatMoney(order.expected);
    elements.successPrice.textContent = formatMoney(order.expected);
    elements.detailRegionGrade.textContent = `${order.region} · ${order.grade}`;
    elements.detailTags.innerHTML = [order.storage, "国行"].map((tag) => `<span>${tag}</span>`).join("");
    $$(".buyer-grade-grid [data-buyer-grade]").forEach((item) => {
      item.classList.toggle("is-active", item.dataset.buyerGrade === order.grade);
    });
    updateIssueSelection();
    elements.galleryImage.src = gallerySources[state.galleryIndex];
    $$(".photo-thumbs button").forEach((button, index) => {
      button.classList.toggle("is-active", index === state.galleryIndex);
    });
    setSelected($$(".condition-selector button"), (button) => button.textContent.trim() === order.grade);
  }

  function updateIssueSelection() {
    const order = getCurrentOrder();
    const selected = state.issueSelections[order.id] || [];
    const buttons = $$("#issueGrid button");
    buttons.forEach((button) => {
      const isActive = selected.includes(Number(button.dataset.deduction));
      button.classList.toggle("is-active", isActive);
      button.setAttribute("aria-pressed", String(isActive));
    });

    const selectedIssues = buttons
      .filter((button) => selected.includes(Number(button.dataset.deduction)))
      .map((button) => ({
        label: button.textContent.trim(),
        deduction: Number(button.dataset.deduction)
      }));
    if (!selectedIssues.length) {
      elements.issueSelectionSummary.textContent = "尚未选择补充问题";
      return;
    }
    if (selectedIssues.some((issue) => issue.deduction === 0)) {
      elements.issueSelectionSummary.textContent = "已标记为无补充问题";
      return;
    }
    const total = selectedIssues.reduce((sum, issue) => sum + issue.deduction, 0);
    elements.issueSelectionSummary.textContent = `已选 ${selectedIssues.length} 项 · 演示扣减合计 ${formatMoney(total)}`;
  }

  function toggleIssue(button) {
    const order = getCurrentOrder();
    const deduction = Number(button.dataset.deduction);
    const selected = new Set(state.issueSelections[order.id] || []);

    if (deduction === 0) {
      if (selected.has(0)) selected.clear();
      else {
        selected.clear();
        selected.add(0);
      }
    } else {
      selected.delete(0);
      if (selected.has(deduction)) selected.delete(deduction);
      else selected.add(deduction);
    }

    state.issueSelections[order.id] = Array.from(selected);
    updateIssueSelection();
    const selections = state.issueSelections[order.id];
    if (!selections.length) {
      showToast("已取消补充问题项");
    } else if (selections.length === 1 && selections[0] === 0) {
      showToast("已标记为无补充问题");
    } else {
      const total = selections.reduce((sum, value) => sum + value, 0);
      showToast(`已选 ${selections.length} 项，演示扣减合计 ${formatMoney(total)}`);
    }
  }

  function skipCurrentOrder() {
    const current = getCurrentOrder();
    if (!state.skippedOrderIds.includes(current.id)) state.skippedOrderIds.push(current.id);
    const nextOrder = getVisibleOrders().find((order) => (
      order.id !== current.id && !state.skippedOrderIds.includes(order.id)
    ));
    if (nextOrder) {
      openDetail(nextOrder.id);
      showToast("已跳过本单，进入下一单");
      return;
    }
    showList();
    showToast("已跳过本单，当前没有其他待报价订单");
  }

  function openSheet(sheet) {
    closeSheets({ preserveBackdrop: true });
    elements.backdrop.hidden = false;
    sheet.hidden = false;
  }

  function closeSheets({ preserveBackdrop = false } = {}) {
    elements.quoteSheet.hidden = true;
    closeFilterPopover();
    if (!preserveBackdrop) elements.backdrop.hidden = true;
  }

  function openQuoteSheet() {
    const order = getCurrentOrder();
    state.quotePrice = order.expected;
    elements.quoteSheetContent.hidden = false;
    elements.quoteSuccess.hidden = true;
    elements.quoteInput.value = String(order.expected);
    elements.submitQuote.disabled = false;
    elements.submitQuote.textContent = "确认报价";
    openSheet(elements.quoteSheet);
    updateSceneNotes("quote");
    setTimeout(() => elements.quoteInput.focus({ preventScroll: true }), 260);
  }

  function handleQuickAdjust(adjustment) {
    const current = Number(elements.quoteInput.value) || 0;
    const next = Math.max(0, current + Number(adjustment));
    elements.quoteInput.value = String(next);
    state.quotePrice = next;
    elements.submitQuote.disabled = next <= 0;
  }

  function submitQuote() {
    const price = Number(elements.quoteInput.value);
    if (!price || price <= 0) {
      showToast("请先输入有效报价金额");
      elements.quoteInput.focus();
      return;
    }
    const order = getCurrentOrder();
    state.quotePrice = price;
    order.status = "quoted";
    order.scarcity = "";
    elements.quoteSheetContent.hidden = true;
    elements.quoteSuccess.hidden = false;
    elements.successPrice.textContent = formatMoney(price);
  }

  function finishSuccess() {
    showList({ updateNotes: true });
    if (state.status === "pending") {
      renderOrders({ announce: true });
    } else {
      showToast("报价已记录，可在已报价中查看");
    }
  }

  let toastTimer;
  function showToast(message) {
    window.clearTimeout(toastTimer);
    elements.toast.textContent = message;
    elements.toast.classList.add("is-visible");
    toastTimer = window.setTimeout(() => elements.toast.classList.remove("is-visible"), 2200);
  }

  function tickCountdowns() {
    orders.forEach((order) => {
      if (order.countdown > 0 && order.status !== "quoted") {
        order.countdown = Math.max(0, order.countdown - 1);
      }
    });
    const pending = orders.filter((order) => order.status === "pending");
    const earliest = pending.length ? Math.min(...pending.map((order) => order.countdown)) : 0;
    if (elements.sideCountdown) {
      elements.sideCountdown.textContent = pending.length ? formatClock(earliest) : "--:--";
    }
    if (elements.detailPage.classList.contains("is-active")) {
      const order = getCurrentOrder();
      elements.detailCountdown.textContent = order.countdown > 0 ? formatClock(order.countdown) : "已结束";
      elements.quoteCountdown.textContent = order.countdown > 0 ? formatClock(order.countdown) : "已结束";
    }
  }

  function bindEvents() {
    $$("[data-open-filter]").forEach((button) => {
      button.addEventListener("click", () => openFilterPopover(button.dataset.openFilter));
    });

    $$("[data-status-tab]").forEach((tab) => {
      tab.addEventListener("click", () => {
        if (state.status === tab.dataset.statusTab) return;
        state.status = tab.dataset.statusTab;
        closeFilterPopover();
        renderOrders({ announce: true });
      });
    });
    $("#backToList").addEventListener("click", () => showList());
    $("#skipOrder").addEventListener("click", skipCurrentOrder);
    $("#openQuote").addEventListener("click", openQuoteSheet);
    $("#submitQuote").addEventListener("click", submitQuote);
    $("#finishSuccess").addEventListener("click", finishSuccess);

    elements.backdrop.addEventListener("click", () => {
      closeSheets();
      if (elements.detailPage.classList.contains("is-active")) updateSceneNotes("detail");
      else updateSceneNotes("list");
    });

    $$("[data-close-sheet]").forEach((button) => {
      button.addEventListener("click", () => {
        closeSheets();
        if (elements.detailPage.classList.contains("is-active")) updateSceneNotes("detail");
      });
    });

    elements.filterPopover.addEventListener("click", (event) => {
      if (event.target.closest("[data-close-filter-popover]")) {
        closeFilterPopover();
        return;
      }
      const option = event.target.closest("[data-filter-option]");
      if (!option) return;
      const filterName = option.dataset.filterOption;
      const group = filterGroups[filterName];
      state[group.stateKey] = option.dataset.value;
      closeFilterPopover();
      renderOrders({ announce: true });
      updateSceneNotes("list");
    });

    $("#clearFilters").addEventListener("click", () => {
      state.brand = "all";
      state.grade = "all";
      state.priceRange = "all";
      closeFilterPopover();
      renderOrders({ announce: true });
    });

    document.addEventListener("click", (event) => {
      if (!state.openFilter) return;
      if (!elements.advancedFilters.contains(event.target)) closeFilterPopover();
    });

    $(".notification-button").addEventListener("click", () => showToast("暂无新消息，订单结果会在这里通知你"));

    $$(".photo-thumbs button").forEach((button) => {
      button.addEventListener("click", () => {
        state.galleryIndex = Number(button.dataset.photoIndex);
        elements.galleryImage.style.opacity = "0";
        window.setTimeout(() => {
          elements.galleryImage.src = gallerySources[state.galleryIndex];
          elements.galleryImage.style.opacity = "1";
        }, 100);
        $$(".photo-thumbs button").forEach((item) => item.classList.toggle("is-active", item === button));
      });
    });

    $(".photo-prev").addEventListener("click", () => {
      state.galleryIndex = (state.galleryIndex + gallerySources.length - 1) % gallerySources.length;
      elements.galleryImage.src = gallerySources[state.galleryIndex];
      $$(".photo-thumbs button").forEach((button, index) => button.classList.toggle("is-active", index === state.galleryIndex));
    });

    $(".photo-next").addEventListener("click", () => {
      state.galleryIndex = (state.galleryIndex + 1) % gallerySources.length;
      elements.galleryImage.src = gallerySources[state.galleryIndex];
      $$(".photo-thumbs button").forEach((button, index) => button.classList.toggle("is-active", index === state.galleryIndex));
    });

    $$(".condition-selector button").forEach((button) => {
      button.addEventListener("click", () => {
        setSelected($$(".condition-selector button"), (item) => item === button);
        showToast(`已记录人工修正：${button.textContent.trim()}`);
      });
    });

    $$("#issueGrid button").forEach((button) => {
      button.addEventListener("click", () => toggleIssue(button));
    });

    $$("[data-copy-imei]").forEach((button) => {
      button.addEventListener("click", async () => {
        try {
          await navigator.clipboard.writeText(elements.detailImei.textContent);
          showToast("IMEI 已复制");
        } catch {
          showToast("当前浏览器未允许复制，请长按文本复制");
        }
      });
    });

    elements.quoteInput.addEventListener("input", () => {
      state.quotePrice = Number(elements.quoteInput.value);
      elements.submitQuote.disabled = !state.quotePrice || state.quotePrice <= 0;
    });

    $$(".quick-adjust button").forEach((button) => {
      button.addEventListener("click", () => handleQuickAdjust(button.dataset.adjust));
    });

    $$(".scene-button").forEach((button) => {
      button.addEventListener("click", () => {
        const scene = button.dataset.scene;
        if (scene === "list") {
          showList();
          return;
        }
        if (!elements.detailPage.classList.contains("is-active")) openDetail(state.currentOrderId, { updateNotes: false });
        if (scene === "quote") {
          openQuoteSheet();
        } else {
          closeSheets();
          updateSceneNotes("detail");
        }
      });
    });

    $("[data-scroll-notes]").addEventListener("click", () => {
      $("#designNotes").scrollIntoView({ behavior: "smooth", block: "center" });
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape") {
        if (state.openFilter) {
          closeFilterPopover();
          return;
        }
        if (!elements.quoteSheet.hidden) {
          closeSheets();
          if (elements.detailPage.classList.contains("is-active")) updateSceneNotes("detail");
        }
      }
    });
  }

  bindEvents();
  updateDetail();
  renderOrders();
  updateSceneNotes("list");
  window.setInterval(tickCountdowns, 1000);
})();
