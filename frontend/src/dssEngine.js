/**
 * DelapanMart DSS - Client-Side Decision Support Engine
 * Allows the application to run 100% standalone on Vercel without requiring an external backend.
 * Provides instant calculations, CSV/Excel parsing, ROP deterministic logic, 6 test scenarios, and localStorage persistence.
 */

export const DEFAULT_PRODUCTS = [
  {
    product_id: "BRG-001",
    product_name: "Air Mineral 600ml (DATA SIMULASI)",
    category: "Minuman",
    unit: "Botol",
    current_stock: 6,
    min_stock: 24,
    lead_time_days: 2,
    safety_stock: 10,
    target_stock: 60,
    on_order_quantity: 0,
    unit_cost: 2500,
    minimum_order_quantity: 24,
    pack_size: 24,
  },
  {
    product_id: "BRG-002",
    product_name: "Roti Tawar Gandum (DATA SIMULASI)",
    category: "Roti & Kue",
    unit: "Bungkus",
    current_stock: 0,
    min_stock: 10,
    lead_time_days: 1,
    safety_stock: 5,
    target_stock: 25,
    on_order_quantity: 0,
    unit_cost: 12000,
    minimum_order_quantity: 5,
    pack_size: 5,
  },
  {
    product_id: "BRG-003",
    product_name: "Keripik Singkong Balado (DATA SIMULASI)",
    category: "Camilan",
    unit: "Bungkus",
    current_stock: 18,
    min_stock: 12,
    lead_time_days: 3,
    safety_stock: 8,
    target_stock: 40,
    on_order_quantity: 0,
    unit_cost: 5000,
    minimum_order_quantity: 10,
    pack_size: 10,
  },
  {
    product_id: "BRG-004",
    product_name: "Rokok Surya 16 (DATA SIMULASI)",
    category: "Rokok",
    unit: "Bungkus",
    current_stock: 8,
    min_stock: 20,
    lead_time_days: 2,
    safety_stock: 10,
    target_stock: 50,
    on_order_quantity: 0,
    unit_cost: 32000,
    minimum_order_quantity: 10,
    pack_size: 10,
  },
  {
    product_id: "BRG-005",
    product_name: "Susu UHT Cokelat 250ml (DATA SIMULASI)",
    category: "Minuman",
    unit: "Kotak",
    current_stock: 14,
    min_stock: 15,
    lead_time_days: 3,
    safety_stock: 6,
    target_stock: 35,
    on_order_quantity: 0,
    unit_cost: 5500,
    minimum_order_quantity: 12,
    pack_size: 12,
  },
  {
    product_id: "BRG-006",
    product_name: "Minyak Goreng 2L (DATA SIMULASI)",
    category: "Kebutuhan Pokok",
    unit: "Pouch",
    current_stock: 22,
    min_stock: 10,
    lead_time_days: 4,
    safety_stock: 8,
    target_stock: 30,
    on_order_quantity: 0,
    unit_cost: 34000,
    minimum_order_quantity: 6,
    pack_size: 6,
  },
  {
    product_id: "BRG-007",
    product_name: "Beras Premium 5kg (DATA SIMULASI)",
    category: "Kebutuhan Pokok",
    unit: "Karung",
    current_stock: 85,
    min_stock: 15,
    lead_time_days: 5,
    safety_stock: 10,
    target_stock: 40,
    on_order_quantity: 0,
    unit_cost: 68000,
    minimum_order_quantity: 5,
    pack_size: 5,
  },
  {
    product_id: "BRG-008",
    product_name: "Sabun Cair Refill 450ml (DATA SIMULASI)",
    category: "Perawatan Pribadi",
    unit: "Pouch",
    current_stock: 30,
    min_stock: 8,
    lead_time_days: 3,
    safety_stock: 5,
    target_stock: 25,
    on_order_quantity: 20,
    unit_cost: 18000,
    minimum_order_quantity: 6,
    pack_size: 6,
  },
  {
    product_id: "BRG-009",
    product_name: "Mie Instan Goreng (DATA SIMULASI)",
    category: "Kebutuhan Pokok",
    unit: "Bungkus",
    current_stock: 45,
    min_stock: 40,
    lead_time_days: 2,
    safety_stock: 20,
    target_stock: 120,
    on_order_quantity: 40,
    unit_cost: 3100,
    minimum_order_quantity: 40,
    pack_size: 40,
  },
  {
    product_id: "BRG-010",
    product_name: "Kopi Sachet Renceng (DATA SIMULASI)",
    category: "Minuman",
    unit: "Renceng",
    current_stock: 28,
    min_stock: 10,
    lead_time_days: 3,
    safety_stock: 6,
    target_stock: 30,
    on_order_quantity: 0,
    unit_cost: 14000,
    minimum_order_quantity: 5,
    pack_size: 5,
  },
  {
    product_id: "BRG-011",
    product_name: "Biskuit Cokelat Kaleng (DATA SIMULASI)",
    category: "Camilan",
    unit: "Kaleng",
    current_stock: 42,
    min_stock: 8,
    lead_time_days: 7,
    safety_stock: 5,
    target_stock: 15,
    on_order_quantity: 0,
    unit_cost: 38000,
    minimum_order_quantity: 6,
    pack_size: 6,
  },
  {
    product_id: "BRG-012",
    product_name: "Shampoo Botol 170ml (DATA SIMULASI)",
    category: "Perawatan Pribadi",
    unit: "Botol",
    current_stock: 16,
    min_stock: 10,
    lead_time_days: 4,
    safety_stock: 6,
    target_stock: 25,
    on_order_quantity: 0,
    unit_cost: 22000,
    minimum_order_quantity: 6,
    pack_size: 6,
  },
  {
    product_id: "BRG-013",
    product_name: "Pembersih Lantai 750ml (DATA SIMULASI)",
    category: "Kebersihan Rumah",
    unit: "Pouch",
    current_stock: 15,
    min_stock: 10,
    lead_time_days: 3,
    safety_stock: 5,
    target_stock: 20,
    on_order_quantity: 0,
    unit_cost: 13500,
    minimum_order_quantity: 6,
    pack_size: 6,
  },
  {
    product_id: "BRG-014",
    product_name: "Teh Celup 25s (DATA SIMULASI)",
    category: "Minuman",
    unit: "Kotak",
    current_stock: 12,
    min_stock: 8,
    lead_time_days: 2,
    safety_stock: 4,
    target_stock: 18,
    on_order_quantity: 0,
    unit_cost: 6500,
    minimum_order_quantity: 10,
    pack_size: 10,
  },
  {
    product_id: "BRG-015",
    product_name: "Minuman Isotonik 500ml (DATA SIMULASI)",
    category: "Minuman",
    unit: "Botol",
    current_stock: 2,
    min_stock: 15,
    lead_time_days: 2,
    safety_stock: 8,
    target_stock: 40,
    on_order_quantity: 0,
    unit_cost: 6000,
    minimum_order_quantity: 12,
    pack_size: 12,
  },
];

export const DEFAULT_SALES = {
  "BRG-001": 362,
  "BRG-002": 236,
  "BRG-003": 125,
  "BRG-004": 273,
  "BRG-005": 107,
  "BRG-006": 61,
  "BRG-007": 15,
  "BRG-008": 35,
  "BRG-009": 455,
  "BRG-010": 47,
  "BRG-011": 3,
  "BRG-012": 31,
  "BRG-013": 30,
  "BRG-014": 0, // Kasus transaksi lama terhapus / tidak ada riwayat
  "BRG-015": 148,
};

export const DEFAULT_ORDERS = {
  "BRG-008": 20,
  "BRG-009": 40,
};

const DEFAULT_PARAMS = {
  analysis_period_days: 30,
  default_lead_time_days: 3,
  default_safety_stock_days: 2,
  default_target_coverage_days: 7,
  include_on_order: true,
  enforce_pack_size: true,
  enforce_moq: true,
};

// 6 Skenario Uji Bawaan Spesifikasi Minggu 11
export const BUILTIN_TEST_SCENARIOS = [
  {
    id: "SCN-1",
    code: "BRG-002",
    title: "1. REORDER: Stok Fisik Habis (Stockout Kritis)",
    status: "REORDER",
    category_label: "Kasus Kehabisan Barang",
    description: "Roti Tawar Gandum memiliki stok fisik 0. Laju penjualan harian tinggi (~7.87 pcs/hari) dengan ROP 12.9. Sistem merekomendasikan reorder segera.",
    expected_result: "Status REORDER, Kebutuhan pembelian dihitung ke kelipatan kemasan @5 bungkus.",
  },
  {
    id: "SCN-2",
    code: "BRG-001",
    title: "2. REORDER: Stok Kritis di Bawah ROP",
    status: "REORDER",
    category_label: "Kasus Defisit Reorder Point",
    description: "Air Mineral 600ml memiliki stok fisik 6 botol (di bawah ROP 34.1). Sistem membulatkan jumlah pemesanan ke kelipatan karton (@24 botol).",
    expected_result: "Status REORDER, Rekomendasi pembelian 72 botol (3 karton).",
  },
  {
    id: "SCN-3",
    code: "BRG-006",
    title: "3. MONITOR: Stok Aman dalam Batas Wajar",
    status: "MONITOR",
    category_label: "Kasus Persediaan Normal",
    description: "Minyak Goreng 2L memiliki stok fisik 22 pouch (di atas ROP 16.1 dan di bawah Target Stock 26.3). Pembelian belum mendesak.",
    expected_result: "Status MONITOR, Rekomendasi pembelian 0 pouch (pantau berkala).",
  },
  {
    id: "SCN-4",
    code: "BRG-014",
    title: "4. MONITOR: Kasus Riwayat Transaksi Tidak Tersedia / Terhapus",
    status: "MONITOR",
    category_label: "Kasus Data Tidak Lengkap",
    description: "Teh Celup 25s kehilangan data penjualan di kasir (0 transaksi). Sistem tidak memaksakan kuantitas pembelian dan menggunakan batas minimum kasir.",
    expected_result: "Status MONITOR, Tidak memaksakan kuantitas beli karena data pendukung belum mencukupi.",
  },
  {
    id: "SCN-5",
    code: "BRG-007",
    title: "5. HOLD / REDUCE: Overstock dengan Ketahanan Sangat Tinggi",
    status: "HOLD / REDUCE",
    category_label: "Kasus Kelebihan Stok",
    description: "Beras Premium 5kg memiliki stok 85 karung sedangkan target persediaan 16 karung. Ketahanan stok mencapai 170 hari.",
    expected_result: "Status HOLD / REDUCE, Tunda pengadaan baru untuk mencegah penumpukan modal kerja.",
  },
  {
    id: "SCN-6",
    code: "BRG-011",
    title: "6. HOLD / REDUCE: Slow-Moving / Pergerakan Lambat",
    status: "HOLD / REDUCE",
    category_label: "Kasus Slow-Moving",
    description: "Biskuit Cokelat Kaleng memiliki stok 42 kaleng dengan laju penjualan hanya 0.10 kaleng/hari (ketahanan ~420 hari).",
    expected_result: "Status HOLD / REDUCE, Pembelian ditahan hingga persediaan menyusut mendekati batas aman.",
  },
];

function getNowString() {
  const now = new Date();
  const day = String(now.getDate()).padStart(2, "0");
  const month = String(now.getMonth() + 1).padStart(2, "0");
  const year = now.getFullYear();
  const hours = String(now.getHours()).padStart(2, "0");
  const mins = String(now.getMinutes()).padStart(2, "0");
  return `${day}-${month}-${year} ${hours}:${mins} WIB`;
}

class ClientDSSEngine {
  constructor() {
    this.storagePrefix = "delapanmart_";
    this.init();
  }

  init(force = false) {
    if (typeof window === "undefined" || !window.localStorage) return;

    if (force || !localStorage.getItem(this.storagePrefix + "products")) {
      localStorage.setItem(this.storagePrefix + "products", JSON.stringify(DEFAULT_PRODUCTS));
      localStorage.setItem(this.storagePrefix + "sales", JSON.stringify(DEFAULT_SALES));
      localStorage.setItem(this.storagePrefix + "orders", JSON.stringify(DEFAULT_ORDERS));
      localStorage.setItem(this.storagePrefix + "params", JSON.stringify(DEFAULT_PARAMS));
      localStorage.setItem(this.storagePrefix + "is_simulation", "1");
      localStorage.setItem(this.storagePrefix + "last_updated", getNowString());

      const initialHistory = [
        {
          file_name: "dataset_simulasi_delapanmart.csv",
          timestamp: getNowString(),
          rows: 15,
          valid_rows: 15,
          invalid_rows: 0,
          status: "Sukses (100%)",
          note: "Dataset bawaan prototype DelapanMart (15 SKU produk harian)",
        },
      ];
      localStorage.setItem(this.storagePrefix + "history", JSON.stringify(initialHistory));

      const initialActivities = [
        {
          timestamp: getNowString(),
          activity_type: "Inisialisasi Sistem",
          description: "Dataset simulasi prototype DelapanMart siap digunakan (Client Mode)",
          user: "Budi Santoso",
        },
      ];
      localStorage.setItem(this.storagePrefix + "activities", JSON.stringify(initialActivities));

      const initialFeedbacks = [
        {
          id: "FB-001",
          timestamp: getNowString(),
          tester_name: "Budi Santoso",
          role: "Store Manager",
          aspect: "Ketepatan Rekomendasi ROP & Pembulatan Pack",
          rating: 5,
          notes: "Kalkulasi pembulatan kemasan karton untuk Air Mineral dan Mie Instan sangat mempermudah pemesanan ke distributor.",
        },
        {
          id: "FB-002",
          timestamp: getNowString(),
          tester_name: "Siti Rahma",
          role: "Admin Pembelian Toko",
          aspect: "Deteksi Overstock & Penjelasan Keputusan",
          rating: 5,
          notes: "Peringatan status HOLD pada Beras 5kg sangat jelas dan mencegah pengeluaran modal berlebih.",
        },
      ];
      localStorage.setItem(this.storagePrefix + "feedbacks", JSON.stringify(initialFeedbacks));
    }
  }

  getProducts() {
    this.init();
    try {
      return JSON.parse(localStorage.getItem(this.storagePrefix + "products")) || DEFAULT_PRODUCTS;
    } catch {
      return DEFAULT_PRODUCTS;
    }
  }

  setProducts(prods) {
    localStorage.setItem(this.storagePrefix + "products", JSON.stringify(prods));
    this.touch();
  }

  getSales() {
    this.init();
    try {
      return JSON.parse(localStorage.getItem(this.storagePrefix + "sales")) || DEFAULT_SALES;
    } catch {
      return DEFAULT_SALES;
    }
  }

  setSales(sales) {
    localStorage.setItem(this.storagePrefix + "sales", JSON.stringify(sales));
    this.touch();
  }

  getOrders() {
    this.init();
    try {
      return JSON.parse(localStorage.getItem(this.storagePrefix + "orders")) || DEFAULT_ORDERS;
    } catch {
      return DEFAULT_ORDERS;
    }
  }

  setOrders(orders) {
    localStorage.setItem(this.storagePrefix + "orders", JSON.stringify(orders));
    this.touch();
  }

  getParams() {
    this.init();
    try {
      return JSON.parse(localStorage.getItem(this.storagePrefix + "params")) || DEFAULT_PARAMS;
    } catch {
      return DEFAULT_PARAMS;
    }
  }

  setParams(p) {
    localStorage.setItem(this.storagePrefix + "params", JSON.stringify(p));
    this.touch();
  }

  touch() {
    localStorage.setItem(this.storagePrefix + "last_updated", getNowString());
  }

  logActivity(activity_type, description, user = "Budi Santoso") {
    let acts = [];
    try {
      acts = JSON.parse(localStorage.getItem(this.storagePrefix + "activities")) || [];
    } catch {
      acts = [];
    }
    acts.unshift({
      timestamp: getNowString(),
      activity_type,
      description,
      user,
    });
    localStorage.setItem(this.storagePrefix + "activities", JSON.stringify(acts.slice(0, 100)));
  }

  logImport(file_name, rows, valid_rows, invalid_rows, status, note) {
    let hist = [];
    try {
      hist = JSON.parse(localStorage.getItem(this.storagePrefix + "history")) || [];
    } catch {
      hist = [];
    }
    hist.unshift({
      file_name,
      timestamp: getNowString(),
      rows,
      valid_rows,
      invalid_rows,
      status,
      note,
    });
    localStorage.setItem(this.storagePrefix + "history", JSON.stringify(hist.slice(0, 50)));
  }

  getFeedbackList() {
    this.init();
    try {
      return JSON.parse(localStorage.getItem(this.storagePrefix + "feedbacks")) || [];
    } catch {
      return [];
    }
  }

  addFeedback(payload) {
    const list = this.getFeedbackList();
    const newFb = {
      id: "FB-" + String(list.length + 1).padStart(3, "0"),
      timestamp: getNowString(),
      tester_name: payload.tester_name ? String(payload.tester_name).trim() : "Pengelola DelapanMart",
      role: payload.role ? String(payload.role).trim() : "Store Operator",
      aspect: payload.aspect ? String(payload.aspect).trim() : "Validasi & Keputusan Persediaan",
      rating: Number(payload.rating) || 5,
      notes: payload.notes ? String(payload.notes).trim() : "-",
    };
    list.unshift(newFb);
    localStorage.setItem(this.storagePrefix + "feedbacks", JSON.stringify(list));
    this.logActivity("Umpan Balik", `Catatan feedback dari ${newFb.tester_name} (${newFb.role}) disimpan`);
    return { message: "Umpan balik pengujian berhasil disimpan!", feedback: newFb };
  }

  /**
   * Evaluates a single product with deterministic ROP formulas & transparent steps
   */
  evaluateProduct(product, salesTotal, onOrderTotal, params) {
    const unit = product.unit || "Pcs";
    const current_stock = Number(product.current_stock) || 0;
    const min_stock = Number(product.min_stock) || 0;
    const unit_cost = Number(product.unit_cost) || 0;
    const pack_size = Math.max(1, Number(product.pack_size) || 1);
    const moq = Math.max(0, Number(product.minimum_order_quantity || product.moq) || 0);

    const on_order = onOrderTotal !== undefined
      ? Number(onOrderTotal) || 0
      : (Number(product.on_order_quantity) || 0);

    const stock_position = params.include_on_order ? (current_stock + on_order) : current_stock;

    const has_sales = salesTotal !== undefined && salesTotal !== null;
    const total_sales = has_sales ? Number(salesTotal) || 0 : 0;
    const analysis_days = Math.max(1, Number(params.analysis_period_days) || 30);
    const avg_daily_sales = has_sales ? (total_sales / analysis_days) : null;

    // Stock Coverage
    let stock_coverage_days = null;
    let stock_coverage_display = "Belum dapat dihitung";
    if (avg_daily_sales !== null) {
      if (avg_daily_sales <= 0) {
        if (stock_position > 0) {
          stock_coverage_display = "Tak terhingga (penjualan 0 pcs/hari)";
        } else {
          stock_coverage_days = 0;
          stock_coverage_display = "0 hari (stok habis, penjualan 0)";
        }
      } else {
        stock_coverage_days = Math.round((stock_position / avg_daily_sales) * 10) / 10;
        stock_coverage_display = `${stock_coverage_days.toFixed(1)} hari`;
      }
    }

    const lead_time = product.lead_time_days ? Number(product.lead_time_days) : Number(params.default_lead_time_days || 3);

    // Safety Stock
    let safety_stock = 0;
    let safety_stock_source = "";
    if (product.safety_stock != null && product.safety_stock !== "") {
      safety_stock = Number(product.safety_stock);
      safety_stock_source = "Data Master Produk";
    } else if (avg_daily_sales !== null && avg_daily_sales > 0) {
      safety_stock = Math.ceil(avg_daily_sales * (params.default_safety_stock_days || 2));
      safety_stock_source = `Estimasi (${params.default_safety_stock_days || 2} hr × ${avg_daily_sales.toFixed(2)} unit/hr)`;
    } else {
      safety_stock = min_stock;
      safety_stock_source = "Stok Minimum Kasir";
    }

    // Reorder Point (ROP)
    let reorder_point = min_stock;
    let rop_source = "";
    let is_rop_demand_based = false;
    if (has_sales && avg_daily_sales !== null && avg_daily_sales > 0) {
      const calc_rop = (avg_daily_sales * lead_time) + safety_stock;
      reorder_point = Math.max(Math.round(calc_rop * 10) / 10, min_stock);
      rop_source = `Perhitungan Permintaan: (${avg_daily_sales.toFixed(2)} unit/hari × ${lead_time} hr) + SS (${safety_stock})`;
      is_rop_demand_based = true;
    } else {
      reorder_point = min_stock;
      rop_source = "Stok Minimum Kasir (Dasar Pemantauan Sederhana)";
    }

    // Target Stock
    let target_stock = null;
    let target_stock_source = "";
    let is_target_stock_available = false;
    if (product.target_stock != null && Number(product.target_stock) > 0) {
      target_stock = Number(product.target_stock);
      target_stock_source = "Ditentukan Manual di Data Produk";
      is_target_stock_available = true;
    } else if (has_sales && avg_daily_sales !== null && avg_daily_sales > 0) {
      const target_days = lead_time + (params.default_target_coverage_days || 7);
      target_stock = Math.round(((avg_daily_sales * target_days) + safety_stock) * 10) / 10;
      target_stock = Math.max(target_stock, reorder_point);
      target_stock_source = `Kalkulasi: ${avg_daily_sales.toFixed(2)} × (${lead_time} LT + ${params.default_target_coverage_days || 7} Coverage) + SS (${safety_stock})`;
      is_target_stock_available = true;
    } else {
      target_stock = null;
      target_stock_source = "Belum dapat dihitung (data penjualan tidak mencukupi)";
    }

    // Decision Status
    let decision_status = "MONITOR";
    let reason = "";
    const calculation_steps = [];

    if (stock_position <= reorder_point) {
      decision_status = "REORDER";
      if (current_stock === 0) {
        reason = `Stok fisik habis (0 ${unit}). Posisi stok (${stock_position.toFixed(0)} ${unit}) berada di bawah ROP (${reorder_point.toFixed(1)} ${unit}). Risiko kehabisan barang tinggi!`;
      } else if (on_order > 0) {
        reason = `Stok fisik (${current_stock.toFixed(0)} ${unit}) kritis, dan total posisi termasuk pesanan (${stock_position.toFixed(0)} ${unit}) masih <= ROP (${reorder_point.toFixed(1)} ${unit}). Perlu penambahan pembelian.`;
      } else {
        reason = `Posisi stok (${stock_position.toFixed(0)} ${unit}) sudah mencapai atau di bawah Reorder Point (${reorder_point.toFixed(1)} ${unit}). Direkomendasikan melakukan pemesanan kembali.`;
      }
    } else if (is_target_stock_available && target_stock !== null && stock_position > target_stock) {
      decision_status = "HOLD / REDUCE";
      if (on_order > 0 && current_stock <= target_stock) {
        reason = `Stok fisik (${current_stock.toFixed(0)} ${unit}) aman, namun kedatangan pesanan (${on_order.toFixed(0)} ${unit}) akan membuat posisi (${stock_position.toFixed(0)} ${unit}) melampaui target (${target_stock.toFixed(1)} ${unit}). Tunda pesanan baru.`;
      } else {
        reason = `Posisi stok (${stock_position.toFixed(0)} ${unit}) melebihi target persediaan (${target_stock.toFixed(1)} ${unit}) dengan estimasi ketahanan ${stock_coverage_display}. Tunda pembelian untuk menghindari penumpukan barang.`;
      }
    } else {
      decision_status = "MONITOR";
      if (!has_sales || total_sales === 0) {
        reason = `Stok saat ini (${current_stock.toFixed(0)} ${unit}) masih di atas stok minimum kasir (${min_stock.toFixed(0)} ${unit}). Pemantauan dasar karena riwayat data transaksi penjualan belum tersedia.`;
      } else if (avg_daily_sales === 0) {
        reason = `Tidak ada penjualan selama periode analisis. Stok (${current_stock.toFixed(0)} ${unit}) masih aman di atas batas minimum (${min_stock.toFixed(0)} ${unit}). Pantau pergerakan produk lambat laku (slow-moving).`;
      } else if (!is_target_stock_available) {
        reason = `Posisi stok (${stock_position.toFixed(0)} ${unit}) di atas ROP (${reorder_point.toFixed(1)} ${unit}). Target stok belum ditentukan sehingga sistem memantau kondisi saat ini.`;
      } else {
        reason = `Posisi stok (${stock_position.toFixed(0)} ${unit}) berada di atas ROP (${reorder_point.toFixed(1)} ${unit}) dan di bawah/sama dengan target (${target_stock.toFixed(1)} ${unit}). Persediaan masih memadai, lakukan pemantauan rutin.`;
      }
    }

    // Recommended Order Quantity
    let recommended_order_quantity = 0;
    let recommended_order_display = `0 ${unit} (Belum perlu pesan)`;

    if (decision_status === "REORDER") {
      if (is_target_stock_available && target_stock !== null) {
        const raw_purchase_qty = Math.max(0, target_stock - stock_position);
        calculation_steps.push(`1. Kebutuhan dasar: Target Stock (${target_stock.toFixed(1)}) - Posisi Stok (${stock_position.toFixed(1)}) = ${raw_purchase_qty.toFixed(1)} ${unit}`);

        const qty_after_moq = (params.enforce_moq && moq > 0) ? Math.max(raw_purchase_qty, moq) : raw_purchase_qty;
        if (params.enforce_moq && moq > 0 && moq > raw_purchase_qty) {
          calculation_steps.push(`2. Disesuaikan dengan Minimum Order Quantity (MOQ): ${moq} ${unit}`);
        }

        if (params.enforce_pack_size && pack_size > 1) {
          const final_qty = Math.ceil(qty_after_moq / pack_size) * pack_size;
          const packs = Math.round(final_qty / pack_size);
          recommended_order_quantity = final_qty;
          recommended_order_display = `${final_qty} ${unit} (${packs} karton/pack @${pack_size})`;
          calculation_steps.push(`3. Dibulatkan ke kelipatan kemasan (${pack_size} ${unit}/pack): ${final_qty} ${unit} (${packs} karton/pack)`);
        } else {
          recommended_order_quantity = Math.ceil(qty_after_moq);
          recommended_order_display = `${recommended_order_quantity} ${unit}`;
          calculation_steps.push(`3. Pembulatan unit: ${recommended_order_quantity} ${unit}`);
        }
      } else {
        recommended_order_quantity = null;
        recommended_order_display = "Belum dapat dihitung (Target Stock belum ditetapkan)";
        calculation_steps.push("Kuantitas beli tidak dipaksakan karena data pendukung (Target Stock) belum mencukupi.");
      }
    } else if (decision_status === "HOLD / REDUCE") {
      const surplus = stock_position - (target_stock || min_stock);
      calculation_steps.push(`Kelebihan stok dibanding target/min: ~${surplus.toFixed(1)} ${unit}. Tunda pembelian baru.`);
    } else {
      calculation_steps.push(`Posisi stok (${stock_position.toFixed(0)} ${unit}) berada di atas ROP (${reorder_point.toFixed(1)} ${unit}) dan dalam batas aman. Belum perlu pembelian.`);
    }

    calculation_steps.push(
      `Komponen ROP: (Laju Jual ${avg_daily_sales ? avg_daily_sales.toFixed(2) : 0} × Lead Time ${lead_time}d) + Safety Stock (${safety_stock}) = ${reorder_point.toFixed(1)} ${unit}`
    );

    const estimated_purchase_cost = (recommended_order_quantity && recommended_order_quantity > 0)
      ? (recommended_order_quantity * unit_cost)
      : 0;

    return {
      product_id: product.product_id,
      product_name: product.product_name,
      category: product.category || "Umum",
      unit,
      current_stock,
      on_order_quantity: on_order,
      stock_position,
      min_stock,
      has_sales_record: has_sales,
      total_sales,
      avg_daily_sales: avg_daily_sales != null ? Math.round(avg_daily_sales * 100) / 100 : null,
      stock_coverage_days,
      stock_coverage_display,
      lead_time_days: lead_time,
      safety_stock,
      safety_stock_source,
      reorder_point,
      rop_source,
      is_rop_demand_based,
      target_stock,
      target_stock_source,
      is_target_stock_available,
      decision_status,
      recommended_order_quantity,
      recommended_order_display,
      primary_reason: reason,
      calculation_steps,
      pack_size,
      moq,
      unit_cost,
      estimated_purchase_cost,
    };
  }

  calculateOverview() {
    const products = this.getProducts();
    const sales = this.getSales();
    const orders = this.getOrders();
    const params = this.getParams();

    const evaluated = products.map((prod) => {
      const salesTotal = sales[prod.product_id];
      const onOrderTotal = orders[prod.product_id];
      return this.evaluateProduct(prod, salesTotal, onOrderTotal, params);
    });

    let reorder_count = 0;
    let monitor_count = 0;
    let hold_count = 0;
    let total_budget = 0;
    let total_units_to_buy = 0;

    evaluated.forEach((item) => {
      if (item.decision_status === "REORDER") {
        reorder_count++;
        total_budget += (item.estimated_purchase_cost || 0);
        total_units_to_buy += (item.recommended_order_quantity || 0);
      } else if (item.decision_status === "HOLD / REDUCE") {
        hold_count++;
      } else {
        monitor_count++;
      }
    });

    // Priority sorting: current_stock == 0 first, then REORDER, then stock gap
    const priority_items = [...evaluated].sort((a, b) => {
      const rankA = a.current_stock === 0 ? 0 : (a.decision_status === "REORDER" ? 1 : 2);
      const rankB = b.current_stock === 0 ? 0 : (b.decision_status === "REORDER" ? 1 : 2);
      if (rankA !== rankB) return rankA - rankB;
      const gapA = a.reorder_point - a.stock_position;
      const gapB = b.reorder_point - b.stock_position;
      return gapB - gapA;
    });

    // Category distribution
    const catMap = {};
    evaluated.forEach((item) => {
      const key = `${item.category}__${item.decision_status}`;
      if (!catMap[key]) {
        catMap[key] = { category: item.category, decision_status: item.decision_status, count: 0 };
      }
      catMap[key].count++;
    });
    const category_distribution = Object.values(catMap);

    const is_simulation = localStorage.getItem(this.storagePrefix + "is_simulation") !== "0";
    const last_updated = localStorage.getItem(this.storagePrefix + "last_updated") || getNowString();

    return {
      metrics: {
        total_products: evaluated.length,
        reorder_count,
        monitor_count,
        hold_count,
        total_budget,
        total_units_to_buy,
        reorder_sku_count: reorder_count,
      },
      priority_items,
      category_distribution,
      metadata: {
        is_simulation,
        last_updated,
        analysis_period_days: params.analysis_period_days || 30,
        total_products_count: evaluated.length,
      },
    };
  }

  getProductsList(search = "", category = "", status = "") {
    const overview = this.calculateOverview();
    let prods = overview.priority_items;

    const allCategories = Array.from(new Set(prods.map((p) => p.category))).sort();

    if (search) {
      const s = search.toLowerCase();
      prods = prods.filter(
        (p) => p.product_name.toLowerCase().includes(s) || p.product_id.toLowerCase().includes(s)
      );
    }
    if (category && category !== "Semua Kategori") {
      prods = prods.filter((p) => p.category === category);
    }
    if (status && status !== "Semua Status") {
      prods = prods.filter((p) => p.decision_status === status);
    }

    const totalAsset = prods.reduce((sum, p) => sum + (p.current_stock * p.unit_cost), 0);
    const validSales = prods.filter((p) => p.avg_daily_sales != null);
    const avgSales = validSales.length > 0
      ? validSales.reduce((sum, p) => sum + p.avg_daily_sales, 0) / validSales.length
      : 0;
    const zeroCount = prods.filter((p) => p.current_stock === 0).length;
    const validCov = prods.filter((p) => p.stock_coverage_days != null);
    const avgCov = validCov.length > 0
      ? validCov.reduce((sum, p) => sum + p.stock_coverage_days, 0) / validCov.length
      : 0;

    return {
      products: prods,
      categories: allCategories,
      summary: {
        total_count: prods.length,
        total_asset_value: totalAsset,
        avg_daily_sales: Math.round(avgSales * 100) / 100,
        zero_stock_count: zeroCount,
        avg_coverage_days: Math.round(avgCov * 10) / 10,
      },
    };
  }

  addProduct(payload) {
    const products = this.getProducts();
    const pid = String(payload.product_id).trim();
    if (products.some((p) => p.product_id.toLowerCase() === pid.toLowerCase())) {
      throw new Error(`Kode produk '${pid}' sudah terdaftar.`);
    }

    const newProd = {
      product_id: pid,
      product_name: String(payload.product_name).trim(),
      category: String(payload.category || "Umum").trim(),
      unit: String(payload.unit || "Pcs").trim(),
      current_stock: Number(payload.current_stock) || 0,
      min_stock: Number(payload.min_stock) || 10,
      unit_cost: Number(payload.unit_cost) || 5000,
      lead_time_days: 3,
      safety_stock: 2,
      target_stock: 30,
      on_order_quantity: 0,
      pack_size: 1,
      minimum_order_quantity: 1,
    };

    products.push(newProd);
    this.setProducts(products);
    this.logActivity("Penambahan Produk", `Produk baru ditambahkan: ${pid} (${newProd.product_name})`);
    return { message: "Produk berhasil ditambahkan", product: newProd };
  }

  updateProduct(productId, payload) {
    const products = this.getProducts();
    const idx = products.findIndex((p) => p.product_id.toLowerCase() === productId.toLowerCase());
    if (idx === -1) {
      throw new Error(`Produk '${productId}' tidak ditemukan.`);
    }

    products[idx] = {
      ...products[idx],
      product_name: payload.product_name !== undefined ? payload.product_name : products[idx].product_name,
      category: payload.category !== undefined ? payload.category : products[idx].category,
      unit: payload.unit !== undefined ? payload.unit : products[idx].unit,
      current_stock: payload.current_stock !== undefined ? Number(payload.current_stock) : products[idx].current_stock,
      min_stock: payload.min_stock !== undefined ? Number(payload.min_stock) : products[idx].min_stock,
      unit_cost: payload.unit_cost !== undefined ? Number(payload.unit_cost) : products[idx].unit_cost,
    };

    this.setProducts(products);
    this.logActivity("Pembaruan Produk", `Informasi produk ${productId} (${products[idx].product_name}) diperbarui`);
    return { message: `Produk '${productId}' berhasil diperbarui` };
  }

  getAdminOverview() {
    const products = this.getProducts();
    const totalAsset = products.reduce((sum, p) => sum + ((Number(p.current_stock) || 0) * (Number(p.unit_cost) || 0)), 0);
    const history = this.getAdminHistory();
    const activities = this.getAdminActivities();
    const feedbacks = this.getFeedbackList();
    const lastUpdated = localStorage.getItem(this.storagePrefix + "last_updated") || getNowString();

    return {
      total_sku: products.length,
      total_asset_value: totalAsset,
      total_imports_count: history.length,
      total_activities_count: activities.length,
      total_feedbacks_count: feedbacks.length,
      engine_status: "Aktif (Client DSS Deterministic ROP)",
      database_status: "Web Storage Persisten (LocalStorage Browser)",
      last_sync: lastUpdated,
      operator: {
        name: "Budi Santoso",
        role: "Store Manager & Purchasing Head",
        store: "DelapanMart - Minimarket Lokal",
        branch: "Cabang Utama (Jl. Delapan No. 8)",
      },
    };
  }

  getAdminHistory() {
    this.init();
    try {
      return JSON.parse(localStorage.getItem(this.storagePrefix + "history")) || [];
    } catch {
      return [];
    }
  }

  getAdminActivities() {
    this.init();
    try {
      return JSON.parse(localStorage.getItem(this.storagePrefix + "activities")) || [];
    } catch {
      return [];
    }
  }

  clearAdminActivities() {
    localStorage.setItem(this.storagePrefix + "activities", JSON.stringify([]));
    this.logActivity("Pembersihan Log", "Seluruh riwayat aktivitas sistem telah dibersihkan");
    return { message: "Aktivitas berhasil dibersihkan" };
  }

  resetSimulation() {
    this.init(true);
    this.logActivity("Reset Data", "Dataset simulasi DelapanMart berhasil dimuat ulang ke database");
    return { message: "Dataset simulasi berhasil dimuat ulang" };
  }

  /**
   * Helper: Parse CSV Text to Array of Objects
   */
  parseCSVText(text) {
    const lines = text.split(/\r?\n/).map((l) => l.trim()).filter((l) => l.length > 0);
    if (lines.length < 2) return [];

    const firstLine = lines[0];
    let delimiter = ",";
    const commaCount = (firstLine.match(/,/g) || []).length;
    const semiCount = (firstLine.match(/;/g) || []).length;
    const tabCount = (firstLine.match(/\t/g) || []).length;

    if (semiCount > commaCount && semiCount > tabCount) delimiter = ";";
    else if (tabCount > commaCount && tabCount > semiCount) delimiter = "\t";

    const headers = firstLine.split(delimiter).map((h) => h.replace(/^["']|["']$/g, "").trim().toLowerCase());

    const rows = [];
    for (let i = 1; i < lines.length; i++) {
      const line = lines[i];
      const parts = line.split(delimiter).map((p) => p.replace(/^["']|["']$/g, "").trim());
      if (parts.length === headers.length) {
        const obj = {};
        headers.forEach((h, idx) => {
          obj[h] = parts[idx];
        });
        rows.push(obj);
      }
    }
    return rows;
  }

  /**
   * Helper: Parse File (CSV or Excel) to Array of Objects
   */
  async parseUploadedFile(file) {
    const filename = file.name.toLowerCase();

    if (filename.endsWith(".csv")) {
      const text = await file.text();
      const rows = this.parseCSVText(text);
      if (!rows.length) {
        throw new Error(`File CSV '${file.name}' kosong atau format baris tidak sesuai.`);
      }
      return rows;
    }

    if (filename.endsWith(".xlsx") || filename.endsWith(".xls")) {
      if (typeof window !== "undefined" && window.XLSX) {
        const buffer = await file.arrayBuffer();
        const workbook = window.XLSX.read(buffer, { type: "array" });
        const firstSheetName = workbook.SheetNames[0];
        const sheet = workbook.Sheets[firstSheetName];
        const rawRows = window.XLSX.utils.sheet_to_json(sheet, { defval: "" });
        if (!rawRows || !rawRows.length) {
          throw new Error(`File Excel '${file.name}' kosong.`);
        }
        const normalized = rawRows.map((r) => {
          const out = {};
          Object.keys(r).forEach((k) => {
            out[k.trim().toLowerCase()] = r[k];
          });
          return out;
        });
        return normalized;
      } else {
        throw new Error(
          `Komponen pembaca Excel sedang dimuat. Silakan muat ulang halaman atau gunakan format CSV ('${file.name}').`
        );
      }
    }

    throw new Error("Format file tidak didukung. Harap gunakan format .CSV atau .XLSX");
  }

  /**
   * Imports Master Produk, Riwayat Penjualan, or Pesanan On-Order with comprehensive validations
   */
  async importFile(fileType, file) {
    const rows = await this.parseUploadedFile(file);
    const filename = file.name;

    if (fileType === "products") {
      const sample = rows[0] || {};
      const required = ["product_id", "product_name", "category", "unit", "current_stock", "min_stock"];
      const missing = required.filter((col) => !(col in sample));
      if (missing.length > 0) {
        const err = `Kolom wajib tidak ditemukan: ${missing.join(", ")}. Kolom yang wajib: ${required.join(", ")}`;
        this.logImport(filename, rows.length, 0, rows.length, "Gagal", err);
        throw new Error(err);
      }

      // Check duplicates
      const seen = new Set();
      for (const r of rows) {
        const pid = String(r.product_id).trim();
        if (seen.has(pid)) {
          const err = `Duplikasi ID produk terdeteksi: '${pid}'. Setiap produk wajib memiliki ID unik.`;
          this.logImport(filename, rows.length, 0, rows.length, "Gagal", err);
          throw new Error(err);
        }
        seen.add(pid);
      }

      const cleanProducts = rows.map((r) => ({
        product_id: String(r.product_id).trim(),
        product_name: String(r.product_name).trim(),
        category: String(r.category || "Umum").trim(),
        unit: String(r.unit || "Pcs").trim(),
        current_stock: Math.max(0, Number(r.current_stock) || 0),
        min_stock: Math.max(0, Number(r.min_stock) || 0),
        lead_time_days: Number(r.lead_time_days) || 3,
        safety_stock: r.safety_stock !== undefined && r.safety_stock !== "" ? Number(r.safety_stock) : null,
        target_stock: r.target_stock !== undefined && r.target_stock !== "" ? Number(r.target_stock) : null,
        on_order_quantity: Math.max(0, Number(r.on_order_quantity) || 0),
        unit_cost: Math.max(0, Number(r.unit_cost || r.price) || 0),
        minimum_order_quantity: Number(r.minimum_order_quantity || r.moq) || 1,
        pack_size: Math.max(1, Number(r.pack_size) || 1),
      }));

      this.setProducts(cleanProducts);
      localStorage.setItem(this.storagePrefix + "is_simulation", "0");
      this.logImport(filename, rows.length, rows.length, 0, "Sukses (100%)", "Upload Master Produk Mandiri");
      this.logActivity("Import Data", `Master produk diunggah: ${filename} (${rows.length} baris)`);
      return { message: `Master produk '${filename}' berhasil diimpor (${rows.length} baris)` };
    }

    if (fileType === "sales") {
      const sample = rows[0] || {};
      const hasDate = "transaction_date" in sample || "sale_date" in sample;
      const hasProduct = "product_id" in sample;
      const hasQty = "quantity_sold" in sample || "quantity" in sample;

      if (!hasDate || !hasProduct || !hasQty) {
        const err = "Kolom wajib tidak ditemukan: transaction_date/sale_date, product_id, quantity_sold/quantity";
        this.logImport(filename, rows.length, 0, rows.length, "Gagal", err);
        throw new Error(err);
      }

      const salesAgg = {};
      rows.forEach((r) => {
        const pid = String(r.product_id).trim();
        const qty = Math.max(0, Number(r.quantity_sold !== undefined ? r.quantity_sold : r.quantity) || 0);
        salesAgg[pid] = (salesAgg[pid] || 0) + qty;
      });

      this.setSales(salesAgg);
      this.logImport(filename, rows.length, rows.length, 0, "Sukses (100%)", "Upload Riwayat Penjualan Mandiri");
      this.logActivity("Import Data", `Riwayat penjualan diunggah: ${filename} (${rows.length} baris)`);
      return { message: `Riwayat penjualan '${filename}' berhasil diimpor (${rows.length} baris)` };
    }

    if (fileType === "orders") {
      const sample = rows[0] || {};
      const hasProduct = "product_id" in sample;
      const hasQty = "quantity_ordered" in sample || "on_order_quantity" in sample || "quantity" in sample;

      if (!hasProduct || !hasQty) {
        const err = "Kolom wajib tidak ditemukan: product_id, quantity_ordered/on_order_quantity";
        this.logImport(filename, rows.length, 0, rows.length, "Gagal", err);
        throw new Error(err);
      }

      const ordersAgg = {};
      rows.forEach((r) => {
        const pid = String(r.product_id).trim();
        const qty = Math.max(
          0,
          Number(
            r.quantity_ordered !== undefined
              ? r.quantity_ordered
              : (r.on_order_quantity !== undefined ? r.on_order_quantity : r.quantity)
          ) || 0
        );
        ordersAgg[pid] = (ordersAgg[pid] || 0) + qty;
      });

      this.setOrders(ordersAgg);
      this.logImport(filename, rows.length, rows.length, 0, "Sukses (100%)", "Upload Pesanan On-Order Mandiri");
      this.logActivity("Import Data", `Pesanan on-order diunggah: ${filename} (${rows.length} baris)`);
      return { message: `Pesanan on-order '${filename}' berhasil diimpor (${rows.length} baris)` };
    }

    throw new Error(`Tipe file '${fileType}' tidak dikenali.`);
  }

  /**
   * Generates CSV Blob URL for recommendations export
   */
  exportRecommendationsCsvUrl() {
    const overview = this.calculateOverview();
    const items = overview.priority_items;

    const headers = [
      "product_id",
      "product_name",
      "category",
      "unit",
      "current_stock",
      "on_order_quantity",
      "stock_position",
      "avg_daily_sales",
      "lead_time_days",
      "safety_stock",
      "reorder_point",
      "target_stock",
      "stock_coverage_days",
      "decision_status",
      "recommended_order_quantity",
      "recommended_order_display",
      "pack_size",
      "unit_cost",
      "estimated_purchase_cost",
      "primary_reason",
    ];

    const lines = [headers.join(",")];
    items.forEach((it) => {
      const row = headers.map((h) => {
        let val = it[h];
        if (val === null || val === undefined) val = "";
        const str = String(val).replace(/"/g, '""');
        return `"${str}"`;
      });
      lines.push(row.join(","));
    });

    const csvContent = lines.join("\n");
    const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
    return URL.createObjectURL(blob);
  }

  getTemplateCsv(type) {
    if (type === "products") {
      return `product_id,product_name,category,unit,current_stock,min_stock,lead_time_days,safety_stock,target_stock,on_order_quantity,unit_cost,minimum_order_quantity,pack_size
PRD-101,Aqua Air Mineral 600ml,Minuman,Botol,4,24,2,12,72,0,2600,24,24
PRD-102,Sari Roti Tawar Spesial,Roti & Kue,Bungkus,0,8,1,4,20,0,13500,5,5
PRD-103,Indomie Goreng Spesial 85g,Kebutuhan Pokok,Bungkus,12,40,2,20,120,40,3100,40,40
PRD-104,Teh Pucuk Harum 350ml,Minuman,Botol,10,24,2,10,48,0,3500,24,24
PRD-105,Telur Ayam Negeri 1kg,Kebutuhan Pokok,Kilogram,4,10,1,5,25,0,27000,5,5
PRD-106,Gula Pasir Gulaku Premium 1kg,Kebutuhan Pokok,Bungkus,22,15,3,8,35,0,16500,10,10
PRD-107,Minyak Goreng Bimoli 2L,Kebutuhan Pokok,Pouch,18,10,3,6,24,0,36000,6,6
PRD-108,Kopi Kapal Api Spesial Mix 10s,Minuman,Renceng,25,12,2,8,30,0,13000,5,5
PRD-109,Sabun Mandi Lifebuoy Total 10 85g,Perawatan Pribadi,Batang,32,15,3,8,36,0,4200,12,12
PRD-110,Sunlight Jeruk Nipis 750ml,Kebersihan Rumah,Pouch,16,10,3,6,24,0,15500,6,6
PRD-111,Beras Ramos Setra Premium 5kg,Kebutuhan Pokok,Karung,88,15,4,8,30,0,72000,5,5
PRD-112,Biskuit Khong Guan Classic 650g,Camilan,Kaleng,36,5,5,4,12,0,52000,6,6
PRD-113,Sirup Marjan Cocopandan 460ml,Minuman,Botol,45,8,3,5,15,0,21500,6,6
PRD-114,Pasta Gigi Pepsodent Fresh Cool 190g,Perawatan Pribadi,Kotak,6,12,3,6,28,24,14500,12,12
PRD-115,Shampoo Pantene Anti Ketombe 160ml,Perawatan Pribadi,Botol,10,8,3,4,16,0,23000,6,6`;
    }
    if (type === "sales") {
      return `transaction_date,product_id,quantity_sold
2026-10-04,PRD-101,15
2026-10-04,PRD-102,6
2026-10-04,PRD-103,22
2026-10-04,PRD-104,10
2026-10-04,PRD-105,6
2026-10-04,PRD-107,2
2026-10-04,PRD-108,5
2026-10-04,PRD-109,1
2026-10-04,PRD-110,2
2026-10-05,PRD-101,10
2026-10-05,PRD-102,8
2026-10-05,PRD-103,14
2026-10-05,PRD-104,12
2026-10-05,PRD-105,5
2026-10-05,PRD-106,4
2026-10-05,PRD-107,2
2026-10-05,PRD-108,2
2026-10-05,PRD-109,3
2026-10-05,PRD-110,1
2026-10-05,PRD-112,1
2026-10-05,PRD-113,1
2026-10-05,PRD-114,2
2026-10-06,PRD-101,11
2026-10-06,PRD-102,6
2026-10-06,PRD-103,13
2026-10-06,PRD-104,9
2026-10-06,PRD-105,7
2026-10-06,PRD-107,1
2026-10-06,PRD-108,2`;
    }
    if (type === "orders") {
      return `product_id,quantity_ordered,order_status,expected_arrival_date
PRD-103,40,Dalam Pengiriman,2026-11-04
PRD-114,24,Dalam Pengiriman,2026-11-05`;
    }
    return "";
  }

  getTemplateDownloadUrl(type) {
    const csv = this.getTemplateCsv(type);
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    return URL.createObjectURL(blob);
  }

  exportProductsMasterCsvUrl() {
    const products = this.getProducts();
    const headers = [
      "product_id",
      "product_name",
      "category",
      "unit",
      "current_stock",
      "min_stock",
      "lead_time_days",
      "safety_stock",
      "target_stock",
      "on_order_quantity",
      "unit_cost",
      "minimum_order_quantity",
      "pack_size",
    ];
    const lines = [headers.join(",")];
    products.forEach((p) => {
      const row = headers.map((h) => {
        let val = p[h] !== undefined && p[h] !== null ? p[h] : "";
        const str = String(val).replace(/"/g, '""');
        return `"${str}"`;
      });
      lines.push(row.join(","));
    });
    const blob = new Blob([lines.join("\n")], { type: "text/csv;charset=utf-8;" });
    return URL.createObjectURL(blob);
  }

  exportAnalysisCsvUrl(search = "", category = "", status = "") {
    const res = this.getProductsList(search, category, status);
    const headers = [
      "product_id",
      "product_name",
      "category",
      "unit",
      "current_stock",
      "on_order_quantity",
      "stock_position",
      "avg_daily_sales",
      "stock_coverage_days",
      "lead_time_days",
      "safety_stock",
      "reorder_point",
      "target_stock",
      "decision_status",
      "unit_cost",
      "asset_value",
      "primary_reason",
    ];
    const lines = [headers.join(",")];
    res.products.forEach((p) => {
      const asset_val = (p.current_stock || 0) * (p.unit_cost || 0);
      const row = [
        p.product_id,
        p.product_name,
        p.category,
        p.unit,
        p.current_stock,
        p.on_order_quantity,
        p.stock_position,
        p.avg_daily_sales != null ? p.avg_daily_sales : "",
        p.stock_coverage_days != null ? p.stock_coverage_days : "",
        p.lead_time_days,
        p.safety_stock,
        p.reorder_point,
        p.target_stock != null ? p.target_stock : "",
        p.decision_status,
        p.unit_cost,
        asset_val,
        p.primary_reason,
      ].map((v) => `"${String(v !== undefined && v !== null ? v : "").replace(/"/g, '""')}"`);
      lines.push(row.join(","));
    });
    const blob = new Blob([lines.join("\n")], { type: "text/csv;charset=utf-8;" });
    return URL.createObjectURL(blob);
  }
}

export const dssEngine = new ClientDSSEngine();
