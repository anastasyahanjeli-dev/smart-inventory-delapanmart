/**
 * API Service for DelapanMart DSS
 * Hybrid Mode:
 * - Automatically uses ClientDSSEngine on Vercel (standalone mode, 0 external server required)
 * - Or connects to FastAPI Backend if configured and running
 */

import { dssEngine, BUILTIN_TEST_SCENARIOS } from "./dssEngine.js";

const isVercel = typeof window !== "undefined" && window.location.hostname.endsWith("vercel.app");
const hasCustomBackend = Boolean(import.meta.env.VITE_API_BASE_URL);
const isLocalVite = typeof window !== "undefined" && window.location.port === "5173";

// Determine if we should prioritize the standalone client engine
const preferClientEngine = isVercel && !hasCustomBackend;

const API_BASE = import.meta.env.VITE_API_BASE_URL ||
  (isLocalVite ? `http://${window.location.hostname}:8000/api` : "/api");

async function parseError(res, defaultMsg) {
  try {
    const err = await res.json();
    if (err?.detail) {
      if (typeof err.detail === "string") return err.detail;
      if (Array.isArray(err.detail?.errors)) return err.detail.errors.join(", ");
      return JSON.stringify(err.detail);
    }
  } catch {
    // Response bukan JSON
  }
  return `${defaultMsg} (HTTP ${res.status})`;
}

async function safeJson(res, defaultMsg) {
  if (!res.ok) {
    const errMsg = await parseError(res, defaultMsg);
    throw new Error(errMsg);
  }
  const contentType = res.headers.get("content-type") || "";
  if (!contentType.includes("application/json")) {
    throw new Error(`Respons bukan JSON: ${contentType || "text/html"}`);
  }
  return res.json();
}

export function getBuiltinTestScenarios() {
  return BUILTIN_TEST_SCENARIOS;
}

export async function fetchOverview() {
  if (preferClientEngine) {
    return dssEngine.calculateOverview();
  }
  try {
    const res = await fetch(`${API_BASE}/inventory/overview`);
    return await safeJson(res, "Gagal memuat ringkasan persediaan");
  } catch (err) {
    console.warn("Backend FastAPI tidak tersedia, beralih ke Client DSS Engine:", err.message);
    return dssEngine.calculateOverview();
  }
}

export async function fetchProducts(search = "", category = "", status = "") {
  if (preferClientEngine) {
    return dssEngine.getProductsList(search, category, status);
  }
  try {
    const params = new URLSearchParams();
    if (search) params.append("search", search);
    if (category) params.append("category", category);
    if (status) params.append("status", status);

    const res = await fetch(`${API_BASE}/inventory/products?${params.toString()}`);
    return await safeJson(res, "Gagal memuat data produk");
  } catch (err) {
    return dssEngine.getProductsList(search, category, status);
  }
}

export async function addProduct(productData) {
  if (preferClientEngine) {
    return dssEngine.addProduct(productData);
  }
  try {
    const res = await fetch(`${API_BASE}/inventory/products`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(productData),
    });
    return await safeJson(res, "Gagal menambahkan produk");
  } catch (err) {
    return dssEngine.addProduct(productData);
  }
}

export async function updateProduct(productId, productData) {
  if (preferClientEngine) {
    return dssEngine.updateProduct(productId, productData);
  }
  try {
    const res = await fetch(`${API_BASE}/inventory/products/${productId}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(productData),
    });
    return await safeJson(res, "Gagal memperbarui produk");
  } catch (err) {
    return dssEngine.updateProduct(productId, productData);
  }
}

export async function fetchParameters() {
  if (preferClientEngine) {
    return dssEngine.getParams();
  }
  try {
    const res = await fetch(`${API_BASE}/inventory/parameters`);
    return await safeJson(res, "Gagal memuat parameter");
  } catch (err) {
    return dssEngine.getParams();
  }
}

export async function updateParameters(params) {
  if (preferClientEngine) {
    dssEngine.setParams(params);
    dssEngine.logActivity(
      "Pengaturan Parameter",
      `Parameter diperbarui (Lead time: ${params.default_lead_time_days}d, Safety: ${params.default_safety_stock_days}d)`
    );
    return { message: "Parameter keputusan berhasil diperbarui" };
  }
  try {
    const res = await fetch(`${API_BASE}/inventory/parameters`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(params),
    });
    return await safeJson(res, "Gagal memperbarui parameter");
  } catch (err) {
    dssEngine.setParams(params);
    return { message: "Parameter keputusan berhasil diperbarui" };
  }
}

export async function resetParameters() {
  if (preferClientEngine) {
    dssEngine.setParams({
      analysis_period_days: 30,
      default_lead_time_days: 3,
      default_safety_stock_days: 2,
      default_target_coverage_days: 7,
      include_on_order: true,
      enforce_pack_size: true,
      enforce_moq: true,
    });
    dssEngine.logActivity("Pengaturan Parameter", "Parameter keputusan dikembalikan ke default pabrik");
    return { message: "Parameter berhasil direset" };
  }
  try {
    const res = await fetch(`${API_BASE}/inventory/reset-parameters`, {
      method: "POST",
    });
    return await safeJson(res, "Gagal mereset parameter");
  } catch (err) {
    dssEngine.setParams({
      analysis_period_days: 30,
      default_lead_time_days: 3,
      default_safety_stock_days: 2,
      default_target_coverage_days: 7,
      include_on_order: true,
      enforce_pack_size: true,
      enforce_moq: true,
    });
    return { message: "Parameter berhasil direset" };
  }
}

export async function resetSimulation() {
  if (preferClientEngine) {
    return dssEngine.resetSimulation();
  }
  try {
    const res = await fetch(`${API_BASE}/inventory/reset-simulation`, {
      method: "POST",
    });
    return await safeJson(res, "Gagal mereset dataset simulasi");
  } catch (err) {
    return dssEngine.resetSimulation();
  }
}

export async function uploadImportFile(fileType, file) {
  if (preferClientEngine) {
    return await dssEngine.importFile(fileType, file);
  }
  try {
    const formData = new FormData();
    formData.append("file_type", fileType);
    formData.append("file", file);

    const res = await fetch(`${API_BASE}/inventory/import`, {
      method: "POST",
      body: formData,
    });
    return await safeJson(res, "Gagal mengunggah file");
  } catch (err) {
    console.warn("Backend import gagal, menjalankan import via Client DSS Engine:", err.message);
    return await dssEngine.importFile(fileType, file);
  }
}

export async function fetchAdminOverview() {
  if (preferClientEngine) {
    return dssEngine.getAdminOverview();
  }
  try {
    const res = await fetch(`${API_BASE}/admin/overview`);
    return await safeJson(res, "Gagal memuat overview admin");
  } catch (err) {
    return dssEngine.getAdminOverview();
  }
}

export async function fetchAdminHistory() {
  if (preferClientEngine) {
    return { history: dssEngine.getAdminHistory() };
  }
  try {
    const res = await fetch(`${API_BASE}/admin/history`);
    return await safeJson(res, "Gagal memuat riwayat import");
  } catch (err) {
    return { history: dssEngine.getAdminHistory() };
  }
}

export async function fetchAdminActivities() {
  if (preferClientEngine) {
    return { activities: dssEngine.getAdminActivities() };
  }
  try {
    const res = await fetch(`${API_BASE}/admin/activities`);
    return await safeJson(res, "Gagal memuat aktivitas sistem");
  } catch (err) {
    return { activities: dssEngine.getAdminActivities() };
  }
}

export async function clearAdminActivities() {
  if (preferClientEngine) {
    return dssEngine.clearAdminActivities();
  }
  try {
    const res = await fetch(`${API_BASE}/admin/activities/clear`, {
      method: "POST",
    });
    return await safeJson(res, "Gagal membersihkan log aktivitas");
  } catch (err) {
    return dssEngine.clearAdminActivities();
  }
}

export async function fetchFeedbacks() {
  if (preferClientEngine) {
    return dssEngine.getFeedbackList();
  }
  try {
    const res = await fetch(`${API_BASE}/admin/feedback`);
    return await safeJson(res, "Gagal memuat feedback");
  } catch {
    return dssEngine.getFeedbackList();
  }
}

export async function submitFeedback(payload) {
  if (preferClientEngine) {
    return dssEngine.addFeedback(payload);
  }
  try {
    const res = await fetch(`${API_BASE}/admin/feedback`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    return await safeJson(res, "Gagal menyimpan feedback");
  } catch {
    return dssEngine.addFeedback(payload);
  }
}

export function getExportRecommendationsUrl() {
  if (preferClientEngine) {
    return dssEngine.exportRecommendationsCsvUrl();
  }
  return `${API_BASE}/export/recommendations`;
}

export function getExportProductsMasterUrl() {
  return dssEngine.exportProductsMasterCsvUrl();
}

export function getExportAnalysisUrl(search = "", category = "", status = "") {
  return dssEngine.exportAnalysisCsvUrl(search, category, status);
}

export function getTemplateDownloadUrl(type) {
  return dssEngine.getTemplateDownloadUrl(type);
}
