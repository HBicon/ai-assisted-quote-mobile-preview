(() => {
  const orders = [
    {
      id: "CB-2603-0185",
      model: "iPhone 17e",
      brand: "苹果",
      storage: "256GB",
      city: "深圳",
      version: "国行",
      grade: "靓机",
      expected: 100,
      countdown: 110,
      submitted: "7 分钟前",
      status: "pending",
      source: "门店提交",
      category: "手机",
      image: "assets/phone-front.svg",
      imei: "490000000000001",
      scarcity: "竞价稀缺",
      photoCount: 20
    },
    {
      id: "CB-2603-0181",
      model: "iPhone XS",
      brand: "苹果",
      storage: "256GB",
      city: "深圳",
      version: "国行",
      grade: "小花",
      expected: 780,
      countdown: 286,
      submitted: "12 分钟前",
      status: "pending",
      source: "买家提交",
      category: "手机",
      image: "assets/phone-stack.svg",
      imei: "490000000000002",
      scarcity: "",
      photoCount: 11
    },
    {
      id: "CB-2603-0177",
      model: "vivo X Fold3 Pro",
      brand: "vivo",
      storage: "512GB",
      city: "广州",
      version: "国行",
      grade: "大花",
      expected: 1200,
      countdown: 520,
      submitted: "18 分钟前",
      status: "pending",
      source: "门店提交",
      category: "手机",
      image: "assets/phone-angle.svg",
      imei: "490000000000003",
      scarcity: "",
      photoCount: 16
    },
    {
      id: "CB-2603-0164",
      model: "Mate 60 Pro",
      brand: "华为",
      storage: "512GB",
      city: "北京",
      version: "国行",
      grade: "靓机",
      expected: 1290,
      countdown: 345,
      submitted: "24 分钟前",
      status: "quoting",
      source: "门店提交",
      category: "手机",
      image: "assets/phone-front.svg",
      imei: "490000000000004",
      scarcity: "",
      photoCount: 9
    },
    {
      id: "CB-2603-0146",
      model: "Xiaomi 15",
      brand: "小米",
      storage: "256GB",
      city: "杭州",
      version: "国行",
      grade: "小花",
      expected: 1500,
      countdown: 0,
      submitted: "今天 09:42",
      status: "quoted",
      source: "买家提交",
      category: "手机",
      image: "assets/phone-angle.svg",
      imei: "490000000000005",
      scarcity: "",
      photoCount: 14
    },
    {
      id: "CB-2603-0139",
      model: "Pura 70 Pro",
      brand: "华为",
      storage: "256GB",
      city: "成都",
      version: "国行",
      grade: "小花",
      expected: 900,
      countdown: 0,
      submitted: "今天 09:36",
      status: "unquoted",
      source: "门店提交",
      category: "手机",
      image: "assets/phone-stack.svg",
      imei: "490000000000006",
      scarcity: "",
      photoCount: 12
    }
  ];

  orders.push(
    {
      id: "CB-2603-0160",
      model: "iPhone 15 Pro",
      brand: "苹果",
      storage: "256GB",
      city: "深圳",
      version: "国行",
      grade: "大花",
      expected: 1150,
      countdown: 720,
      submitted: "31 分钟前",
      status: "pending",
      source: "门店提交",
      category: "手机",
      image: "assets/phone-angle.svg",
      imei: "490000000000007",
      scarcity: "",
      photoCount: 8
    },
    {
      id: "CB-2603-0155",
      model: "Mate 60",
      brand: "华为",
      storage: "512GB",
      city: "上海",
      version: "国行",
      grade: "大花",
      expected: 1050,
      countdown: 680,
      submitted: "35 分钟前",
      status: "pending",
      source: "买家提交",
      category: "手机",
      image: "assets/phone-front.svg",
      imei: "490000000000008",
      scarcity: "",
      photoCount: 18
    },
    {
      id: "CB-2603-0151",
      model: "Xiaomi 14",
      brand: "小米",
      storage: "512GB",
      city: "杭州",
      version: "国行",
      grade: "靓机",
      expected: 1390,
      countdown: 830,
      submitted: "41 分钟前",
      status: "pending",
      source: "门店提交",
      category: "手机",
      image: "assets/phone-stack.svg",
      imei: "490000000000009",
      scarcity: "",
      photoCount: 13
    },
    {
      id: "CB-2603-0148",
      model: "Galaxy S24",
      brand: "三星",
      storage: "256GB",
      city: "北京",
      version: "国行",
      grade: "小花",
      expected: 980,
      countdown: 420,
      submitted: "47 分钟前",
      status: "pending",
      source: "买家提交",
      category: "手机",
      image: "assets/phone-detail.svg",
      imei: "490000000000010",
      scarcity: "",
      photoCount: 10
    },
    {
      id: "CB-2603-0142",
      model: "Reno 12",
      brand: "OPPO",
      storage: "256GB",
      city: "广州",
      version: "国行",
      grade: "大花",
      expected: 720,
      countdown: 560,
      submitted: "53 分钟前",
      status: "pending",
      source: "门店提交",
      category: "手机",
      image: "assets/phone-angle.svg",
      imei: "490000000000011",
      scarcity: "",
      photoCount: 19
    },
    {
      id: "CB-2603-0137",
      model: "vivo X100",
      brand: "vivo",
      storage: "512GB",
      city: "成都",
      version: "国行",
      grade: "靓机",
      expected: 1580,
      countdown: 370,
      submitted: "1 小时前",
      status: "pending",
      source: "买家提交",
      category: "手机",
      image: "assets/phone-stack.svg",
      imei: "490000000000012",
      scarcity: "",
      photoCount: 15
    },
    {
      id: "CB-2603-0131",
      model: "Magic6 Pro",
      brand: "荣耀",
      storage: "512GB",
      city: "南京",
      version: "国行",
      grade: "小花",
      expected: 1120,
      countdown: 910,
      submitted: "1 小时前",
      status: "pending",
      source: "门店提交",
      category: "手机",
      image: "assets/phone-front.svg",
      imei: "490000000000013",
      scarcity: "",
      photoCount: 9
    },
    {
      id: "CB-2603-0128",
      model: "OnePlus 12",
      brand: "一加",
      storage: "256GB",
      city: "武汉",
      version: "国行",
      grade: "大花",
      expected: 860,
      countdown: 640,
      submitted: "1 小时前",
      status: "pending",
      source: "买家提交",
      category: "手机",
      image: "assets/phone-angle.svg",
      imei: "490000000000014",
      scarcity: "",
      photoCount: 17
    },
    {
      id: "CB-2603-0123",
      model: "Pixel 8",
      brand: "谷歌",
      storage: "128GB",
      city: "深圳",
      version: "海外版",
      grade: "外爆",
      expected: 520,
      countdown: 700,
      submitted: "1 小时前",
      status: "pending",
      source: "门店提交",
      category: "手机",
      image: "assets/phone-detail.svg",
      imei: "490000000000015",
      scarcity: "",
      photoCount: 12
    },
    {
      id: "CB-2603-0119",
      model: "iPhone 14",
      brand: "苹果",
      storage: "128GB",
      city: "广州",
      version: "国行",
      grade: "大花",
      expected: 960,
      countdown: 480,
      submitted: "2 小时前",
      status: "pending",
      source: "买家提交",
      category: "手机",
      image: "assets/phone-front.svg",
      imei: "490000000000016",
      scarcity: "",
      photoCount: 20
    },
    {
      id: "CB-2603-0115",
      model: "Mate X5",
      brand: "华为",
      storage: "512GB",
      city: "北京",
      version: "国行",
      grade: "内爆",
      expected: 2100,
      countdown: 480,
      submitted: "2 小时前",
      status: "pending",
      source: "门店提交",
      category: "手机",
      image: "assets/phone-angle.svg",
      imei: "490000000000017",
      scarcity: "",
      photoCount: 8
    },
    {
      id: "CB-2603-0110",
      model: "MIX Fold",
      brand: "小米",
      storage: "512GB",
      city: "上海",
      version: "国行",
      grade: "其他",
      expected: 1400,
      countdown: 330,
      submitted: "2 小时前",
      status: "pending",
      source: "买家提交",
      category: "手机",
      image: "assets/phone-stack.svg",
      imei: "490000000000018",
      scarcity: "",
      photoCount: 16
    },
    {
      id: "CB-2603-0107",
      model: "Galaxy Z Flip",
      brand: "三星",
      storage: "256GB",
      city: "成都",
      version: "国行",
      grade: "大花",
      expected: 1160,
      countdown: 740,
      submitted: "3 小时前",
      status: "pending",
      source: "门店提交",
      category: "手机",
      image: "assets/phone-angle.svg",
      imei: "490000000000019",
      scarcity: "",
      photoCount: 11
    },
    {
      id: "CB-2603-0102",
      model: "Find X7",
      brand: "OPPO",
      storage: "512GB",
      city: "杭州",
      version: "国行",
      grade: "靓机",
      expected: 1650,
      countdown: 850,
      submitted: "3 小时前",
      status: "pending",
      source: "买家提交",
      category: "手机",
      image: "assets/phone-detail.svg",
      imei: "490000000000020",
      scarcity: "",
      photoCount: 14
    },
    {
      id: "CB-2603-0098",
      model: "Honor V3",
      brand: "荣耀",
      storage: "512GB",
      city: "南京",
      version: "国行",
      grade: "小花",
      expected: 1380,
      countdown: 390,
      submitted: "3 小时前",
      status: "pending",
      source: "门店提交",
      category: "手机",
      image: "assets/phone-front.svg",
      imei: "490000000000021",
      scarcity: "",
      photoCount: 18
    }
  );

  const regularOrders = [
    {
      id: "RO-2603-0218",
      model: "OPPO R15",
      brand: "OPPO",
      category: "手机",
      storage: "6G+128G",
      city: "深圳",
      version: "国行",
      grade: "小花",
      expected: 320,
      countdown: 6 * 60 + 58,
      source: "门店",
      status: "pending",
      image: "assets/phone-front.svg",
      scarcity: "",
      photoCount: 8
    },
    {
      id: "RO-2603-0217",
      model: "其他机型",
      brand: "其他",
      category: "其他",
      storage: "8G+256G",
      city: "广州",
      version: "国行",
      grade: "小花",
      expected: 460,
      countdown: 9 * 60 + 42,
      source: "闲鱼",
      status: "pending",
      image: "assets/phone-angle.svg",
      scarcity: "竞价稀缺",
      photoCount: 2
    },
    {
      id: "RO-2603-0215",
      model: "vivo Y3",
      brand: "vivo",
      category: "手机",
      storage: "4G+64G",
      city: "佛山",
      version: "国行",
      grade: "大花",
      expected: 180,
      countdown: 9 * 60 + 34,
      source: "推荐",
      status: "pending",
      image: "assets/phone-stack.svg",
      scarcity: "竞价稀缺",
      photoCount: 8
    },
    {
      id: "RO-2603-0208",
      model: "荣耀 Magic6",
      brand: "荣耀",
      category: "手机",
      storage: "12G+256G",
      city: "上海",
      version: "国行",
      grade: "靓机",
      expected: 2180,
      countdown: 15 * 60 + 20,
      source: "推荐",
      status: "quoting",
      image: "assets/phone-detail.svg",
      scarcity: "",
      photoCount: 4
    },
    {
      id: "RO-2603-0199",
      model: "iPhone 13",
      brand: "苹果",
      category: "手机",
      storage: "128G",
      city: "北京",
      version: "国行",
      grade: "小花",
      expected: 1960,
      countdown: 0,
      source: "门店",
      status: "quoted",
      image: "assets/phone-stack.svg",
      scarcity: "",
      photoCount: 8
    },
    {
      id: "RO-2603-0186",
      model: "Redmi K70",
      brand: "小米",
      category: "手机",
      storage: "12G+256G",
      city: "东莞",
      version: "国行",
      grade: "靓机",
      expected: 1420,
      countdown: 0,
      source: "闲鱼",
      status: "unquoted",
      image: "assets/phone-angle.svg",
      scarcity: "",
      photoCount: 6
    }
  ];

  const gradePriceFactors = {
    "靓机": 1,
    "小花": 0.92,
    "大花": 0.82,
    "外爆": 0.7,
    "内爆": 0.6,
    "其他": 0.5
  };

  const defaultHitDeductionIds = ["screen-scratch", "battery-health"];

  const state = {
    status: "pending",
    regularStatus: "pending",
    regularCategory: "all",
    regularBrand: "all",
    regularSource: "all",
    regularFollowing: new Set(),
    brand: "all",
    grade: "all",
    priceRange: "all",
    currentOrderId: orders[0].id,
    openFilter: null,
    galleryIndex: 0,
    quotePrice: 100,
    quoteSource: "ai",
    activeQuoteOrderId: orders[0].id,
    issueSelections: {},
    hitSelections: {},
    gradeSelections: {},
    skippedOrderIds: [],
    activeScene: "list"
  };

  const photoItems = [
    ["01-front.svg", "正面屏幕", "脱敏订单手机正面屏幕照片"],
    ["02-left-frame.svg", "左侧边框", "脱敏订单手机左侧边框细节照片"],
    ["03-right-frame.svg", "右侧按键", "脱敏订单手机右侧按键细节照片"],
    ["04-back-camera.svg", "背面相机", "脱敏订单手机背面相机照片"],
    ["05-screen-detail.svg", "屏幕细节", "脱敏订单手机屏幕细节照片"],
    ["06-ports.svg", "底部接口", "脱敏订单手机底部接口细节照片"],
    ["07-top-frame.svg", "顶部边框", "脱敏订单手机顶部边框细节照片"],
    ["08-accessories.svg", "包装配件", "脱敏订单手机包装与配件照片"],
    ["01-front.svg", "屏幕边缘", "脱敏订单手机屏幕边缘照片"],
    ["05-screen-detail.svg", "屏幕中央", "脱敏订单手机屏幕中央细节照片"],
    ["02-left-frame.svg", "边框细节", "脱敏订单手机边框细节照片"],
    ["03-right-frame.svg", "按键细节", "脱敏订单手机按键细节照片"],
    ["04-back-camera.svg", "后摄镜片", "脱敏订单手机后摄镜片照片"],
    ["04-back-camera.svg", "闪光灯", "脱敏订单手机闪光灯区域照片"],
    ["02-left-frame.svg", "卡槽", "脱敏订单手机卡槽细节照片"],
    ["06-ports.svg", "底部螺丝", "脱敏订单手机底部螺丝照片"],
    ["07-top-frame.svg", "顶部听筒", "脱敏订单手机顶部听筒照片"],
    ["07-top-frame.svg", "序列号", "脱敏订单手机序列号区域照片"],
    ["01-front.svg", "电池状态", "脱敏订单手机电池状态照片"],
    ["08-accessories.svg", "配件清单", "脱敏订单手机配件清单照片"]
  ].map(([file, caption, alt]) => ({
    src: `assets/order-photos/${file}`,
    caption,
    alt
  }));

  const PHOTO_THUMB_LIMIT = 15;

  const viewerState = {
    scale: 1,
    pointers: new Map(),
    pinchStartDistance: 0,
    pinchStartScale: 1,
    pinching: false,
    pinchGesture: false,
    returnFocus: null
  };

  const scenes = {
    list: {
      index: "01",
      title: "待报价列表",
      summary: "默认展示 18 个待报价订单；首次进入详情后订单转为报价中，截标前均可继续处理。",
      points: [
        "顶部按待报价、报价中、已报价和未报价切换订单状态。",
        "待报价表示尚未查看；进入详情或跳过本单后进入报价中。",
        "高级筛选保留品牌、AI 成色和价格段，数量角标随组合条件更新。",
        "待报价列表展示 18 个订单卡片，每单图片数量在 8–20 张之间稳定随机分布。",
        "订单卡片显示机型、配置、成色、图片数量、预出价和紧迫性。",
        "底部导航移除，点击整张订单卡片进入报价详情。"
      ],
      interaction: "先切换报价状态，再按品牌、AI 成色或价格段筛选；四类条件可组合使用。"
    },
    detail: {
      index: "02",
      title: "报价详情",
      summary: "订单信息与照片合并展示，照片区以 5 列、最多 3 行承载完整订单影像，点击缩略图可直接查看对应照片并局部放大。",
      points: [
        "订单信息与订单照片合并为一张详情卡片，减少页面分区和留白。",
        "订单照片最多展示 3 行、每行 5 张；超过 15 张时，第 15 张覆盖显示剩余图片数量。",
        "点击任意缩略图直达对应图片详情，支持左右切换、按钮缩放与双指缩放。",
        "成色、命中减扣和补充问题项实时联动预出价，命中项可人工取消。",
        "详情页聚焦订单核验，底部报价入口始终可触达。"
      ],
      interaction: "点击照片缩略图或剩余数量入口可查看全部照片；切换成色或问题项时预出价实时更新；底部可跳过本单或立即报价。"
    },
    quote: {
      index: "03",
      title: "提交报价",
      summary: "报价面板先展示买家价格，再衔接同档五级的闪回有品价格、正整数金额输入和微调操作。",
      points: [
        "买家价格并列展示五档成色价格，并高亮当前成色。",
        "闪回有品价格固定展示靓机、小花、大花、外爆和内爆五档。",
        "数字键盘与 ±10 / ±50 快捷调整并存。"
      ],
      interaction: "输入或快捷调整金额后确认报价；成功状态提供结果等待反馈。"
    },
    regular: {
      index: "04",
      title: "常规订单",
      summary: "作为全量订单入口，承接门店、闲鱼、推荐等多来源订单，通过报价黄历、状态筛选和倒计时辅助快速扫单。",
      points: [
        "报价黄历提示适宜报价时段，降低无效报价。",
        "状态、品类、品牌和来源筛选集中在订单列表上方。",
        "顶部 AI辅助入口可随时返回智能识别报价列表。"
      ],
      interaction: "切换状态或筛选条件查看订单；点击 AI辅助返回待报价列表，点击立即报价进入报价面板。"
    }
  };

  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => Array.from(root.querySelectorAll(selector));

  const elements = {
    listPage: $("#listPage"),
    regularPage: $("#regularOrdersPage"),
    detailPage: $("#detailPage"),
    listScroll: $("#listScroll"),
    regularScroll: $("#regularScroll"),
    detailScroll: $("#detailScroll"),
    regularOrderList: $("#regularOrderList"),
    regularEmpty: $("#regularEmpty"),
    regularResultTitle: $("#regularResultTitle"),
    regularResultCount: $("#regularResultCount"),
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
    finishSuccess: $("#finishSuccess"),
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
    flashPriceLarge: $("#flashPriceLarge"),
    flashPriceExterior: $("#flashPriceExterior"),
    flashPriceInterior: $("#flashPriceInterior"),
    detailRegionGrade: $("#detailRegionGrade"),
    detailTags: $("#detailTags"),
    issueSelectionSummary: $("#issueSelectionSummary"),
    detailCountdown: $("#detailCountdown"),
    quoteCountdown: $("#quoteCountdown"),
    quoteModel: $("#quoteModel"),
    quoteCondition: $("#quoteCondition"),
    quoteOrderLabel: $("#quoteOrderLabel"),
    pricingExpected: $("#pricingExpected"),
    successPrice: $("#successPrice"),
    photoCount: $("#photoCount"),
    photoThumbs: $("#photoThumbs"),
    photoViewer: $("#photoViewer"),
    photoViewerStage: $("#photoViewerStage"),
    closePhotoViewer: $("#closePhotoViewer"),
    viewerImage: $("#viewerImage"),
    viewerCount: $("#photoViewerCount"),
    viewerCaption: $("#photoViewerCaption"),
    viewerPositionTitle: $("#viewerPositionTitle"),
    viewerPositionText: $("#viewerPositionText"),
    viewerZoomOut: $("#viewerZoomOut"),
    viewerZoomReset: $("#viewerZoomReset"),
    viewerZoomIn: $("#viewerZoomIn"),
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

  function formatLongClock(totalSeconds) {
    const safe = Math.max(0, Number(totalSeconds) || 0);
    const hours = Math.floor(safe / 3600);
    const minutes = Math.floor((safe % 3600) / 60);
    const seconds = safe % 60;
    return [hours, minutes, seconds].map((value) => String(value).padStart(2, "0"));
  }

  function statusLabel(status) {
    return {
      pending: "待报价",
      quoting: "报价中",
      quoted: "已报价",
      unquoted: "未报价"
    }[status] || "待报价";
  }

  function markOrderAsQuoting(order) {
    if (!order || order.status === "quoted" || order.status === "unquoted") return false;
    if (order.countdown <= 0) {
      order.status = "unquoted";
      return true;
    }
    if (order.status === "pending") {
      order.status = "quoting";
      return true;
    }
    return false;
  }

  function isOrderQuoteable(order) {
    return Boolean(order)
      && order.countdown > 0
      && order.status !== "quoted"
      && order.status !== "unquoted";
  }

  function matchesRegularOrder(order, { facetName = null, facetValue = null } = {}) {
    const matches = (name, currentValue) => currentValue === "all" || order[name] === currentValue;
    return order.status === state.regularStatus
      && matches("category", facetName === "category" ? facetValue : state.regularCategory)
      && matches("brand", facetName === "brand" ? facetValue : state.regularBrand)
      && matches("source", facetName === "source" ? facetValue : state.regularSource);
  }

  function getVisibleRegularOrders() {
    return regularOrders
      .filter((order) => matchesRegularOrder(order))
      .sort((a, b) => a.countdown - b.countdown);
  }

  function regularOrderCardTemplate(order) {
    const [hours, minutes, seconds] = formatLongClock(order.countdown);
    const isFollowed = state.regularFollowing.has(order.id);
    const quoteLabel = {
      pending: "立即报价",
      quoting: "继续报价",
      quoted: "查看报价",
      unquoted: "已结束"
    }[order.status] || "立即报价";
    const quoteDisabled = order.status === "unquoted" || (order.countdown <= 0 && order.status !== "quoted");
    const tags = [
      order.grade ? `<span>${order.grade}</span>` : "",
      order.scarcity ? `<span class="scarcity">${order.scarcity}</span>` : ""
    ].join("");
    return `
      <article class="regular-order-card" data-regular-order-id="${order.id}">
        <div class="regular-order-card-head">
          <div class="regular-order-title">
            <strong>${order.model}</strong>
            <span>${order.source}</span>
          </div>
          <div class="regular-deadline">
            <span class="regular-clock" data-regular-countdown="${order.countdown}">
              <b>${hours}</b><i>:</i><b>${minutes}</b><i>:</i><b>${seconds}</b>
            </span>
            <span>${order.countdown > 0 ? "后结束" : "已结束"}</span>
          </div>
        </div>
        <div class="regular-order-card-body">
          <div class="regular-order-thumb">
            <img src="${order.image}" alt="">
            <span>1 / ${order.photoCount}</span>
          </div>
          <div class="regular-order-details">
            <span class="regular-order-spec">${order.storage}</span>
            <div class="regular-order-tags">${tags}</div>
          </div>
        </div>
        <div class="regular-order-actions">
          <button class="regular-follow-button${isFollowed ? " is-active" : ""}" type="button" data-regular-follow="${order.id}" aria-pressed="${isFollowed}">${isFollowed ? "已关注" : "关注"}</button>
          <button class="regular-quote-button" type="button" data-regular-quote="${order.id}"${quoteDisabled ? " disabled" : ""}>${quoteLabel}</button>
        </div>
      </article>
    `;
  }

  function updateRegularFilterState() {
    $$("[data-regular-tab]").forEach((tab) => {
      const isActive = tab.dataset.regularTab === state.regularStatus;
      tab.classList.toggle("is-active", isActive);
      tab.setAttribute("aria-selected", String(isActive));
      tab.tabIndex = isActive ? 0 : -1;
    });

    $$("[data-regular-filter]").forEach((button) => {
      const filterName = button.dataset.regularFilter;
      const stateKey = `regular${filterName[0].toUpperCase()}${filterName.slice(1)}`;
      const isActive = state[stateKey] === button.dataset.value;
      button.classList.toggle("is-active", isActive);
      button.setAttribute("aria-pressed", String(isActive));
      const count = regularOrders.filter((order) => matchesRegularOrder(order, {
        facetName: filterName,
        facetValue: button.dataset.value
      })).length;
      const countElement = button.querySelector("em");
      if (countElement) countElement.textContent = String(count);
    });
  }

  function renderRegularOrders({ announce = false } = {}) {
    const visible = getVisibleRegularOrders();
    elements.regularOrderList.innerHTML = visible.map(regularOrderCardTemplate).join("");
    elements.regularOrderList.hidden = visible.length === 0;
    elements.regularEmpty.hidden = visible.length !== 0;
    elements.regularResultTitle.textContent = `${statusLabel(state.regularStatus)}订单`;
    elements.regularResultCount.textContent = `${visible.length} 单`;
    updateRegularFilterState();
    if (announce) showToast(`常规订单已切换为${statusLabel(state.regularStatus)}，共 ${visible.length} 单`);
  }

  function getCurrentOrder() {
    return orders.find((order) => order.id === state.currentOrderId) || orders[0];
  }

  function getActiveQuoteOrder() {
    if (state.quoteSource === "regular") {
      return regularOrders.find((order) => order.id === state.activeQuoteOrderId) || regularOrders[0];
    }
    return orders.find((order) => order.id === state.activeQuoteOrderId) || getCurrentOrder();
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
      <article class="order-card${urgent ? " urgent" : ""}" role="button" tabindex="0" data-order-id="${order.id}" data-photo-count="${order.photoCount}" aria-label="${order.model} ${order.storage}，${order.grade}，共 ${order.photoCount} 张图片，预出价 ${formatMoney(order.expected)}，查看详情">
        <div class="order-card-head">
          <div class="order-model"><strong>${order.model}</strong></div>
          <span class="order-timer${urgent ? " urgent" : ""}">
            <svg aria-hidden="true"><use href="#i-clock"></use></svg>${timerText}
          </span>
        </div>
        <div class="order-card-body">
          <div class="order-thumb"><img src="${order.image}" alt=""><span aria-label="${order.photoCount} 张图片">1 / ${order.photoCount}</span></div>
          <div class="order-card-info">
            <div class="order-spec">
              <span>${order.storage}</span>
              <span>${order.city}</span>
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
    elements.regularPage.classList.remove("is-active");
    elements.listPage.classList.add("is-active");
    if (updateNotes) updateSceneNotes("list");
    renderOrders();
  }

  function showRegularOrders({ updateNotes = true } = {}) {
    closeSheets();
    elements.listPage.classList.remove("is-active");
    elements.detailPage.classList.remove("is-active");
    elements.regularPage.classList.add("is-active");
    elements.regularScroll.scrollTop = 0;
    renderRegularOrders();
    if (updateNotes) updateSceneNotes("regular");
  }

  function updateActiveSceneNotes() {
    if (elements.detailPage.classList.contains("is-active")) {
      updateSceneNotes("detail");
    } else if (elements.regularPage.classList.contains("is-active")) {
      updateSceneNotes("regular");
    } else {
      updateSceneNotes("list");
    }
  }

  function openDetail(orderId, { updateNotes = true } = {}) {
    const order = orders.find((item) => item.id === orderId);
    if (!order) return;
    if (markOrderAsQuoting(order)) updateStatusTabs();
    state.currentOrderId = order.id;
    state.galleryIndex = 0;
    updateDetail();
    elements.listPage.classList.remove("is-active");
    elements.regularPage.classList.remove("is-active");
    elements.detailPage.classList.add("is-active");
    elements.detailScroll.scrollTop = 0;
    if (updateNotes) updateSceneNotes("detail");
  }

  function updateQuoteOrder(order) {
    const selectedGrade = getSelectedGrade(order);
    const effectivePrice = getEffectivePrePrice(order);
    elements.buyerPriceExcellent.textContent = formatMoney(Math.round(order.expected * gradePriceFactors["靓机"]));
    elements.buyerPriceSmall.textContent = formatMoney(Math.round(order.expected * gradePriceFactors["小花"]));
    elements.buyerPriceLarge.textContent = formatMoney(Math.round(order.expected * gradePriceFactors["大花"]));
    elements.buyerPriceExterior.textContent = formatMoney(Math.round(order.expected * gradePriceFactors["外爆"]));
    elements.buyerPriceInterior.textContent = formatMoney(Math.round(order.expected * gradePriceFactors["内爆"]));
    elements.flashPriceExcellent.textContent = formatMoney(Math.round(order.expected * gradePriceFactors["靓机"]));
    elements.flashPriceSmall.textContent = formatMoney(Math.round(order.expected * gradePriceFactors["小花"]));
    elements.flashPriceLarge.textContent = formatMoney(Math.round(order.expected * gradePriceFactors["大花"]));
    elements.flashPriceExterior.textContent = formatMoney(Math.round(order.expected * gradePriceFactors["外爆"]));
    elements.flashPriceInterior.textContent = formatMoney(Math.round(order.expected * gradePriceFactors["内爆"]));
    elements.quoteCountdown.textContent = order.countdown > 0 ? formatClock(order.countdown) : "已结束";
    elements.quoteModel.textContent = `${order.model} · ${order.storage}`;
    elements.quoteCondition.textContent = `${order.city} ${selectedGrade}`;
    elements.quoteOrderLabel.textContent = `订单 ${order.id}`;
    elements.pricingExpected.textContent = formatMoney(effectivePrice);
    elements.successPrice.textContent = formatMoney(effectivePrice);
    $$(".buyer-grade-grid [data-buyer-grade]").forEach((item) => {
      item.classList.toggle("is-active", item.dataset.buyerGrade === selectedGrade);
    });
  }

  function updateDetail() {
    const order = getCurrentOrder();
    elements.detailModel.textContent = order.model;
    elements.detailOrderId.textContent = order.id;
    elements.detailImei.textContent = order.imei;
    elements.detailCountdown.textContent = order.countdown > 0 ? formatClock(order.countdown) : "已结束";
    elements.detailTags.innerHTML = [order.storage, order.version].map((tag) => `<span>${tag}</span>`).join("");
    updateHitDeductionSelection();
    updateIssueSelection();
    setSelected($$(".condition-selector button"), (button) => button.textContent.trim() === getSelectedGrade(order));
    updateDynamicPricing(order);
    updateQuoteAvailability(order);
    renderPhotoThumbs(order);
    syncPhotoSelection();
  }

  function getSelectedGrade(order) {
    return state.gradeSelections[order.id] || order.grade;
  }

  function getActiveHitDeductionIds(order) {
    if (Object.prototype.hasOwnProperty.call(state.hitSelections, order.id)) {
      return state.hitSelections[order.id];
    }
    return [...defaultHitDeductionIds];
  }

  function getHitDeductionTotal(order, deductionIds = getActiveHitDeductionIds(order)) {
    return $$("#hitDeductionGrid [data-hit-id]")
      .filter((button) => deductionIds.includes(button.dataset.hitId))
      .reduce((total, button) => total + Number(button.dataset.deductionAmount || 0), 0);
  }

  function getIssueDeductionTotal(order) {
    const selected = state.issueSelections[order.id] || [];
    return selected.reduce((total, deduction) => total + Number(deduction || 0), 0);
  }

  function getEffectivePrePrice(order) {
    if (!orders.includes(order)) return order.expected;
    const selectedGrade = getSelectedGrade(order);
    const originalFactor = gradePriceFactors[order.grade] || 1;
    const selectedFactor = gradePriceFactors[selectedGrade] || 1;
    const defaultDeductionTotal = getHitDeductionTotal(order, defaultHitDeductionIds);
    const excellentBase = (order.expected + defaultDeductionTotal) / originalFactor;
    const activeDeductionTotal = getHitDeductionTotal(order) + getIssueDeductionTotal(order);
    return Math.max(0, Math.round(excellentBase * selectedFactor - activeDeductionTotal));
  }

  function updateDynamicPricing(order) {
    const effectivePrice = getEffectivePrePrice(order);
    elements.detailExpectedPrice.textContent = formatMoney(effectivePrice);
    elements.detailRegionGrade.textContent = `${order.city} ${getSelectedGrade(order)}`;
    updateQuoteOrder(order);
    return effectivePrice;
  }

  function updateQuoteAvailability(order) {
    const button = $("#openQuote");
    const quoteable = isOrderQuoteable(order);
    const label = order.status === "quoted" ? "已报价" : quoteable ? "立即报价" : "报价已结束";
    button.disabled = !quoteable;
    button.innerHTML = label === "立即报价"
      ? `${label} <svg><use href="#i-arrow-right"></use></svg>`
      : label;
    button.setAttribute("aria-disabled", String(!quoteable));
  }

  function getActivePhotoItems(order = getCurrentOrder()) {
    const requestedCount = Math.min(photoItems.length, Math.max(1, Number(order.photoCount) || photoItems.length));
    return photoItems.slice(0, requestedCount);
  }

  function renderPhotoThumbs(order) {
    const activePhotos = getActivePhotoItems(order);
    elements.photoThumbs.innerHTML = activePhotos.slice(0, PHOTO_THUMB_LIMIT).map((item, index) => {
      const remaining = index === PHOTO_THUMB_LIMIT - 1
        ? Math.max(0, activePhotos.length - PHOTO_THUMB_LIMIT)
        : 0;
      const overflow = remaining
        ? `<span class="photo-overflow-mask" aria-hidden="true"><b>+${remaining}</b><small>查看全部</small></span>`
        : "";
      return `<button${index === 0 ? ' class="is-active"' : ""} type="button" data-photo-index="${index}" aria-haspopup="dialog" aria-pressed="${index === 0}">
        <img src="${item.src}" alt="">
        <span class="photo-thumb-title">${item.caption}</span>
        ${overflow}
      </button>`;
    }).join("");
  }

  function syncPhotoSelection() {
    const thumbnails = $$(".photo-thumbs button");
    const activePhotos = getActivePhotoItems();

    elements.photoCount.textContent = `${activePhotos.length} 张`;

    thumbnails.forEach((button, index) => {
      const isActive = index === state.galleryIndex;
      const remaining = index === PHOTO_THUMB_LIMIT - 1
        ? Math.max(0, activePhotos.length - PHOTO_THUMB_LIMIT)
        : 0;
      button.classList.toggle("is-active", isActive);
      button.setAttribute("aria-pressed", String(isActive));
      button.setAttribute(
        "aria-label",
        `查看${activePhotos[index].caption}图片详情${remaining ? `，另有 ${remaining} 张照片` : ""}`
      );
    });

    if (!elements.photoViewer.hidden) syncPhotoViewer();
  }

  function selectPhoto(index) {
    const activePhotos = getActivePhotoItems();
    state.galleryIndex = (index + activePhotos.length) % activePhotos.length;
    syncPhotoSelection();
  }

  function syncPhotoViewer() {
    const activePhotos = getActivePhotoItems();
    const item = activePhotos[state.galleryIndex];
    elements.viewerImage.src = item.src;
    elements.viewerImage.alt = item.alt;
    elements.viewerCount.textContent = `${state.galleryIndex + 1} / ${activePhotos.length}`;
    elements.viewerCaption.textContent = item.caption;
    elements.viewerPositionTitle.textContent = item.caption;
    elements.viewerPositionText.textContent = `第 ${state.galleryIndex + 1} 张 / 共 ${activePhotos.length} 张`;
  }

  function setViewerZoom(nextScale) {
    viewerState.scale = Math.min(4, Math.max(1, Number(nextScale) || 1));
    elements.viewerImage.style.transform = `scale(${viewerState.scale})`;
    elements.viewerZoomReset.textContent = `${Math.round(viewerState.scale * 100)}%`;
    elements.viewerZoomOut.disabled = viewerState.scale <= 1;
    elements.viewerZoomIn.disabled = viewerState.scale >= 4;
  }

  function resetViewerZoom() {
    setViewerZoom(1);
  }

  function openPhotoViewerDetail() {
    viewerState.returnFocus = document.activeElement;
    elements.photoViewer.hidden = false;
    syncPhotoViewer();
    resetViewerZoom();
    elements.closePhotoViewer.focus();
  }

  function closePhotoViewerDetail() {
    if (elements.photoViewer.hidden) return;
    elements.photoViewer.hidden = true;
    viewerState.pointers.clear();
    viewerState.pinching = false;
    resetViewerZoom();
    if (viewerState.returnFocus instanceof HTMLElement) viewerState.returnFocus.focus();
  }

  function bindHorizontalSwipe(element, { onPrevious, onNext, canSwipe = () => true, ignore = () => false }) {
    let pointerId = null;
    let startX = 0;
    let startY = 0;
    let didSwipe = false;

    element.addEventListener("pointerdown", (event) => {
      if (!event.isPrimary || ignore(event.target) || !canSwipe()) return;
      pointerId = event.pointerId;
      startX = event.clientX;
      startY = event.clientY;
      didSwipe = false;
    });

    element.addEventListener("pointerup", (event) => {
      if (event.pointerId !== pointerId) return;
      const deltaX = event.clientX - startX;
      const deltaY = event.clientY - startY;
      pointerId = null;
      if (!canSwipe()) return;
      if (Math.abs(deltaX) < 44 || Math.abs(deltaX) <= Math.abs(deltaY) * 1.2) return;

      didSwipe = true;
      if (deltaX < 0) onNext();
      else onPrevious();
    });

    element.addEventListener("pointercancel", () => {
      pointerId = null;
      didSwipe = false;
    });

    return () => didSwipe;
  }

  function updateHitDeductionSelection() {
    const order = getCurrentOrder();
    const selected = getActiveHitDeductionIds(order);
    $$("#hitDeductionGrid [data-hit-id]").forEach((button) => {
      const isActive = selected.includes(button.dataset.hitId);
      const label = $(".deduction-label", button).textContent.trim();
      const amount = Number(button.dataset.deductionAmount || 0);
      button.classList.toggle("is-active", isActive);
      button.classList.toggle("is-cancelled", !isActive);
      button.setAttribute("aria-pressed", String(isActive));
      button.setAttribute(
        "aria-label",
        `${label}，扣减 ${amount} 元，${isActive ? "已计入，点击取消" : "已取消，点击恢复"}`
      );
    });
  }

  function toggleHitDeduction(button) {
    const order = getCurrentOrder();
    const selected = new Set(getActiveHitDeductionIds(order));
    const hitId = button.dataset.hitId;
    if (selected.has(hitId)) selected.delete(hitId);
    else selected.add(hitId);
    state.hitSelections[order.id] = Array.from(selected);
    updateHitDeductionSelection();
    const price = updateDynamicPricing(order);
    const label = $(".deduction-label", button).textContent.trim();
    showToast(`${label}${selected.has(hitId) ? "已恢复计入" : "已取消计入"}，预出价 ${formatMoney(price)}`);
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
        label: $(".issue-label", button).textContent.trim(),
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
    elements.issueSelectionSummary.textContent = `已选 ${selectedIssues.length} 项`;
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
    const price = updateDynamicPricing(order);
    const selections = state.issueSelections[order.id];
    if (!selections.length) {
      showToast(`已取消补充问题项，预出价 ${formatMoney(price)}`);
    } else if (selections.length === 1 && selections[0] === 0) {
      showToast(`已标记为无补充问题，预出价 ${formatMoney(price)}`);
    } else {
      showToast(`已选 ${selections.length} 项，预出价 ${formatMoney(price)}`);
    }
  }

  function skipCurrentOrder() {
    const current = getCurrentOrder();
    if (markOrderAsQuoting(current)) updateStatusTabs();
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

  function openQuoteSheet(orderOverride = null) {
    const isRegularOrder = Boolean(orderOverride && regularOrders.some((order) => order.id === orderOverride.id));
    const order = orderOverride || getCurrentOrder();
    if (order.status === "quoted") {
      showToast("该订单已报价，可在已报价中查看");
      return;
    }
    if (!isOrderQuoteable(order)) {
      showToast("报价已结束，无法继续提交");
      return;
    }
    const statusChanged = markOrderAsQuoting(order);
    if (statusChanged && isRegularOrder) renderRegularOrders();
    if (statusChanged && !isRegularOrder) updateStatusTabs();
    const effectivePrice = getEffectivePrePrice(order);
    state.quoteSource = isRegularOrder ? "regular" : "ai";
    state.activeQuoteOrderId = order.id;
    updateQuoteOrder(order);
    state.quotePrice = effectivePrice;
    elements.quoteSheetContent.hidden = false;
    elements.quoteSuccess.hidden = true;
    elements.quoteInput.value = String(effectivePrice);
    elements.submitQuote.disabled = false;
    elements.submitQuote.textContent = "确认报价";
    elements.finishSuccess.textContent = isRegularOrder ? "返回常规订单" : "返回订单列表";
    openSheet(elements.quoteSheet);
    updateSceneNotes("quote");
    setTimeout(() => elements.quoteInput.focus({ preventScroll: true }), 260);
  }

  function handleQuickAdjust(adjustment) {
    const current = Number(elements.quoteInput.value) || 0;
    const next = Math.max(0, current + Number(adjustment));
    elements.quoteInput.value = String(next);
    state.quotePrice = next;
    elements.submitQuote.disabled = !Number.isInteger(next) || next <= 0;
  }

  function submitQuote() {
    const price = Number(elements.quoteInput.value);
    if (!Number.isInteger(price) || price <= 0) {
      showToast("请输入大于 0 的整数报价");
      elements.quoteInput.focus();
      return;
    }
    const order = getActiveQuoteOrder();
    if (!isOrderQuoteable(order)) {
      showToast("报价已结束，无法提交");
      return;
    }
    state.quotePrice = price;
    order.status = "quoted";
    order.scarcity = "";
    updateStatusTabs();
    elements.quoteSheetContent.hidden = true;
    elements.quoteSuccess.hidden = false;
    elements.successPrice.textContent = formatMoney(price);
  }

  function finishSuccess() {
    if (state.quoteSource === "regular") {
      state.regularStatus = "quoted";
      showRegularOrders({ updateNotes: true });
      showToast("常规订单报价已记录，可在已报价中查看");
      return;
    }
    state.status = "quoted";
    showList({ updateNotes: true });
    showToast("报价已记录，订单状态已更新为已报价");
  }

  let toastTimer;
  function showToast(message) {
    window.clearTimeout(toastTimer);
    elements.toast.textContent = message;
    elements.toast.classList.add("is-visible");
    toastTimer = window.setTimeout(() => elements.toast.classList.remove("is-visible"), 2200);
  }

  function tickCountdowns() {
    let orderStatusChanged = false;
    let regularStatusChanged = false;
    orders.forEach((order) => {
      if (order.countdown > 0 && ["pending", "quoting"].includes(order.status)) {
        order.countdown = Math.max(0, order.countdown - 1);
      }
      if (order.countdown === 0 && order.status === "quoting") {
        order.status = "unquoted";
        orderStatusChanged = true;
      }
    });
    if (orderStatusChanged) {
      updateStatusTabs();
      if (elements.listPage.classList.contains("is-active")) renderOrders();
    }
    const pending = orders.filter((order) => order.status === "pending");
    const earliest = pending.length ? Math.min(...pending.map((order) => order.countdown)) : 0;
    if (elements.sideCountdown) {
      elements.sideCountdown.textContent = pending.length ? formatClock(earliest) : "--:--";
    }
    if (elements.detailPage.classList.contains("is-active")) {
      const order = getCurrentOrder();
      elements.detailCountdown.textContent = order.countdown > 0 ? formatClock(order.countdown) : "已结束";
      elements.quoteCountdown.textContent = order.countdown > 0 ? formatClock(order.countdown) : "已结束";
      updateQuoteAvailability(order);
    }
    regularOrders.forEach((order) => {
      if (order.countdown > 0 && ["pending", "quoting"].includes(order.status)) {
        order.countdown = Math.max(0, order.countdown - 1);
      }
      if (order.countdown === 0 && order.status === "quoting") {
        order.status = "unquoted";
        regularStatusChanged = true;
      }
    });
    if (regularStatusChanged && elements.regularPage.classList.contains("is-active")) {
      renderRegularOrders();
    }
    $$("[data-regular-countdown]", elements.regularOrderList).forEach((element) => {
      const seconds = Number(element.dataset.regularCountdown);
      const [hours, minutes, remainder] = formatLongClock(seconds);
      element.dataset.regularCountdown = String(Math.max(0, seconds - 1));
      element.innerHTML = `<b>${hours}</b><i>:</i><b>${minutes}</b><i>:</i><b>${remainder}</b>`;
    });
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

    $$("[data-regular-tab]").forEach((tab) => {
      tab.addEventListener("click", () => {
        if (state.regularStatus === tab.dataset.regularTab) return;
        state.regularStatus = tab.dataset.regularTab;
        renderRegularOrders({ announce: true });
      });
    });

    $$("[data-regular-filter]").forEach((button) => {
      button.addEventListener("click", () => {
        const filterName = button.dataset.regularFilter;
        const stateKey = `regular${filterName[0].toUpperCase()}${filterName.slice(1)}`;
        state[stateKey] = button.dataset.value;
        renderRegularOrders();
        const label = filterName === "category" ? "品类" : filterName === "brand" ? "品牌" : "来源";
        showToast(`${label}筛选已更新，共 ${getVisibleRegularOrders().length} 单`);
      });
    });

    elements.regularOrderList.addEventListener("click", (event) => {
      const quoteButton = event.target.closest("[data-regular-quote]");
      if (quoteButton) {
        const order = regularOrders.find((item) => item.id === quoteButton.dataset.regularQuote);
        if (order) openQuoteSheet(order);
        return;
      }
      const followButton = event.target.closest("[data-regular-follow]");
      if (!followButton) return;
      const orderId = followButton.dataset.regularFollow;
      if (state.regularFollowing.has(orderId)) {
        state.regularFollowing.delete(orderId);
        showToast("已取消关注");
      } else {
        state.regularFollowing.add(orderId);
        showToast("已关注该订单");
      }
      renderRegularOrders();
    });

    $("#openRegularOrders").addEventListener("click", () => showRegularOrders());
    $("#backToAiList").addEventListener("click", () => showList());
    $("#orderReceiveToggle").addEventListener("change", (event) => {
      showToast(event.target.checked ? "已开启订单接收" : "已暂停接收新订单");
    });

    $$("[data-regular-action]").forEach((button) => {
      button.addEventListener("click", () => {
        const action = button.dataset.regularAction;
        if (action === "refresh") {
          button.classList.add("is-spinning");
          button.disabled = true;
          window.setTimeout(() => {
            button.classList.remove("is-spinning");
            button.disabled = false;
            showToast("常规订单已刷新");
          }, 650);
          return;
        }
        showToast(action === "notice" ? "暂无新通知，订单变化会在这里提醒" : "报价数据为脱敏演示");
      });
    });

    $("#backToList").addEventListener("click", () => showList());
    $("#skipOrder").addEventListener("click", skipCurrentOrder);
    $("#openQuote").addEventListener("click", () => openQuoteSheet());
    $("#submitQuote").addEventListener("click", submitQuote);
    $("#finishSuccess").addEventListener("click", finishSuccess);

    elements.backdrop.addEventListener("click", () => {
      closeSheets();
      updateActiveSceneNotes();
    });

    $$("[data-close-sheet]").forEach((button) => {
      button.addEventListener("click", () => {
        closeSheets();
        updateActiveSceneNotes();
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

    elements.photoThumbs.addEventListener("click", (event) => {
      const button = event.target.closest("[data-photo-index]");
      if (!button) return;
      const clickedIndex = Number(button.dataset.photoIndex);
      const activePhotos = getActivePhotoItems();
      const isOverflowEntry = clickedIndex === PHOTO_THUMB_LIMIT - 1
        && activePhotos.length > PHOTO_THUMB_LIMIT;
      selectPhoto(isOverflowEntry ? PHOTO_THUMB_LIMIT : clickedIndex);
      openPhotoViewerDetail();
    });

    elements.closePhotoViewer.addEventListener("click", closePhotoViewerDetail);

    $(".viewer-prev").addEventListener("click", () => {
      selectPhoto(state.galleryIndex - 1);
      resetViewerZoom();
    });

    $(".viewer-next").addEventListener("click", () => {
      selectPhoto(state.galleryIndex + 1);
      resetViewerZoom();
    });

    elements.viewerZoomOut.addEventListener("click", () => setViewerZoom(viewerState.scale - 0.5));
    elements.viewerZoomIn.addEventListener("click", () => setViewerZoom(viewerState.scale + 0.5));
    elements.viewerZoomReset.addEventListener("click", resetViewerZoom);

    const pointerDistance = () => {
      const points = Array.from(viewerState.pointers.values());
      if (points.length < 2) return 0;
      return Math.hypot(points[0].x - points[1].x, points[0].y - points[1].y);
    };

    elements.photoViewerStage.addEventListener("pointerdown", (event) => {
      if (event.target.closest("button")) return;
      viewerState.pointers.set(event.pointerId, { x: event.clientX, y: event.clientY });
      elements.photoViewerStage.setPointerCapture?.(event.pointerId);
      if (viewerState.pointers.size === 2) {
        viewerState.pinching = true;
        viewerState.pinchGesture = true;
        viewerState.pinchStartDistance = pointerDistance();
        viewerState.pinchStartScale = viewerState.scale;
        elements.photoViewerStage.classList.add("is-pinching");
      }
    });

    elements.photoViewerStage.addEventListener("pointermove", (event) => {
      if (!viewerState.pointers.has(event.pointerId)) return;
      viewerState.pointers.set(event.pointerId, { x: event.clientX, y: event.clientY });
      if (viewerState.pointers.size < 2 || !viewerState.pinchStartDistance) return;
      event.preventDefault();
      const ratio = pointerDistance() / viewerState.pinchStartDistance;
      setViewerZoom(viewerState.pinchStartScale * ratio);
    });

    const endViewerPointer = (event) => {
      viewerState.pointers.delete(event.pointerId);
      if (viewerState.pointers.size < 2) {
        viewerState.pinching = false;
        elements.photoViewerStage.classList.remove("is-pinching");
      }
      if (!viewerState.pointers.size) {
        window.setTimeout(() => {
          viewerState.pinchGesture = false;
        }, 0);
      }
    };

    elements.photoViewerStage.addEventListener("pointerup", endViewerPointer);
    elements.photoViewerStage.addEventListener("pointercancel", endViewerPointer);

    bindHorizontalSwipe(elements.photoViewerStage, {
      onPrevious: () => {
        selectPhoto(state.galleryIndex - 1);
        resetViewerZoom();
      },
      onNext: () => {
        selectPhoto(state.galleryIndex + 1);
        resetViewerZoom();
      },
      canSwipe: () => viewerState.scale <= 1.01 && !viewerState.pinching && !viewerState.pinchGesture,
      ignore: (target) => Boolean(target.closest("button"))
    });

    $$(".condition-selector button").forEach((button) => {
      button.addEventListener("click", () => {
        const order = getCurrentOrder();
        const grade = button.textContent.trim();
        state.gradeSelections[order.id] = grade;
        setSelected($$(".condition-selector button"), (item) => item === button);
        const price = updateDynamicPricing(order);
        showToast(`成色已调整为${grade}，预出价 ${formatMoney(price)}`);
      });
    });

    $$("#hitDeductionGrid [data-hit-id]").forEach((button) => {
      button.addEventListener("click", () => toggleHitDeduction(button));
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
      elements.submitQuote.disabled = !Number.isInteger(state.quotePrice) || state.quotePrice <= 0;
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
        if (scene === "regular") {
          showRegularOrders();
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
      if (!elements.photoViewer.hidden) {
        if (event.key === "Escape") {
          closePhotoViewerDetail();
          return;
        }
        if (event.key === "ArrowLeft") {
          selectPhoto(state.galleryIndex - 1);
          resetViewerZoom();
          return;
        }
        if (event.key === "ArrowRight") {
          selectPhoto(state.galleryIndex + 1);
          resetViewerZoom();
          return;
        }
        if (event.key === "+" || event.key === "=") {
          setViewerZoom(viewerState.scale + 0.5);
          return;
        }
        if (event.key === "-") {
          setViewerZoom(viewerState.scale - 0.5);
          return;
        }
        if (event.key === "0") {
          resetViewerZoom();
          return;
        }
      }
      if (event.key === "Escape") {
        if (state.openFilter) {
          closeFilterPopover();
          return;
        }
        if (!elements.quoteSheet.hidden) {
          closeSheets();
          updateActiveSceneNotes();
        }
      }
    });
  }

  bindEvents();
  updateDetail();
  renderOrders();
  renderRegularOrders();
  updateSceneNotes("list");
  window.setInterval(tickCountdowns, 1000);
})();
