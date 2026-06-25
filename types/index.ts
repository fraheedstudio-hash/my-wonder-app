// ── User Types ───────────────────────────────────────────
export type UserRole = 'photographer' | 'designer' | 'client'

export interface User {
  id: string
  name: string
  email: string
  avatar?: string
  role: UserRole
  city?: string
  country?: string
  rating?: number
  reviewCount?: number
  clientCount?: number
  experienceYears?: number
  bio?: string
  categories?: string[]
  startingPrice?: number
  currency?: string
  isFeatured?: boolean
  plan?: SubscriptionPlan
  createdAt: Date
}

// ── Project / File Types ─────────────────────────────────
export type ProjectStatus =
  | 'draft'
  | 'awaiting_review'
  | 'revision_requested'
  | 'awaiting_payment'
  | 'paid'
  | 'completed'
  | 'disputed'

export interface WonderFile {
  id: string
  name: string
  size: number
  type: string
  url: string             // full quality (server-only)
  previewUrl?: string     // watermarked preview
  uploadedAt: Date
  isLocked: boolean       // true until payment
}

export interface Comment {
  id: string
  authorId: string
  authorName: string
  authorAvatar?: string
  text: string
  createdAt: Date
  fileId?: string         // comment on specific file
}

export interface Revision {
  id: string
  note: string
  requestedAt: Date
  resolvedAt?: Date
}

export interface Project {
  id: string
  title: string
  status: ProjectStatus
  providerId: string      // photographer / designer
  clientId: string
  files: WonderFile[]
  comments: Comment[]
  revisions: Revision[]
  amount: number
  currency: string
  escrowId?: string       // Stripe PaymentIntent
  shareToken: string      // unique link for client
  rating?: number
  review?: string
  createdAt: Date
  updatedAt: Date
  paidAt?: Date
  deliveredAt?: Date
}

// ── Subscription ─────────────────────────────────────────
export type SubscriptionPlan = 'free' | 'pro' | 'agency'

export interface PlanFeatures {
  name: string
  nameAr: string
  price: number
  projectsPerMonth: number | 'unlimited'
  storageGB: number
  escrow: boolean
  internationalPayments: boolean
  featuredListing: boolean
  teamMembers: number
  analytics: boolean
  prioritySupport: boolean
  autoInvoice: boolean
}

export const PLANS: Record<SubscriptionPlan, PlanFeatures> = {
  free: {
    name: 'Free',
    nameAr: 'مجاني',
    price: 0,
    projectsPerMonth: 3,
    storageGB: 0.5,
    escrow: false,
    internationalPayments: false,
    featuredListing: false,
    teamMembers: 1,
    analytics: false,
    prioritySupport: false,
    autoInvoice: false,
  },
  pro: {
    name: 'Pro',
    nameAr: 'احترافي',
    price: 19,
    projectsPerMonth: 'unlimited',
    storageGB: 50,
    escrow: true,
    internationalPayments: true,
    featuredListing: false,
    teamMembers: 1,
    analytics: false,
    prioritySupport: false,
    autoInvoice: true,
  },
  agency: {
    name: 'Agency',
    nameAr: 'وكالة',
    price: 49,
    projectsPerMonth: 'unlimited',
    storageGB: 500,
    escrow: true,
    internationalPayments: true,
    featuredListing: true,
    teamMembers: 10,
    analytics: true,
    prioritySupport: true,
    autoInvoice: true,
  },
}

// ── Review / Rating ──────────────────────────────────────
export interface Review {
  id: string
  projectId: string
  clientId: string
  clientName: string
  clientAvatar?: string
  providerId: string
  stars: number
  comment?: string
  createdAt: Date
}

// ── Helpers ──────────────────────────────────────────────
export function formatFileSize(bytes: number): string {
  if (bytes < 1024)        return `${bytes} B`
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`
  if (bytes < 1024 ** 3)   return `${(bytes / 1024 / 1024).toFixed(1)} MB`
  return `${(bytes / 1024 / 1024 / 1024).toFixed(2)} GB`
}

export function statusLabel(status: ProjectStatus): { ar: string; color: string } {
  const map: Record<ProjectStatus, { ar: string; color: string }> = {
    draft:              { ar: 'مسودة',           color: 'var(--mut)'   },
    awaiting_review:    { ar: 'بانتظار المراجعة', color: 'var(--teal-l)' },
    revision_requested: { ar: 'طُلب تعديل',       color: 'var(--orange)' },
    awaiting_payment:   { ar: 'بانتظار الدفع',    color: 'var(--orange)' },
    paid:               { ar: 'تم الدفع',          color: 'var(--green)'  },
    completed:          { ar: 'مكتمل',             color: 'var(--green)'  },
    disputed:           { ar: 'متنازع عليه',       color: 'var(--red)'   },
  }
  return map[status]
}
