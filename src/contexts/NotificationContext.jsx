import React, { createContext, useContext, useState, useEffect, useCallback } from 'react'
import { useAuth } from './AuthContext'
import { bargainsDatabase, resolveCatalogSupplierId, reviewsDatabase, deliveriesDatabase } from '../data/userDatabase'
import realTimeSync from '../utils/realTimeSync'

const NotificationContext = createContext()

export const useNotifications = () => {
  const context = useContext(NotificationContext)
  if (!context) {
    throw new Error('useNotifications must be used within a NotificationProvider')
  }
  return context
}

export const NotificationProvider = ({ children }) => {
  const { user } = useAuth()
  const [bargainNotifications, setBargainNotifications] = useState(0)
  const [reviewNotifications, setReviewNotifications] = useState(0)
  const [deliveryNotifications, setDeliveryNotifications] = useState(0)

  const isSupplier = user?.type === 'supplier' || user?.userType === 'supplier'
  const supplierId = isSupplier ? resolveCatalogSupplierId(user) : null

  const getSeenStorageKey = (type) => `vendorMitraSupplierSeen_${type}_${supplierId}`

  const readSeenTimestamp = (type) => {
    if (!supplierId) return 0
    const raw = localStorage.getItem(getSeenStorageKey(type))
    return raw ? Number(raw) || 0 : 0
  }

  const writeSeenTimestamp = (type) => {
    if (!supplierId) return
    localStorage.setItem(getSeenStorageKey(type), String(Date.now()))
  }

  // Calculate unread bargain notifications
  const calculateBargainNotifications = () => {
    if (!user || !user.id) return 0
    
    console.log('Calculating bargain notifications for user:', user.id, 'type:', user.type || user.userType)
    
    let count = 0
    
    if (user.type === 'supplier' || user.userType === 'supplier') {
      // Suppliers: actionable when vendor messaged last, or vendor accepted and supplier needs to finalize
      const catalogSid = resolveCatalogSupplierId(user)
      const supplierBargains = bargainsDatabase.getBargainsBySupplier(catalogSid)
      const actionable = supplierBargains.filter(b => {
        const lastMsg = b.messages?.[b.messages.length - 1]
        const lastFromVendor = lastMsg?.sender === 'vendor'
        const waitingDealDone = b.status === 'accepted' && b.acceptedBy === 'vendor' && !b.supplierDealDone
        const pendingWithMessage = b.status === 'pending' && lastFromVendor
        return pendingWithMessage || waitingDealDone
      })
      count = actionable.length
    } else {
      // Vendors: actionable when supplier messaged last, or supplier accepted and vendor needs to finalize
      const vendorBargains = bargainsDatabase.getBargainsByVendor(user.id)
      const actionable = vendorBargains.filter(b => {
        const lastMsg = b.messages?.[b.messages.length - 1]
        const lastFromSupplier = lastMsg?.sender === 'supplier'
        const waitingDealDone = b.status === 'accepted' && b.acceptedBy === 'supplier' && !b.vendorDealDone
        const pendingWithMessage = b.status === 'pending' && lastFromSupplier
        return pendingWithMessage || waitingDealDone
      })
      count = actionable.length
    }
    
    return count
  }

  const calculateReviewNotifications = () => {
    if (!supplierId) return 0
    const seenAt = readSeenTimestamp('reviews')
    return reviewsDatabase
      .getReviewsBySupplier(supplierId)
      .filter((review) => Number(review.id || 0) > seenAt)
      .length
  }

  const calculateDeliveryNotifications = () => {
    if (!supplierId) return 0
    const seenAt = readSeenTimestamp('deliveries')
    return deliveriesDatabase
      .getDeliveriesBySupplier(supplierId)
      .filter((delivery) => Number(delivery.id || 0) > seenAt)
      .length
  }

  const refreshNotificationCounts = useCallback(() => {
    setBargainNotifications(calculateBargainNotifications())
    if (isSupplier) {
      setReviewNotifications(calculateReviewNotifications())
      setDeliveryNotifications(calculateDeliveryNotifications())
    } else {
      setReviewNotifications(0)
      setDeliveryNotifications(0)
    }
  }, [isSupplier, supplierId, user])

  // Update notifications when user changes or bargains update
  useEffect(() => {
    if (user && user.id) {
      // Initial calculation
      refreshNotificationCounts()

      const unsubscribeBargain = realTimeSync.subscribe('bargain_update', (data) => {
        // Update if the bargain involves this user
        if (data && data.bargain) {
          const catalogSid = resolveCatalogSupplierId(user)
          const isRelevant =
            (user.type === 'supplier' || user.userType === 'supplier')
              ? Number(data.bargain.supplierId) === Number(catalogSid)
              : Number(data.bargain.vendorId) === Number(user.id)
          
          if (isRelevant) {
            refreshNotificationCounts()
          }
        }
      })

      const unsubscribeReview = realTimeSync.subscribe('review_update', (data) => {
        if (isSupplier && data && Number(data.supplierId) === Number(supplierId)) {
          refreshNotificationCounts()
        }
      })

      const unsubscribeDelivery = realTimeSync.subscribe('delivery_update', (data) => {
        if (isSupplier && data?.delivery && Number(data.delivery.supplierId) === Number(supplierId)) {
          refreshNotificationCounts()
        }
      })

      return () => {
        unsubscribeBargain()
        unsubscribeReview()
        unsubscribeDelivery()
      }
    } else {
      setBargainNotifications(0)
      setReviewNotifications(0)
      setDeliveryNotifications(0)
    }
  }, [user, isSupplier, supplierId, refreshNotificationCounts])

  const value = {
    bargainNotifications,
    reviewNotifications,
    deliveryNotifications,
    totalSupplierNotifications: bargainNotifications + reviewNotifications + deliveryNotifications,
    refreshNotifications: () => {
      refreshNotificationCounts()
    },
    markReviewsAsSeen: () => {
      if (!isSupplier) return
      writeSeenTimestamp('reviews')
      setReviewNotifications(0)
    },
    markDeliveriesAsSeen: () => {
      if (!isSupplier) return
      writeSeenTimestamp('deliveries')
      setDeliveryNotifications(0)
    }
  }

  return (
    <NotificationContext.Provider value={value}>
      {children}
    </NotificationContext.Provider>
  )
}

export default NotificationContext
