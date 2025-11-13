# Admin Authentication & User Management

## 🔐 Default Super Admin Credentials

**Username:** `admin`  
**Password:** `admin123`  
**Email:** `admin@bvado.com`  
**Role:** `super_admin`

⚠️ **IMPORTANT:** Change the default password immediately in production!

## 🚀 How to Access Admin

1. Navigate to any admin route: `http://localhost:3000/admin`
2. You'll be redirected to: `http://localhost:3000/admin/login`
3. Enter **username** and **password**
4. You'll be redirected to the admin dashboard

## 👥 Admin Roles & Permissions

### Super Admin
- ✅ Full access to everything
- ✅ Can create, edit, and delete other admins
- ✅ Can manage all products, orders, banners, analytics, and settings
- ✅ Can manage user accounts

### Admin
- ✅ Full access except user management
- ✅ Can manage products, orders, banners, analytics
- ✅ Can view settings but cannot modify them
- ❌ Cannot create or manage other admins

### Manager
- ✅ Can create and update products, orders, banners
- ✅ Can view analytics
- ❌ Cannot delete anything
- ❌ Cannot manage users or settings

### Viewer
- ✅ Read-only access
- ✅ Can view products, orders, banners, analytics, settings
- ❌ Cannot create, update, or delete anything

## 🔧 Creating New Admins

### As Super Admin:

1. Log in as super admin
2. Navigate to `/admin/users`
3. Click "Add New Admin"
4. Fill in:
   - Username (3-30 characters, lowercase)
   - Email
   - Password (minimum 6 characters)
   - Role (Super Admin, Admin, Manager, or Viewer)
5. Click "Create Admin"

### Using Seed Script:

```bash
npm run seed:admin
```

Or with custom credentials:
```bash
ADMIN_USERNAME=myadmin ADMIN_EMAIL=myadmin@example.com ADMIN_PASSWORD=mypassword node scripts/seed-admin.js
```

## 🔑 Changing Admin Password

### Method 1: Through Admin Panel (Super Admin)
1. Go to `/admin/users`
2. Click "Edit" on the admin user
3. Enter new password
4. Save

### Method 2: Direct Database Update
1. Generate password hash:
   ```bash
   node -e "console.log(require('crypto').createHash('sha256').update('new-password').digest('hex'))"
   ```
2. Update MongoDB:
   ```javascript
   db.admins.updateOne(
     { username: "admin" },
     { $set: { password_hash: "your-hash-here" } }
   )
   ```

## 🔒 Security Features

- ✅ Username + Password authentication
- ✅ Password hashing (SHA256)
- ✅ Role-based access control (RBAC)
- ✅ Permission-based feature access
- ✅ HTTP-only cookies (prevents XSS)
- ✅ Secure cookies in production
- ✅ Session expiration (24 hours)
- ✅ Last login tracking
- ✅ Account activation/deactivation

## 📝 Admin Management Features

### Super Admin Can:
- Create new admin accounts
- Edit admin details (username, email, role, permissions)
- Activate/deactivate admin accounts
- Delete admin accounts (except own account)
- View all admin users and their activity

### Admin Permissions Structure:
```typescript
{
  products: { create, read, update, delete },
  orders: { read, update, cancel },
  banners: { create, read, update, delete },
  analytics: { read },
  settings: { read, update },
  users: { create, read, update, delete } // Super admin only
}
```

## 🛡️ Production Recommendations

1. **Change default super admin password** immediately
2. **Use strong passwords** (minimum 12 characters, mixed case, numbers, symbols)
3. **Enable HTTPS** (required for secure cookies)
4. **Regularly audit admin accounts** and remove inactive ones
5. **Use principle of least privilege** - assign minimum required permissions
6. **Consider adding:**
   - Two-factor authentication (2FA)
   - Password complexity requirements
   - Account lockout after failed attempts
   - Session management in database
   - Activity logging/audit trail

## 📍 Files

- `lib/models/Admin.ts` - Admin model with roles and permissions
- `lib/auth/admin.ts` - Authentication utilities
- `lib/data/admin.ts` - Admin data access functions
- `app/admin/login/page.tsx` - Login page
- `app/admin/users/page.tsx` - Admin users list (super admin only)
- `app/admin/users/new/page.tsx` - Create new admin
- `app/api/admin/auth/login/route.ts` - Login API
- `app/api/admin/auth/logout/route.ts` - Logout API
- `app/api/admin/users/route.ts` - Admin management API
- `scripts/seed-admin.js` - Seed script for initial super admin
