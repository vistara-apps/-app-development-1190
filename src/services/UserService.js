// User management service for SwiftRate
export class UserService {
  static storageKey = 'swiftrate_user'
  
  static createUser(email, planTier = 'free') {
    const userId = this.generateUserId()
    const apiKey = this.generateApiKey()
    
    const user = {
      userId,
      email,
      apiKey,
      planTier,
      requestLimit: this.getRequestLimit(planTier),
      requestCount: 0,
      lastRequestTimestamp: null,
      createdAt: new Date().toISOString()
    }
    
    localStorage.setItem(this.storageKey, JSON.stringify(user))
    return user
  }
  
  static getCurrentUser() {
    const userData = localStorage.getItem(this.storageKey)
    return userData ? JSON.parse(userData) : null
  }
  
  static updateUser(userId, updates) {
    const user = this.getCurrentUser()
    if (user && user.userId === userId) {
      const updatedUser = { ...user, ...updates }
      localStorage.setItem(this.storageKey, JSON.stringify(updatedUser))
      return updatedUser
    }
    return null
  }
  
  static logout() {
    localStorage.removeItem(this.storageKey)
  }
  
  static checkRateLimit(userId, requestCount = 1) {
    const user = this.getCurrentUser()
    if (!user || user.userId !== userId) {
      return false
    }
    
    // Reset request count if it's a new month
    const now = new Date()
    const lastRequest = user.lastRequestTimestamp ? new Date(user.lastRequestTimestamp) : null
    
    if (!lastRequest || 
        lastRequest.getMonth() !== now.getMonth() || 
        lastRequest.getFullYear() !== now.getFullYear()) {
      user.requestCount = 0
    }
    
    return (user.requestCount + requestCount) <= user.requestLimit
  }
  
  static incrementRequestCount(userId, count = 1) {
    const user = this.getCurrentUser()
    if (user && user.userId === userId) {
      const now = new Date()
      const lastRequest = user.lastRequestTimestamp ? new Date(user.lastRequestTimestamp) : null
      
      // Reset count if it's a new month
      if (!lastRequest || 
          lastRequest.getMonth() !== now.getMonth() || 
          lastRequest.getFullYear() !== now.getFullYear()) {
        user.requestCount = 0
      }
      
      user.requestCount += count
      user.lastRequestTimestamp = now.toISOString()
      
      localStorage.setItem(this.storageKey, JSON.stringify(user))
      return user
    }
    return null
  }
  
  static getRequestLimit(planTier) {
    const limits = {
      free: 100,
      pro: 10000,
      enterprise: 999999
    }
    return limits[planTier] || limits.free
  }
  
  static generateUserId() {
    return 'user_' + Math.random().toString(36).substr(2, 9) + Date.now().toString(36)
  }
  
  static generateApiKey() {
    return 'sr_' + Math.random().toString(36).substr(2, 15) + Math.random().toString(36).substr(2, 15)
  }
  
  static validateApiKey(apiKey) {
    const user = this.getCurrentUser()
    return user && user.apiKey === apiKey
  }
}