/**
 * Mock auth + device binding. "Users" persisted in localStorage under ACADEMY_USERS_KEY.
 * Each registered user stores registeredDeviceId — login only allowed when it matches
 * the current browser fingerprint (see useFingerprint).
 */

const USERS_KEY = 'academy-users'

function readUsers() {
  try {
    const raw = localStorage.getItem(USERS_KEY)
    if (!raw) return []
    const parsed = JSON.parse(raw)
    return Array.isArray(parsed) ? parsed : []
  } catch {
    return []
  }
}

function writeUsers(users) {
  localStorage.setItem(USERS_KEY, JSON.stringify(users))
}

function updateUserDevice(userId, deviceId) {
  const users = readUsers()
  const i = users.findIndex((u) => u.id === userId)
  if (i === -1) return
  users[i] = { ...users[i], registeredDeviceId: deviceId }
  writeUsers(users)
}

/** One-time demo accounts so admin/student flows work out of the box. */
export function ensureSeedUsers() {
  if (readUsers().length > 0) return
  const seed = [
    {
      id: 'seed-admin',
      email: 'admin@academy.com',
      password: 'admin123',
      name: 'Academy Admin',
      role: 'admin',
      registeredDeviceId: null,
    },
    
    {
      id: 'seed-student',
      email: 'student@academy.com',
      password: 'student123',
      name: 'Demo Student',
      role: 'student',
      registeredDeviceId: null,
    },
    
       {
      id: 'seed-student',
      email: 'student1@academy.com',
      password: 'student1234',
      name: 'Demoo Student',
      role: 'student',
      registeredDeviceId: null,
    },
  ]
  writeUsers(seed)
}

/**
 * Register a new user. Stores deviceId as the single allowed device for future logins.
 */
export function registerUser({ email, password, deviceId, name }) {
  const users = readUsers()
  const exists = users.some((u) => u.email.toLowerCase() === email.toLowerCase())
  if (exists) {
    return { ok: false, error: 'An account with this email already exists.' }
  }
  const user = {
    id: crypto.randomUUID(),
    email: email.trim().toLowerCase(),
    password,
    name: name?.trim() || email.split('@')[0],
    role: email.toLowerCase() === 'admin@academy.com' ? 'admin' : 'student',
    registeredDeviceId: deviceId,
  }
  users.push(user)
  writeUsers(users)
  return { ok: true, user: sanitizeUser(user) }
}

export function updateUserProfile(updatedUser) {
  const users = readUsers()
  const email = updatedUser.email?.trim().toLowerCase() || ''
  if (!email) {
    return { ok: false, error: 'Email is required.' }
  }

  const existingIndex = users.findIndex(
    (u) => u.id === updatedUser.id || u.email.toLowerCase() === email,
  )

  const conflictIndex = users.findIndex(
    (u, index) => u.email.toLowerCase() === email && index !== existingIndex,
  )
  if (conflictIndex !== -1) {
    return { ok: false, error: 'Another account already uses this email.' }
  }

  const sanitized = {
    ...updatedUser,
    email,
    name: updatedUser.name?.trim() || email.split('@')[0],
    role: updatedUser.role || 'student',
  }

  if (existingIndex !== -1) {
    users[existingIndex] = {
      ...users[existingIndex],
      ...sanitized,
    }
  } else {
    users.push({
      id: sanitized.id || crypto.randomUUID(),
      email: sanitized.email,
      name: sanitized.name,
      role: sanitized.role,
      password: '',
      registeredDeviceId: null,
    })
  }

  writeUsers(users)
  return { ok: true, user: sanitizeUser(sanitized) }
}

/** Strip password from user object for client state. */
export function sanitizeUser(user) {
  if (!user) return null
  const { password: _p, ...rest } = user
  return rest
}

/**
 * Login: password must match AND current deviceId must match registeredDeviceId.
 * Admin accounts skip device binding for demo flexibility.
 */
export function loginUser({ email, password, deviceId }) {
  const users = readUsers()
  const user = users.find((u) => u.email.toLowerCase() === email.trim().toLowerCase())
  if (!user || user.password !== password) {
    return { ok: false, error: 'Invalid email or password.' }
  }

  // Admin accounts: skip device binding for demo purposes
  if (user.role === 'admin') {
    return { ok: true, user: sanitizeUser(user) }
  }

  // First successful login: bind this device (seed users start with null device).
  if (user.registeredDeviceId == null || user.registeredDeviceId === '') {
    updateUserDevice(user.id, deviceId)
    return { ok: true, user: sanitizeUser({ ...user, registeredDeviceId: deviceId }) }
  }
  if (user.registeredDeviceId !== deviceId) {
    return {
      ok: false,
      error:
        'This account is registered to another device. For security, only one device is allowed.',
    }
  }
  return { ok: true, user: sanitizeUser(user) }
}

export function getStoredUsers() {
  return readUsers().map(sanitizeUser)
}

/** Delete a user by ID or email. */
export function deleteUser(identifier) {
  const users = readUsers()
  const index = users.findIndex(
    (u) => u.id === identifier || u.email.toLowerCase() === identifier.toLowerCase(),
  )
  if (index === -1) {
    return { ok: false, error: 'User not found.' }
  }
  users.splice(index, 1)
  writeUsers(users)
  return { ok: true }
}