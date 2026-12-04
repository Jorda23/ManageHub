export type LoginRequest = {
  username: string;
  password: string;
};

export type LoginResponse = {
  userId: string;
  username: string;
  token: string;
  roles?: string[];
  role?: string;
};

export type Currency = "USD" | "NIO";

export type DailySalesTransaction = {
  id?: string;
  invoiceNumber?: string;
  productName?: string;
  customerName?: string;
  quantity?: number;
  total?: number;
  amount?: number;
  currency?: Currency;
  paymentMethod?: string;
  createdAt?: string;
  [key: string]: unknown;
};

export type DailySalesReport = {
  date?: string;
  module?: string;
  totalUsd: number;
  totalNio: number;
  transactions: DailySalesTransaction[];
};

export type CreateHardwareProductRequest = {
  name: string;
  detail: string;
  category: string;
  initialStock: number;
  minimumStock: number;
  unitPrice: number;
  currency: Currency;
  inventoryStatus: string;
  imageUrl?: string | null;
};

export type CreateHardwareProductResponse = {
  id: string;
  code: string;
  name: string;
};

export type UpdateHardwareProductRequest = {
  name: string;
  detail: string;
  category: string;
  stock: number;
  minimumStock: number;
  unitPrice: number;
  currency: Currency;
  imageUrl?: string | null;
};

export type UpdateHardwareProductResponse = {
  id: string;
  code: string;
  name: string;
};

export type HardwareProduct = {
  id: string;
  code: string;
  name: string;
  detail: string;
  category: string;
  currentStock: number;
  initialStock: number;
  minimumStock: number;
  unitPrice: number;
  currency: Currency;
  inventoryStatus: string;
  imageUrl?: string | null;
};

export type RegisterHardwareSaleRequest = {
  productId: string;
  quantity: number;
  paymentMethod: string;
};

export type RegisterHardwareSaleResponse = {
  id: string;
  productId: string;
  productName: string;
  quantity: number;
  unitPrice: number;
  total: number;
  remainingStock: number;
  paymentMethod: string;
  currency: Currency;
  createdAt: string;
};

export type RegisterInvoiceRequest = {
  items: Array<{ productId: string; quantity: number }>;
  paymentMethod: string;
  currency: Currency;
};

export type RegisterInvoiceItemResponse = {
  productId: string;
  productName: string;
  productCode?: string;
  unit?: string;
  quantity: number;
  unitPrice: number;
  total: number;
  currency: Currency;
};

export type RegisterInvoiceResponse = {
  id: string;
  invoiceNumber: string;
  items: RegisterInvoiceItemResponse[];
  total: number;
  currency: Currency;
  paymentMethod: string;
  createdAt: string;
};

export type HardwareSale = {
  id: string;
  productId: string;
  productName: string;
  quantity: number;
  unitPrice: number;
  total: number;
  paymentMethod: string;
  currency: Currency;
  createdAt: string;
};

export type HardwareProductFilters = {
  search?: string;
  limit?: number;
  page?: number;
};

export type HardwareSalesFilters = {
  search?: string;
  from?: string;
  to?: string;
  paymentMethod?: string;
  currency?: Currency;
};

export type CreateGrainProductRequest = {
  name: string;
  unit: string;
  location: string;
  initialStock: number;
  minimumStock: number;
  unitPrice: number;
  currency: Currency;
  imageUrl?: string | null;
};

export type CreateGrainProductResponse = {
  id: string;
  code: string;
  name: string;
};

export type UpdateGrainProductRequest = {
  name: string;
  unit: string;
  location: string;
  stock: number;
  minimumStock: number;
  unitPrice: number;
  currency: Currency;
  imageUrl?: string | null;
};

export type UpdateGrainProductResponse = {
  id: string;
  code: string;
  name: string;
};

export type GrainProduct = {
  id: string;
  code: string;
  name: string;
  unit: string;
  location: string;
  currentStock: number;
  initialStock: number;
  minimumStock: number;
  unitPrice: number;
  currency: Currency;
  inventoryStatus: string;
  imageUrl?: string | null;
};

export type RegisterGrainSaleRequest = {
  productId: string;
  quantity: number;
  paymentMethod: string;
};

export type RegisterGrainSaleResponse = {
  id: string;
  productId: string;
  productName: string;
  unit: string;
  quantity: number;
  unitPrice: number;
  total: number;
  remainingStock: number;
  paymentMethod: string;
  currency: Currency;
  createdAt: string;
};

export type GrainSale = {
  id: string;
  productId: string;
  productName: string;
  unit: string;
  quantity: number;
  unitPrice: number;
  total: number;
  paymentMethod: string;
  currency: Currency;
  createdAt: string;
};

export type GrainProductFilters = {
  search?: string;
  limit?: number;
  page?: number;
};

export type GrainSalesFilters = {
  search?: string;
  from?: string;
  to?: string;
  paymentMethod?: string;
  currency?: Currency;
};

export type CreatePropertyRequest = {
  name: string;
  projectName: string;
  measure: string;
  location: string;
  ownerName: string;
  Phone?: string | null;
  Email?: string | null;
  phone?: string | null;
  email?: string | null;
  totalPrice: number;
  initialPayment: number;
  currency: Currency;
  paymentDayOfMonth?: number | null;
  imageUrl?: string | null;
  IdentificationImageUrl?: string | null;
  IdentificationNumber: string;
};

export type CreatePropertyResponse = {
  id: string;
  code: string;
  name: string;
};

export type UpdatePropertyRequest = {
  name: string;
  projectName: string;
  measure: string;
  location: string;
  ownerName: string;
  Phone?: string | null;
  Email?: string | null;
  identificationNumber: string;
  paymentDayOfMonth?: number | null;
  imageUrl?: string | null;
  identificationImageUrl?: string | null;
};

export type UpdatePropertyResponse = {
  id: string;
  code: string;
  name: string;
};

export type Property = {
  id: string;
  code: string;
  name: string;
  projectName: string;
  measure: string;
  location: string;
  ownerName: string;
  Phone?: string | null;
  Email?: string | null;
  phone?: string | null;
  email?: string | null;
  totalPrice: number;
  currency?: Currency;
  amountPaid: number;
  lastPaymentAmount?: number | null;
  pendingBalance: number;
  paymentDayOfMonth?: number | null;
  status: string;
  imageUrl?: string | null;
  IdentificationImageUrl?: string | null;
  IdentificationNumber?: string;
  identificationImageUrl?: string | null;
  identificationNumber?: string;
};

export type RegisterPropertyPaymentRequest = {
  propertyId: string;
  amount: number;
  paymentMethod: string;
  currency: Currency;
  note?: string | null;
};

export type RegisterPropertyPaymentResponse = {
  id: string;
  propertyId: string;
  propertyName: string;
  ownerName: string;
  amount: number;
  amountPaid: number;
  pendingBalance: number;
  status: string;
  paymentMethod: string;
  currency: Currency;
  note?: string | null;
  createdAt: string;
};

export type PropertyPayment = {
  id: string;
  propertyId: string;
  propertyName: string;
  ownerName: string;
  amount: number;
  paymentMethod: string;
  currency: Currency;
  note?: string | null;
  createdAt: string;
};

export type PropertyPaymentsFilters = {
  search?: string;
  from?: string;
  to?: string;
  paymentMethod?: string;
  currency?: Currency;
};

export type PropertyFilters = {
  search?: string;
  limit?: number;
  page?: number;
  alphabetical?: boolean;
  numeric?: boolean;
};

export type DashboardSummary = {
  salesToday: number;
  monthlyIncome: number;
  accountsReceivable: number;
  openAccounts: number;
  alertsCount: number;
  salesVsYesterdayPercent: number;
  monthlyVsPreviousMonthPercent: number;
};

export type DashboardRecentActivity = {
  type: string;
  title: string;
  subtitle: string;
  amount: number;
  createdAt: string;
};

export type DashboardCashFlowDay = {
  date: string;
  hardware: number;
  grains: number;
  properties: number;
  total: number;
};

export type DashboardSalesPeriod = "day" | "week" | "month" | "custom";

export type DashboardSalesChart = {
  period: DashboardSalesPeriod;
  from: string;
  to: string;
  currency: "NIO";
  series: Array<{
    bucket: string;
    label: string;
    grains: number;
    hardware: number;
    properties: number;
    total: number;
  }>;
};

export type DashboardAlert = {
  group: string;
  code: string;
  title: string;
  message: string;
  severity: string;
  imageUrl: string | null;
};

export type DashboardCategoryKey = "grains" | "hardware" | "properties";

export type DashboardCategory = {
  category: DashboardCategoryKey;
  totalValue: number;
  periodSales: number;
  inventoryCount: number;
  inventoryUnit: "products" | "assets";
};

export type DashboardResponse = {
  summary: DashboardSummary;
  recentActivity: DashboardRecentActivity[];
  cashFlow7Days: DashboardCashFlowDay[];
  alerts: DashboardAlert[];
  categoryPeriod?: "month" | "year";
  categories?: DashboardCategory[];
  salesChart?: DashboardSalesChart;
};

export type PaymentHistoryType = "Hardware" | "Grains" | "Property";

export type PaymentHistoryItem = {
  type: PaymentHistoryType;
  id: string;
  name: string;
  detail: string | null;
  amount: number;
  paymentMethod: string;
  currency: Currency;
  createdAt: string;
};

export type PaymentHistoryFilters = {
  type?: "hardware" | "grains" | "property" | "all";
  search?: string;
  from?: string;
  to?: string;
  paymentMethod?: string;
  currency?: Currency;
  page?: number;
  limit?: number;
};

export type BackupModuleName = "hardware" | "grains" | "property";

export type BackupExportPayload = {
  exportedAt: string;
  application: string;
  version: string;
  modules: Partial<Record<BackupModuleName, unknown[]>>;
};

export type SystemInfo = {
  application: string;
  version: string;
  databaseConnected: boolean;
  modules: string[];
};

export type ReportFilters = {
  from?: string;
  to?: string;
};

export type ReportStatus = "Pagado" | "Pendiente" | "Atrasado" | "Al día" | "Vendido a crédito";

export type ReportModule = "hardware" | "grains" | "property";

export type SaleReportRow = {
  id: string;
  date: string;
  customer: string;
  items: string;
  total: number;
  currency: Currency;
  paymentMethod: string;
  status: ReportStatus;
  module: ReportModule;
};

export type SoldPropertyRow = {
  id: string;
  date: string | null;
  property: string;
  customer: string;
  price: number;
  currency: Currency;
  status: ReportStatus;
};

export type PropertyPaymentRow = {
  id: string;
  date: string;
  customer: string;
  property: string;
  amount: number;
  currency: Currency;
  paymentMethod: string;
};

export type PendingAccountRow = {
  id: string;
  customer: string;
  property: string;
  pendingBalance: number;
  currency: Currency;
  paymentDayOfMonth: number | null;
  status: ReportStatus;
};

export type InventoryRow = {
  id: string;
  product: string;
  category: string;
  quantity: number;
  unit: string;
  price: number;
  currency: Currency;
  totalValue: number;
};

export type GrainSaleRow = {
  id: string;
  date: string;
  product: string;
  unit: string;
  quantity: number;
  unitPrice: number;
  total: number;
  currency: Currency;
  paymentMethod: string;
};

export type HardwareSaleRow = {
  id: string;
  date: string;
  product: string;
  quantity: number;
  unitPrice: number;
  total: number;
  currency: Currency;
  paymentMethod: string;
};

export type ProfitModuleRow = {
  id: ReportModule;
  module: string;
  income: number;
  count: number;
  currency: Currency;
};

export type ProfitReportData = {
  modules: ProfitModuleRow[];
  costsAvailable: false;
};
