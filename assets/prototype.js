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
      scarcity: "同类 6 人报价"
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
      scarcity: "新订单"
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
      scarcity: "报价中"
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
      scarcity: "已报价"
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
      scarcity: "待处理"
    }
  ];

  const state = {
    status: "pending",
    source: "all",
    category: "all",
    brand: "all",
    grade: "all",
    sort: "time",
    schemeActive: true,
    currentOrderId: orders[0].id,
    sheetDraft: {
      source: "all",
      category: "all",
      brand: "all",
      grade: "all",
      sort: "time"
    },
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
        "概览只保留待处理量、最早截止和今日进度。",
        "高级筛选集中字段和方案，翻看订单时随时调整。",
        "每张订单直接显示机型、配置、成色、预出价和紧迫性。"
      ],
      interaction: "点击任一筛选字段打开选项面板，可组合订单来源、品类、品牌、分类和订单时间。"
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
        "买家价格与闪回有品价格上下对照，避免详情页重复展示。",
        "数字键盘与 ±10 / ±50 快捷调整并存。",
        "提交前明确参考价不是成交承诺。"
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
    pendingCount: $("#pendingCount"),
    earliestTimer: $("#earliestTimer"),
    filterSourceValue: $("#filterSourceValue"),
    filterCategoryValue: $("#filterCategoryValue"),
    filterBrandValue: $("#filterBrandValue"),
    filterGradeValue: $("#filterGradeValue"),
    filterSortValue: $("#filterSortValue"),
    activeScheme: $("#activeScheme"),
    schemeEmpty: $("#schemeEmpty"),
    newScheme: $("#newScheme"),
    backdrop: $("#sheetBackdrop"),
    filterSheet: $("#filterSheet"),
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
    flashPriceLow: $("#flashPriceLow"),
    flashPriceMedian: $("#flashPriceMedian"),
    flashPriceExpected: $("#flashPriceExpected"),
    detailRegionGrade: $("#detailRegionGrade"),
    detailGrade: $("#detailGrade"),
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

  function getVisibleOrders() {
    const visible = orders.filter((order) => {
      const statusMatch = order.status === state.status;
      const sourceMatch = state.source === "all" || order.source === state.source;
      const categoryMatch = state.category === "all" || order.category === state.category;
      const brandMatch = state.brand === "all" || order.brand === state.brand;
      const gradeMatch = state.grade === "all" || order.grade === state.grade;
      return statusMatch && sourceMatch && categoryMatch && brandMatch && gradeMatch;
    });

    return visible.sort((a, b) => {
      if (state.sort === "latest") return b.countdown - a.countdown;
      if (state.sort === "newest") return orders.indexOf(a) - orders.indexOf(b);
      return a.countdown - b.countdown;
    });
  }

  function cardTemplate(order) {
    const urgent = order.status === "pending" && order.countdown <= 180;
    const timerText = order.countdown > 0 ? formatClock(order.countdown) : "已结束";
    const actionText = order.status === "pending" ? "去报价" : order.status === "quoting" ? "继续报价" : "查看详情";
    return `
      <article class="order-card${urgent ? " urgent" : ""}" role="button" tabindex="0" data-order-id="${order.id}" aria-label="${order.model} ${order.storage}，${order.grade}，${actionText}">
        <div class="order-card-head">
          <div class="order-model"><strong>${order.model}</strong><span>AI 匹配</span></div>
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
              <span class="order-scarcity">${order.scarcity}</span>
            </div>
          </div>
        </div>
        <div class="order-card-foot">
          <span>${order.id} · ${order.submitted}</span>
          <span class="order-card-action">${actionText}<svg aria-hidden="true"><use href="#i-arrow-right"></use></svg></span>
        </div>
      </article>
    `;
  }

  function updateCounts() {
    const pending = orders.filter((order) => order.status === "pending");
    elements.pendingCount.textContent = pending.length;
    const earliest = pending.length ? Math.min(...pending.map((order) => order.countdown)) : 0;
    elements.earliestTimer.textContent = pending.length ? formatClock(earliest) : "--:--";

  }

  function setSelected(buttons, predicate) {
    buttons.forEach((button) => {
      const active = predicate(button);
      button.classList.toggle("is-active", active);
      if (button.matches("[role='tab']")) button.setAttribute("aria-selected", active ? "true" : "false");
    });
  }

  function syncSheetOptions() {
    $$("#filterSheet [data-sheet-filter]").forEach((button) => {
      const key = button.dataset.sheetFilter;
      button.classList.toggle("is-active", state.sheetDraft[key] === button.dataset.value);
    });
  }

  function updateFilterFields() {
    elements.filterSourceValue.textContent = state.source === "all" ? "全部" : state.source;
    elements.filterCategoryValue.textContent = state.category === "all" ? "全部" : state.category;
    elements.filterBrandValue.textContent = state.brand === "all" ? "全部" : state.brand;
    elements.filterGradeValue.textContent = state.grade === "all" ? "全部" : state.grade;
    elements.filterSortValue.textContent = {
      time: "优先报最早订单",
      latest: "最晚截止优先",
      newest: "最新订单优先"
    }[state.sort];
    elements.activeScheme.hidden = !state.schemeActive;
    elements.schemeEmpty.hidden = state.schemeActive;
  }

  function renderOrders({ announce = false } = {}) {
    const visible = getVisibleOrders();
    elements.orderList.innerHTML = visible.map(cardTemplate).join("");
    elements.orderList.hidden = visible.length === 0;
    elements.listEmpty.hidden = visible.length !== 0;
    elements.resultTitle.textContent = statusLabel(state.status) + (state.status === "pending" ? "订单" : "");
    elements.resultCount.textContent = `${visible.length} 单`;
    updateCounts();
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
    elements.detailOrderId.textContent = `订单 ${order.id}`;
    elements.detailImei.textContent = order.imei;
    elements.detailExpectedPrice.textContent = formatMoney(order.expected);
    elements.flashPriceLow.textContent = formatMoney(Math.round(order.expected * 0.96));
    elements.flashPriceMedian.textContent = formatMoney(order.expected);
    elements.flashPriceExpected.textContent = formatMoney(order.expected);
    $$(".grading-price-grid b").forEach((price, index) => {
      price.textContent = formatMoney(Math.round(order.expected * detailGradePrices[index]));
    });
    elements.detailGrade.textContent = order.grade;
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
    elements.filterSheet.hidden = true;
    elements.quoteSheet.hidden = true;
    $$(".filter-field").forEach((field) => field.classList.remove("is-open"));
    $$("#filterSheet [id^='filterSection-']").forEach((section) => section.classList.remove("is-focus"));
    if (!preserveBackdrop) elements.backdrop.hidden = true;
  }

  function openFilterSheet(target = "source") {
    state.sheetDraft = {
      source: state.source,
      category: state.category,
      brand: state.brand,
      grade: state.grade,
      sort: state.sort
    };
    syncSheetOptions();
    openSheet(elements.filterSheet);
    const targetField = $(`[data-open-filter="${target}"]`);
    if (targetField) targetField.classList.add("is-open");
    const targetSection = $(`#filterSection-${target}`);
    if (targetSection) {
      targetSection.classList.add("is-focus");
      window.requestAnimationFrame(() => {
        targetSection.scrollIntoView({ behavior: "smooth", block: "start" });
      });
    }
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
    order.scarcity = "已报价";
    elements.quoteSheetContent.hidden = true;
    elements.quoteSuccess.hidden = false;
    elements.successPrice.textContent = formatMoney(price);
    updateCounts();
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
    elements.earliestTimer.textContent = pending.length ? formatClock(earliest) : "--:--";
    if (elements.sideCountdown) elements.sideCountdown.textContent = elements.earliestTimer.textContent;
    if (elements.detailPage.classList.contains("is-active")) {
      const order = getCurrentOrder();
      elements.detailCountdown.textContent = order.countdown > 0 ? formatClock(order.countdown) : "已结束";
      elements.quoteCountdown.textContent = order.countdown > 0 ? formatClock(order.countdown) : "已结束";
    }
  }

  function bindEvents() {
    $$("[data-open-filter]").forEach((button) => {
      button.addEventListener("click", () => openFilterSheet(button.dataset.openFilter));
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

    $$("#filterSheet [data-sheet-filter]").forEach((button) => {
      button.addEventListener("click", () => {
        const key = button.dataset.sheetFilter;
        state.sheetDraft[key] = button.dataset.value;
        syncSheetOptions();
      });
    });

    $("#applyFilters").addEventListener("click", () => {
      state.source = state.sheetDraft.source;
      state.category = state.sheetDraft.category;
      state.brand = state.sheetDraft.brand;
      state.grade = state.sheetDraft.grade;
      state.sort = state.sheetDraft.sort;
      closeSheets();
      renderOrders({ announce: true });
      elements.listScroll.scrollTo({ top: 170, behavior: "smooth" });
      updateSceneNotes("list");
    });

    $("#resetSheetFilters").addEventListener("click", () => {
      state.sheetDraft = {
        source: "all",
        category: "all",
        brand: "all",
        grade: "all",
        sort: "time"
      };
      syncSheetOptions();
    });

    $("#clearFilters").addEventListener("click", () => {
      state.source = "all";
      state.category = "all";
      state.brand = "all";
      state.grade = "all";
      state.sort = "time";
      renderOrders({ announce: true });
    });

    elements.activeScheme.addEventListener("click", () => {
      state.schemeActive = false;
      updateFilterFields();
      showToast("已移除“成色+价格维护”方案，当前高级筛选保持不变");
    });

    elements.newScheme.addEventListener("click", () => {
      showToast("新建方案将在后续版本接入");
    });

    $$("[data-demo-nav]").forEach((button) => {
      button.addEventListener("click", () => showToast(`${button.dataset.demoNav}将在后续移动端版本展开`));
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
        if (!elements.filterSheet.hidden || !elements.quoteSheet.hidden) {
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
