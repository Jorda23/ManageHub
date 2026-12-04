import { apiClient } from "./apiClient";

import type {
  LoginRequest,
  LoginResponse,
  CreateHardwareProductRequest,
  CreateHardwareProductResponse,
  UpdateHardwareProductRequest,
  UpdateHardwareProductResponse,
  HardwareProduct,
  RegisterHardwareSaleRequest,
  RegisterHardwareSaleResponse,
  RegisterInvoiceRequest,
  RegisterInvoiceResponse,
  HardwareSale,
  HardwareSalesFilters,
  CreateGrainProductRequest,
  CreateGrainProductResponse,
  UpdateGrainProductRequest,
  UpdateGrainProductResponse,
  GrainProduct,
  RegisterGrainSaleRequest,
  RegisterGrainSaleResponse,
  GrainSale,
  GrainSalesFilters,
  CreatePropertyRequest,
  CreatePropertyResponse,
  UpdatePropertyRequest,
  UpdatePropertyResponse,
  Property,
  RegisterPropertyPaymentRequest,
  RegisterPropertyPaymentResponse,
  PropertyPayment,
  PropertyPaymentsFilters,
  PaymentHistoryItem,
  PaymentHistoryFilters,
  DashboardResponse,
  HardwareProductFilters,
  GrainProductFilters,
  PropertyFilters,
  ReportFilters,
  SaleReportRow,
  SoldPropertyRow,
  PropertyPaymentRow,
  PendingAccountRow,
  InventoryRow,
  GrainSaleRow,
  HardwareSaleRow,
  ProfitReportData,
  DailySalesReport,
} from "../shared/types/api.types";

export const login = async (request: LoginRequest): Promise<LoginResponse> => {
  return apiClient.post<LoginResponse, LoginRequest>("/api/auth/login", request);
};

export const getHardwareProducts = async (
  filters?: HardwareProductFilters,
): Promise<HardwareProduct[]> => {
  return apiClient.get<HardwareProduct[]>("/api/hardware/products", {
    params: filters,
  });
};

export const createHardwareProduct = async (
  request: CreateHardwareProductRequest,
): Promise<CreateHardwareProductResponse> => {
  return apiClient.post<CreateHardwareProductResponse, CreateHardwareProductRequest>(
    "/api/hardware/products",
    request,
  );
};

export const updateHardwareProduct = async (
  id: string,
  request: UpdateHardwareProductRequest,
): Promise<UpdateHardwareProductResponse> => {
  return apiClient.put<UpdateHardwareProductResponse, UpdateHardwareProductRequest>(
    `/api/hardware/products/${id}`,
    request,
  );
};

export const deleteHardwareProduct = async (id: string): Promise<void> => {
  await apiClient.delete<void>(`/api/hardware/products/${id}`);
};

export const registerHardwareSale = async (
  request: RegisterHardwareSaleRequest,
): Promise<RegisterHardwareSaleResponse> => {
  return apiClient.post<RegisterHardwareSaleResponse, RegisterHardwareSaleRequest>(
    "/api/hardware/sales",
    request,
  );
};

export const registerHardwareInvoice = async (
  request: RegisterInvoiceRequest,
): Promise<RegisterInvoiceResponse> => {
  return apiClient.post<RegisterInvoiceResponse, RegisterInvoiceRequest>(
    "/api/hardware/sales/invoices",
    request,
  );
};

export const getHardwareSales = async (filters?: HardwareSalesFilters): Promise<HardwareSale[]> => {
  return apiClient.get<HardwareSale[]>("/api/hardware/sales", {
    params: filters,
  });
};

export const getGrainProducts = async (filters?: GrainProductFilters): Promise<GrainProduct[]> => {
  return apiClient.get<GrainProduct[]>("/api/grains/products", {
    params: filters,
  });
};

export const createGrainProduct = async (
  request: CreateGrainProductRequest,
): Promise<CreateGrainProductResponse> => {
  return apiClient.post<CreateGrainProductResponse, CreateGrainProductRequest>(
    "/api/grains/products",
    request,
  );
};

export const updateGrainProduct = async (
  id: string,
  request: UpdateGrainProductRequest,
): Promise<UpdateGrainProductResponse> => {
  return apiClient.put<UpdateGrainProductResponse, UpdateGrainProductRequest>(
    `/api/grains/products/${id}`,
    request,
  );
};

export const deleteGrainProduct = async (id: string): Promise<void> => {
  await apiClient.delete<void>(`/api/grains/products/${id}`);
};

export const registerGrainSale = async (
  request: RegisterGrainSaleRequest,
): Promise<RegisterGrainSaleResponse> => {
  return apiClient.post<RegisterGrainSaleResponse, RegisterGrainSaleRequest>(
    "/api/grains/sales",
    request,
  );
};

export const registerGrainInvoice = async (
  request: RegisterInvoiceRequest,
): Promise<RegisterInvoiceResponse> => {
  return apiClient.post<RegisterInvoiceResponse, RegisterInvoiceRequest>(
    "/api/grains/sales/invoices",
    request,
  );
};

export const getGrainSales = async (filters?: GrainSalesFilters): Promise<GrainSale[]> => {
  return apiClient.get<GrainSale[]>("/api/grains/sales", {
    params: filters,
  });
};

export const getProperties = async (filters?: PropertyFilters): Promise<Property[]> => {
  return apiClient.get<Property[]>("/api/properties", {
    params: filters,
  });
};

export const createProperty = async (
  request: CreatePropertyRequest,
): Promise<CreatePropertyResponse> => {
  return apiClient.post<CreatePropertyResponse, CreatePropertyRequest>("/api/properties", request);
};

export const updateProperty = async (
  id: string,
  request: UpdatePropertyRequest,
): Promise<UpdatePropertyResponse> => {
  return apiClient.put<UpdatePropertyResponse, UpdatePropertyRequest>(
    `/api/properties/${id}`,
    request,
  );
};

export const deleteProperty = async (id: string): Promise<void> => {
  await apiClient.delete<void>(`/api/properties/${id}`);
};

export const registerPropertyPayment = async (
  request: RegisterPropertyPaymentRequest,
): Promise<RegisterPropertyPaymentResponse> => {
  return apiClient.post<RegisterPropertyPaymentResponse, RegisterPropertyPaymentRequest>(
    "/api/properties/payments",
    request,
  );
};

export const getPropertyPayments = async (
  filters?: PropertyPaymentsFilters,
): Promise<PropertyPayment[]> => {
  return apiClient.get<PropertyPayment[]>("/api/properties/payments", {
    params: filters,
  });
};

export const deletePropertyPayment = async (id: string): Promise<void> => {
  await apiClient.delete<void>(`/api/properties/payments/${id}`);
};

export const getPaymentHistory = async (
  filters?: PaymentHistoryFilters,
): Promise<PaymentHistoryItem[]> => {
  return apiClient.get<PaymentHistoryItem[]>("/api/history/payments", {
    params: filters,
  });
};

export type DashboardQuery = {
  period?: "month" | "year";
  salesPeriod?: "day" | "week" | "month" | "custom";
  date?: string;
  from?: string;
  to?: string;
};

export const getDashboard = async (query: DashboardQuery = {}): Promise<DashboardResponse> => {
  return apiClient.get<DashboardResponse>("/api/dashboard", {
    params: { period: "month", salesPeriod: "week", ...query },
  });
};

export const getSalesReport = async (filters?: ReportFilters): Promise<SaleReportRow[]> => {
  return apiClient.get<SaleReportRow[]>("/api/reports/sales", { params: filters });
};

export const getSoldPropertiesReport = async (
  filters?: ReportFilters,
): Promise<SoldPropertyRow[]> => {
  return apiClient.get<SoldPropertyRow[]>("/api/reports/sold-properties", { params: filters });
};

export const getPropertyPaymentsReport = async (
  filters?: ReportFilters,
): Promise<PropertyPaymentRow[]> => {
  return apiClient.get<PropertyPaymentRow[]>("/api/reports/property-payments", {
    params: filters,
  });
};

export const getPendingAccountsReport = async (
  filters?: ReportFilters,
): Promise<PendingAccountRow[]> => {
  return apiClient.get<PendingAccountRow[]>("/api/reports/pending-accounts", { params: filters });
};

export const getInventoryReport = async (): Promise<InventoryRow[]> => {
  return apiClient.get<InventoryRow[]>("/api/reports/inventory");
};

export const getGrainSalesReport = async (filters?: ReportFilters): Promise<GrainSaleRow[]> => {
  return apiClient.get<GrainSaleRow[]>("/api/reports/grain-sales", { params: filters });
};

export const getHardwareSalesReport = async (
  filters?: ReportFilters,
): Promise<HardwareSaleRow[]> => {
  return apiClient.get<HardwareSaleRow[]>("/api/reports/hardware-sales", { params: filters });
};

export const getProfitReport = async (filters?: ReportFilters): Promise<ProfitReportData> => {
  return apiClient.get<ProfitReportData>("/api/reports/profit", { params: filters });
};

export const getDailySales = async (
  module: "hardware" | "grains" | "property",
  date?: string,
): Promise<DailySalesReport> => {
  return apiClient.get<DailySalesReport>("/api/reports/daily-sales", {
    params: { module, ...(date ? { date } : {}) },
  });
};
