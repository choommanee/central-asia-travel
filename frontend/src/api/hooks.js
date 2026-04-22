import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import api from './client'

// ─── Public ───
export const useListings = (params) => useQuery({
  queryKey: ['listings', params],
  queryFn: () => api.get('/listings', { params }).then(r => r.data),
})

export const useListing = (slug) => useQuery({
  queryKey: ['listing', slug],
  queryFn: () => api.get(`/listings/${slug}`).then(r => r.data),
  enabled: !!slug,
})

export const useDestinations = () => useQuery({
  queryKey: ['destinations'],
  queryFn: () => api.get('/destinations').then(r => r.data),
})

// ─── Auth ───
export const useLogin = () => {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: (data) => api.post('/auth/login', data).then(r => r.data),
    onSuccess: (data) => {
      localStorage.setItem('access_token', data.access_token)
      localStorage.setItem('refresh_token', data.refresh_token)
      qc.invalidateQueries(['me'])
    },
  })
}

export const useRegister = () => useMutation({
  mutationFn: (data) => api.post('/auth/register', data).then(r => r.data),
})

// ─── Bookings ───
export const useCreateBooking = () => {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: (data) => api.post('/bookings', data).then(r => r.data),
    onSuccess: () => qc.invalidateQueries(['myBookings']),
  })
}

export const useMyBookings = () => useQuery({
  queryKey: ['myBookings'],
  queryFn: () => api.get('/bookings/me').then(r => r.data),
})

export const useCancelBooking = () => {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: (id) => api.put(`/bookings/${id}/cancel`).then(r => r.data),
    onSuccess: () => qc.invalidateQueries(['myBookings']),
  })
}

// ─── Admin - Deals ───
export const useAdminDeals = (params) => useQuery({
  queryKey: ['admin-deals', params],
  queryFn: () => api.get('/admin/deals', { params }).then(r => r.data),
})

export const useCreateDeal = () => {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: (data) => api.post('/admin/deals', data).then(r => r.data),
    onSuccess: () => qc.invalidateQueries(['admin-deals', 'admin-analytics']),
  })
}

export const useUpdateDeal = () => {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: ({ id, ...data }) => api.put(`/admin/deals/${id}`, data).then(r => r.data),
    onSuccess: () => qc.invalidateQueries(['admin-deals', 'admin-analytics']),
  })
}

// ─── Admin - Emails ───
export const useAdminEmails = () => useQuery({
  queryKey: ['admin-emails'],
  queryFn: () => api.get('/admin/emails').then(r => r.data),
})

export const useApproveEmail = () => {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: (id) => api.post(`/admin/emails/${id}/approve`).then(r => r.data),
    onSuccess: () => qc.invalidateQueries(['admin-emails']),
  })
}

export const useSendEmail = () => {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: (id) => api.post(`/admin/emails/${id}/send`).then(r => r.data),
    onSuccess: () => qc.invalidateQueries(['admin-emails']),
  })
}

// ─── Admin - Listings ───
export const useAdminListings = (params) => useQuery({
  queryKey: ['admin-listings', params],
  queryFn: () => api.get('/admin/listings', { params }).then(r => r.data),
})

export const useCreateListing = () => {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: (data) => api.post('/admin/listings', data).then(r => r.data),
    onSuccess: () => qc.invalidateQueries(['admin-listings', 'listings']),
  })
}

export const useUpdateListing = () => {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: ({ id, ...data }) => api.put(`/admin/listings/${id}`, data).then(r => r.data),
    onSuccess: () => qc.invalidateQueries(['admin-listings', 'listings']),
  })
}

export const useDeleteListing = () => {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: (id) => api.delete(`/admin/listings/${id}`).then(r => r.data),
    onSuccess: () => qc.invalidateQueries(['admin-listings', 'listings']),
  })
}

// ─── Admin - Suppliers ───
export const useAdminSuppliers = () => useQuery({
  queryKey: ['admin-suppliers'],
  queryFn: () => api.get('/admin/suppliers').then(r => r.data),
})

export const useCreateSupplier = () => {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: (data) => api.post('/admin/suppliers', data).then(r => r.data),
    onSuccess: () => qc.invalidateQueries(['admin-suppliers']),
  })
}

export const useUpdateSupplier = () => {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: ({ id, ...data }) => api.put(`/admin/suppliers/${id}`, data).then(r => r.data),
    onSuccess: () => qc.invalidateQueries(['admin-suppliers']),
  })
}

export const useDeleteSupplier = () => {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: (id) => api.delete(`/admin/suppliers/${id}`).then(r => r.data),
    onSuccess: () => qc.invalidateQueries(['admin-suppliers']),
  })
}

// ─── Admin - Bookings ───
export const useAdminBookings = () => useQuery({
  queryKey: ['admin-bookings'],
  queryFn: () => api.get('/admin/bookings').then(r => r.data),
})

export const useUpdateBookingStatus = () => {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: ({ id, status }) => api.put(`/admin/bookings/${id}`, { status }).then(r => r.data),
    onSuccess: () => qc.invalidateQueries(['admin-bookings']),
  })
}

// ─── Admin - Analytics ───
export const useAnalytics = () => useQuery({
  queryKey: ['admin-analytics'],
  queryFn: () => api.get('/admin/analytics').then(r => r.data),
})

// ─── Admin - Revenue ───
export const useRevenue = () => useQuery({
  queryKey: ['admin-revenue'],
  queryFn: () => api.get('/admin/payments/revenue').then(r => r.data),
})

export const useDealEconomics = () => useQuery({
  queryKey: ['deal-economics'],
  queryFn: () => api.get('/admin/payments/deals/economics').then(r => r.data),
})

export const usePendingPayouts = () => useQuery({
  queryKey: ['pending-payouts'],
  queryFn: () => api.get('/admin/payments/payouts/pending').then(r => r.data),
})

// ─── Admin - AI Actions ───
export const useScanDeals = () => {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: () => api.post('/admin/ai/scan-deals').then(r => r.data),
    onSuccess: () => qc.invalidateQueries(['admin-deals', 'admin-analytics']),
  })
}

export const useProcessDeal = () => {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: (dealId) => api.post(`/admin/ai/process-deal/${dealId}`).then(r => r.data),
    onSuccess: () => qc.invalidateQueries(['admin-deals', 'admin-emails']),
  })
}

export const useGenerateListing = () => {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: (dealId) => api.post(`/admin/ai/generate-listing/${dealId}`).then(r => r.data),
    onSuccess: () => qc.invalidateQueries(['admin-deals', 'admin-listings', 'listings']),
  })
}
