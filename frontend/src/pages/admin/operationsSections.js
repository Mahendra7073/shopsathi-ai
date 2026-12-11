/**
 * Enterprise Admin Sections: Staff & RBAC, HRMS, Support Queue, Notifications/Approvals, Audit Logs & Settings
 */
import {
  createAdminHrDepartment,
  createAdminHrLeave,
  createAdminStaffMember,
  decideAdminApproval,
  getAdminApprovals,
  getAdminHrAttendance,
  getAdminHrDepartments,
  getAdminHrLeaves,
  getAdminNotifications,
  getAdminRbacPermissions,
  getAdminRbacRoles,
  getAdminRbacStaff,
  getAdminSecurityAuditLogs,
  getAdminSettingsOverview,
  getAdminSupportTickets,
  markAllAdminNotificationsRead,
  markAdminHrAttendance,
  markAdminNotificationRead,
  reviewAdminHrLeave,
  updateAdminRolePermissions,
  updateAdminStaffMember,
  updateAdminSupportTicket,
} from '../../services/api.js';
import { getCurrentUser, hasPermission } from '../../store/index.js';
import { showToast } from '../../components/common/Toast.js';
import { escapeHtml, escapeAttr } from '../../utils/html.js';

export async function renderStaffRbacSection(body) {
  body.innerHTML = `<div class="loading-container"><div class="spinner"></div><p>Loading Staff Directory &amp; RBAC Matrix...</p></div>`;
  try {
    const [staffList, roles, permissions, depts] = await Promise.all([
      getAdminRbacStaff(),
      getAdminRbacRoles(),
      getAdminRbacPermissions().catch(() => []),
      getAdminHrDepartments().catch(() => []),
    ]);
    const canManageStaff = hasPermission('staff.manage');
    const canManageRoles = hasPermission('roles.manage');
    const me = getCurrentUser();
    const isSuperAdminActor = Boolean(me && (me.is_super_admin || (me.role || '').toLowerCase() === 'admin' || me.staff_role === 'super_admin'));
    const assignableRoles = isSuperAdminActor ? roles : roles.filter((r) => r.slug !== 'super_admin');
    let selectedRole = roles.find((r) => r.slug !== 'super_admin') || roles[0] || null;
    let staffQuery = '';
    let staffRoleFilter = 'ALL';
    let staffStatusFilter = 'ALL';

    function getFilteredStaff() {
      const q = staffQuery.trim().toLowerCase();
      return staffList.filter((st) => {
        if (staffRoleFilter !== 'ALL' && st.role_id !== staffRoleFilter) return false;
        if (staffStatusFilter !== 'ALL') {
          const isStActive = st.account_active && st.status !== 'inactive';
          if (staffStatusFilter === 'active' && !isStActive) return false;
          if (staffStatusFilter === 'inactive' && isStActive) return false;
        }
        if (!q) return true;
        return [
          st.name,
          st.username,
          st.employee_code,
          st.position,
          st.email,
          st.role_name,
        ].some((val) => String(val || '').toLowerCase().includes(q));
      });
    }

    function formatModulesSummary(mods = []) {
      if (!Array.isArray(mods) || mods.length === 0) return '—';
      if (mods.length <= 3) return mods.join(', ');
      return `${mods.slice(0, 3).join(', ')} +${mods.length - 3}`;
    }

    function paint(roleIdToEdit = selectedRole?.role_id) {
      selectedRole = roles.find((r) => r.role_id === roleIdToEdit) || roles[0] || null;
      const rolePerms = new Set(selectedRole?.permissions || []);
      const groupedPerms = {};
      permissions.forEach((p) => {
        if (!groupedPerms[p.module]) groupedPerms[p.module] = [];
        groupedPerms[p.module].push(p);
      });
      const filteredStaff = getFilteredStaff();
      const predefinedDemoStaff = staffList.filter((st) => String(st.notes || '').includes('DEMO EMPLOYEE ACCOUNT') || ['SA101', 'ADM102', 'GM103', 'SM104', 'SE105', 'IM106', 'IE107', 'CSM108', 'CSA109', 'FM110', 'FE111', 'HRM112', 'HRE113', 'MKT114', 'BA115'].includes(st.employee_code));

      body.innerHTML = `
        <div class="ea-card">
          <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;margin-bottom:12px;">
            <div>
              <h3 style="margin:0;">Enterprise Staff Directory (${filteredStaff.length} / ${staffList.length})</h3>
              <p style="margin:2px 0 0;font-size:0.82rem;color:var(--ea-muted);">15 enterprise roles · 31 granular permissions · Passwords are bcrypt-hashed and never exposed in API responses.</p>
            </div>
            <div style="display:flex;gap:8px;flex-wrap:wrap;">
              <input type="search" id="ea-staff-search" class="ea-search-input" value="${escapeAttr(staffQuery)}" placeholder="Search name, @username, ID...">
              <select id="ea-staff-role-filter" class="ea-select">
                <option value="ALL">All Positions/Roles</option>
                ${roles.map((r) => `<option value="${escapeAttr(r.role_id)}" ${staffRoleFilter === r.role_id ? 'selected' : ''}>${escapeHtml(r.name)}</option>`).join('')}
              </select>
              <select id="ea-staff-status-filter" class="ea-select">
                <option value="ALL" ${staffStatusFilter === 'ALL' ? 'selected' : ''}>All Status</option>
                <option value="active" ${staffStatusFilter === 'active' ? 'selected' : ''}>Active</option>
                <option value="inactive" ${staffStatusFilter === 'inactive' ? 'selected' : ''}>Inactive</option>
              </select>
            </div>
          </div>

          ${canManageStaff ? `
            <form id="ea-create-staff-form" class="ea-form-grid" style="margin-bottom:14px;padding:12px;border:1px solid var(--ea-border);border-radius:10px;">
              <input class="ea-search-input" name="name" placeholder="Full Name" required>
              <input class="ea-search-input" name="username" placeholder="Username (e.g. opslead116)">
              <input class="ea-search-input" name="email" type="email" placeholder="Staff Email" required>
              <input class="ea-search-input" name="phone" placeholder="10-digit Phone" required>
              <input class="ea-search-input" name="password" type="password" placeholder="Initial Password (min 6)" required>
              <select class="ea-select" name="role_id" required>
                ${assignableRoles.map((r) => `<option value="${escapeAttr(r.role_id)}">${escapeHtml(r.name)}</option>`).join('')}
              </select>
              <select class="ea-select" name="department_id">
                <option value="">Department (Optional)</option>
                ${depts.map((d) => `<option value="${escapeAttr(d.department_id)}">${escapeHtml(d.name)}</option>`).join('')}
              </select>
              <input class="ea-search-input" name="position" placeholder="Position Title">
              <button type="submit" class="btn btn-primary btn-sm">+ Create Staff User</button>
            </form>` : ''}

          <div class="ea-table-wrap">
            <table class="ea-table">
              <thead><tr><th>Employee ID</th><th>Username &amp; Name</th><th>Position / Assigned Role</th><th>Department</th><th>Allowed Modules</th><th>Last Login</th><th>Status</th><th>Manage</th></tr></thead>
              <tbody>
                ${filteredStaff.map((st) => `
                  <tr>
                    <td><strong>${escapeHtml(st.employee_code)}</strong><br><small style="color:var(--ea-muted);">${escapeHtml(st.staff_id)}</small></td>
                    <td>
                      <strong>${escapeHtml(st.name)}</strong><br>
                      <small style="color:var(--ea-muted);">${st.username ? `<code>@${escapeHtml(st.username)}</code> · ` : ''}${escapeHtml(st.email)}</small>
                    </td>
                    <td>
                      <div style="font-size:0.82rem;font-weight:600;margin-bottom:3px;">${escapeHtml(st.position || st.role_name)}</div>
                      ${canManageStaff && (isSuperAdminActor || st.role_slug !== 'super_admin') ? `
                        <select class="ea-select ea-staff-role-select" data-staff="${escapeAttr(st.staff_id)}">
                          ${assignableRoles.map((r) => `<option value="${escapeAttr(r.role_id)}" ${st.role_id === r.role_id ? 'selected' : ''}>${escapeHtml(r.name)}</option>`).join('')}
                        </select>` : escapeHtml(st.role_name)}
                    </td>
                    <td>${escapeHtml(st.department_name || '—')}</td>
                    <td>
                      <span title="${escapeAttr((st.allowed_modules || []).join(', '))}" style="font-size:0.78rem;">
                        ${escapeHtml(formatModulesSummary(st.allowed_modules))} (${st.effective_permissions.length} perms)
                      </span>
                    </td>
                    <td><small style="color:var(--ea-muted);">${st.last_login_at ? escapeHtml(String(st.last_login_at).slice(0, 16).replace('T', ' ')) : 'Never'}</small></td>
                    <td><span class="badge ${st.account_active && st.status !== 'inactive' ? 'badge-success' : 'badge-danger'}">${escapeHtml(st.status)}</span></td>
                    <td>
                      ${canManageStaff && (isSuperAdminActor || st.role_slug !== 'super_admin') ? `
                        <button type="button" class="btn btn-secondary btn-sm ea-toggle-staff-active" data-staff="${escapeAttr(st.staff_id)}" data-active="${st.account_active}">
                          ${st.account_active ? 'Deactivate' : 'Activate'}
                        </button>` : `<span class="badge badge-neutral">${st.role_slug === 'super_admin' ? 'Protected' : 'View Only'}</span>`}
                    </td>
                  </tr>`).join('') || `<tr><td colspan="8" style="text-align:center;color:var(--ea-muted);">No matching staff accounts found.</td></tr>`}
              </tbody>
            </table>
          </div>
        </div>

        ${isSuperAdminActor ? `
          <div class="ea-card" id="ea-demo-employee-accounts">
            <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;margin-bottom:10px;">
              <div>
                <h3 style="margin:0;">DEMO EMPLOYEE ACCOUNTS <span class="badge badge-warning" style="margin-left:6px;">DEMO ONLY · SUPER ADMIN</span></h3>
                <p style="margin:2px 0 0;font-size:0.82rem;color:var(--ea-muted);">Predefined 15 enterprise positions for demonstrations and viva review. Stored passwords and hashes are never displayed.</p>
              </div>
            </div>
            <div class="ea-table-wrap">
              <table class="ea-table">
                <thead><tr><th>Position</th><th>Username</th><th>Employee ID</th><th>Status</th><th>Allowed Modules</th></tr></thead>
                <tbody>
                  ${predefinedDemoStaff.map((st) => `
                    <tr>
                      <td><strong>${escapeHtml(st.position || st.role_name)}</strong></td>
                      <td><code>${escapeHtml(st.username || '—')}</code></td>
                      <td><span class="badge badge-info">${escapeHtml(st.employee_code)}</span></td>
                      <td><span class="badge ${st.account_active && st.status !== 'inactive' ? 'badge-success' : 'badge-danger'}">${escapeHtml(st.status)}</span></td>
                      <td style="font-size:0.78rem;">${escapeHtml((st.allowed_modules || []).join(', ') || '—')}</td>
                    </tr>`).join('')}
                </tbody>
              </table>
            </div>
          </div>` : ''}

        <div class="ea-card">
          <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px;margin-bottom:12px;">
            <div>
              <h3 style="margin:0;">Role Permissions Matrix (15 Roles · 31 Permissions)</h3>
              <p style="margin:2px 0 0;font-size:0.82rem;color:var(--ea-muted);">Inspect or customize module permissions per role. Super Admin retains full governance.</p>
            </div>
            <select id="ea-rbac-role-picker" class="ea-select">
              ${roles.map((r) => `<option value="${escapeAttr(r.role_id)}" ${selectedRole && r.role_id === selectedRole.role_id ? 'selected' : ''}>${escapeHtml(r.name)} (${r.permissions.length} perms)</option>`).join('')}
            </select>
          </div>

          ${selectedRole ? `
            <p style="margin:0 0 10px;font-size:0.82rem;color:var(--ea-muted);">${escapeHtml(selectedRole.description || '')}</p>
            <form id="ea-role-perms-form">
              <div class="ea-perm-grid">
                ${Object.entries(groupedPerms).map(([mod, list]) => `
                  <div style="border:1px solid var(--ea-border);border-radius:10px;padding:10px;background:var(--ea-surface-alt);">
                    <strong style="font-size:0.8rem;display:block;margin-bottom:6px;">${escapeHtml(mod)}</strong>
                    ${list.map((p) => `
                      <label style="display:flex;align-items:center;gap:6px;font-size:0.78rem;margin-bottom:4px;cursor:pointer;">
                        <input type="checkbox" name="perm" value="${escapeAttr(p.permission_code)}"
                          ${rolePerms.has(p.permission_code) ? 'checked' : ''}
                          ${!canManageRoles || selectedRole.slug === 'super_admin' ? 'disabled' : ''}>
                        <span>${escapeHtml(p.label)}</span>
                      </label>`).join('')}
                  </div>`).join('')}
              </div>
              ${canManageRoles && selectedRole.slug !== 'super_admin' ? `
                <div style="margin-top:12px;">
                  <button type="submit" class="btn btn-primary btn-sm">Save Permissions for ${escapeHtml(selectedRole.name)}</button>
                </div>` : ''}
            </form>` : ''}
        </div>`;

      document.getElementById('ea-staff-search')?.addEventListener('input', (e) => {
        const pos = e.target.selectionStart || 0;
        staffQuery = e.target.value;
        paint(selectedRole?.role_id);
        const inp = document.getElementById('ea-staff-search');
        if (inp) {
          inp.focus();
          try { inp.setSelectionRange(pos, pos); } catch {}
        }
      });

      document.getElementById('ea-staff-role-filter')?.addEventListener('change', (e) => {
        staffRoleFilter = e.target.value;
        paint(selectedRole?.role_id);
      });

      document.getElementById('ea-staff-status-filter')?.addEventListener('change', (e) => {
        staffStatusFilter = e.target.value;
        paint(selectedRole?.role_id);
      });

      document.getElementById('ea-rbac-role-picker')?.addEventListener('change', (e) => {
        paint(e.target.value);
      });

      document.getElementById('ea-role-perms-form')?.addEventListener('submit', async (e) => {
        e.preventDefault();
        if (!selectedRole) return;
        const checked = Array.from(e.target.querySelectorAll('input[name="perm"]:checked')).map((el) => el.value);
        try {
          await updateAdminRolePermissions(selectedRole.role_id, checked);
          showToast(`Updated permissions for ${selectedRole.name}.`, 'success');
          await renderStaffRbacSection(body);
        } catch (err) {
          showToast(err.message, 'error');
        }
      });

      document.getElementById('ea-create-staff-form')?.addEventListener('submit', async (e) => {
        e.preventDefault();
        const fd = new FormData(e.target);
        try {
          await createAdminStaffMember({
            name: String(fd.get('name') || ''),
            username: String(fd.get('username') || '').trim() || undefined,
            email: String(fd.get('email') || ''),
            phone: String(fd.get('phone') || ''),
            password: String(fd.get('password') || ''),
            role_id: String(fd.get('role_id') || ''),
            department_id: String(fd.get('department_id') || '') || undefined,
            position: String(fd.get('position') || '').trim() || undefined,
          });
          showToast('Staff account created.', 'success');
          await renderStaffRbacSection(body);
        } catch (err) {
          showToast(err.message, 'error');
        }
      });

      body.querySelectorAll('.ea-staff-role-select').forEach((sel) => {
        sel.addEventListener('change', async () => {
          try {
            await updateAdminStaffMember(sel.dataset.staff, { role_id: sel.value });
            showToast('Staff role updated.', 'success');
            await renderStaffRbacSection(body);
          } catch (err) {
            showToast(err.message, 'error');
            await renderStaffRbacSection(body);
          }
        });
      });

      body.querySelectorAll('.ea-toggle-staff-active').forEach((btn) => {
        btn.addEventListener('click', async () => {
          const currentlyActive = btn.dataset.active === 'true';
          try {
            await updateAdminStaffMember(btn.dataset.staff, { is_active: !currentlyActive });
            showToast(`Staff account ${!currentlyActive ? 'activated' : 'deactivated'}.`, 'success');
            await renderStaffRbacSection(body);
          } catch (err) {
            showToast(err.message, 'error');
          }
        });
      });
    }

    paint();
  } catch (err) {
    body.innerHTML = `<div class="ea-card"><p style="color:var(--ea-danger);">${escapeHtml(err.message)}</p></div>`;
  }
}

export async function renderHrSection(body) {
  body.innerHTML = `<div class="loading-container"><div class="spinner"></div><p>Loading HRMS...</p></div>`;
  try {
    const today = new Date().toISOString().slice(0, 10);
    const [depts, attendance, leaves, staffList] = await Promise.all([
      getAdminHrDepartments(),
      getAdminHrAttendance().catch(() => []),
      getAdminHrLeaves().catch(() => []),
      getAdminRbacStaff().catch(() => []),
    ]);
    const canManage = hasPermission('hr.manage');

    body.innerHTML = `
      <div class="ea-kpi-grid">
        <div class="ea-kpi-card"><span class="ea-kpi-label">Departments</span><div class="ea-kpi-value">${depts.length}</div><span class="ea-kpi-sub">Active org units</span></div>
        <div class="ea-kpi-card"><span class="ea-kpi-label">Staff Headcount</span><div class="ea-kpi-value">${staffList.length}</div><span class="ea-kpi-sub">Employee profiles linked</span></div>
        <div class="ea-kpi-card"><span class="ea-kpi-label">Attendance Logs</span><div class="ea-kpi-value">${attendance.length}</div><span class="ea-kpi-sub">Recorded check-ins</span></div>
        <div class="ea-kpi-card"><span class="ea-kpi-label">Pending Leaves</span><div class="ea-kpi-value">${leaves.filter((l) => l.status === 'Pending').length}</div><span class="ea-kpi-sub">Awaiting HR review</span></div>
      </div>

      ${canManage ? `
        <div class="ea-card">
          <h3 style="margin-top:0;">Mark Daily Attendance &amp; Manage Departments</h3>
          <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(280px,1fr));gap:14px;">
            <form id="ea-attendance-form" class="ea-form-grid" style="border:1px solid var(--ea-border);padding:12px;border-radius:10px;">
              <select class="ea-select" name="staff_id" required>
                ${staffList.map((s) => `<option value="${escapeAttr(s.staff_id)}">${escapeHtml(s.name)} (${escapeHtml(s.employee_code)})</option>`).join('')}
              </select>
              <input class="ea-date-input" name="work_date" type="date" value="${today}" required>
              <select class="ea-select" name="status">
                <option value="Present">Present</option>
                <option value="Remote">Remote</option>
                <option value="Half Day">Half Day</option>
                <option value="On Leave">On Leave</option>
                <option value="Absent">Absent</option>
              </select>
              <button type="submit" class="btn btn-primary btn-sm">Save Attendance</button>
            </form>

            <form id="ea-dept-form" class="ea-form-grid" style="border:1px solid var(--ea-border);padding:12px;border-radius:10px;">
              <input class="ea-search-input" name="name" placeholder="Department Name" required>
              <input class="ea-search-input" name="code" placeholder="Code (e.g. MKT)" required>
              <input class="ea-search-input" name="description" placeholder="Description">
              <button type="submit" class="btn btn-secondary btn-sm">+ Create Department</button>
            </form>
          </div>
        </div>` : ''}

      <div class="ea-card">
        <h3 style="margin-top:0;">Departments</h3>
        <div class="ea-table-wrap">
          <table class="ea-table">
            <thead><tr><th>Code</th><th>Department</th><th>Description</th><th>Staff</th></tr></thead>
            <tbody>
              ${depts.map((d) => `<tr><td><strong>${escapeHtml(d.code)}</strong></td><td>${escapeHtml(d.name)}</td><td>${escapeHtml(d.description || '—')}</td><td>${d.staff_count}</td></tr>`).join('')}
            </tbody>
          </table>
        </div>
      </div>

      <div class="ea-card">
        <h3 style="margin-top:0;">Leave Requests</h3>
        <form id="ea-leave-form" class="ea-form-grid" style="margin-bottom:12px;">
          <select class="ea-select" name="staff_id" required>
            ${staffList.map((s) => `<option value="${escapeAttr(s.staff_id)}">${escapeHtml(s.name)}</option>`).join('')}
          </select>
          <select class="ea-select" name="leave_type">
            <option value="Casual">Casual</option>
            <option value="Sick">Sick</option>
            <option value="Earned">Earned</option>
          </select>
          <input class="ea-date-input" name="start_date" type="date" value="${today}" required>
          <input class="ea-date-input" name="end_date" type="date" value="${today}" required>
          <input class="ea-search-input" name="days" type="number" min="1" value="1" required>
          <input class="ea-search-input" name="reason" placeholder="Leave reason" required>
          <button type="submit" class="btn btn-primary btn-sm">Submit Leave</button>
        </form>
        <div class="ea-table-wrap">
          <table class="ea-table">
            <thead><tr><th>ID</th><th>Staff</th><th>Type</th><th>Dates</th><th>Days</th><th>Reason</th><th>Status</th><th>Decision</th></tr></thead>
            <tbody>
              ${leaves.length ? leaves.map((l) => `
                <tr>
                  <td><code>${escapeHtml(l.leave_id)}</code></td>
                  <td>${escapeHtml(l.staff_name)}</td>
                  <td>${escapeHtml(l.leave_type)}</td>
                  <td>${escapeHtml(l.start_date)} &rarr; ${escapeHtml(l.end_date)}</td>
                  <td>${l.days}</td>
                  <td>${escapeHtml(l.reason)}</td>
                  <td><span class="badge ${l.status === 'Approved' ? 'badge-success' : l.status === 'Rejected' ? 'badge-danger' : 'badge-warning'}">${escapeHtml(l.status)}</span></td>
                  <td>${canManage && l.status === 'Pending' ? `
                    <button class="btn btn-primary btn-sm ea-leave-act" data-id="${escapeAttr(l.leave_id)}" data-st="Approved">Approve</button>
                    <button class="btn btn-danger btn-sm ea-leave-act" data-id="${escapeAttr(l.leave_id)}" data-st="Rejected">Reject</button>` : '—'}
                  </td>
                </tr>`).join('') : '<tr><td colspan="8">No leave requests recorded.</td></tr>'}
            </tbody>
          </table>
        </div>
      </div>

      <div class="ea-card">
        <h3 style="margin-top:0;">Attendance Register</h3>
        <div class="ea-table-wrap">
          <table class="ea-table">
            <thead><tr><th>Date</th><th>Employee</th><th>Status</th><th>Marked By</th></tr></thead>
            <tbody>
              ${attendance.length ? attendance.map((a) => `<tr><td>${escapeHtml(a.work_date)}</td><td>${escapeHtml(a.staff_name)} (${escapeHtml(a.employee_code)})</td><td><span class="badge badge-accent">${escapeHtml(a.status)}</span></td><td>${escapeHtml(a.marked_by || '—')}</td></tr>`).join('') : '<tr><td colspan="4">No attendance marked yet.</td></tr>'}
            </tbody>
          </table>
        </div>
      </div>`;

    document.getElementById('ea-attendance-form')?.addEventListener('submit', async (e) => {
      e.preventDefault();
      const fd = new FormData(e.target);
      try {
        await markAdminHrAttendance({
          staff_id: String(fd.get('staff_id') || ''),
          work_date: String(fd.get('work_date') || ''),
          status: String(fd.get('status') || 'Present'),
        });
        showToast('Attendance saved.', 'success');
        await renderHrSection(body);
      } catch (err) {
        showToast(err.message, 'error');
      }
    });

    document.getElementById('ea-dept-form')?.addEventListener('submit', async (e) => {
      e.preventDefault();
      const fd = new FormData(e.target);
      try {
        await createAdminHrDepartment({
          name: String(fd.get('name') || ''),
          code: String(fd.get('code') || ''),
          description: String(fd.get('description') || ''),
        });
        showToast('Department created.', 'success');
        await renderHrSection(body);
      } catch (err) {
        showToast(err.message, 'error');
      }
    });

    document.getElementById('ea-leave-form')?.addEventListener('submit', async (e) => {
      e.preventDefault();
      const fd = new FormData(e.target);
      try {
        await createAdminHrLeave({
          staff_id: String(fd.get('staff_id') || ''),
          leave_type: String(fd.get('leave_type') || 'Casual'),
          start_date: String(fd.get('start_date') || ''),
          end_date: String(fd.get('end_date') || ''),
          days: Number(fd.get('days') || 1),
          reason: String(fd.get('reason') || ''),
        });
        showToast('Leave request submitted.', 'success');
        await renderHrSection(body);
      } catch (err) {
        showToast(err.message, 'error');
      }
    });

    body.querySelectorAll('.ea-leave-act').forEach((btn) => {
      btn.addEventListener('click', async () => {
        try {
          await reviewAdminHrLeave(btn.dataset.id, btn.dataset.st);
          showToast(`Leave ${btn.dataset.id} -> ${btn.dataset.st}`, 'success');
          await renderHrSection(body);
        } catch (err) {
          showToast(err.message, 'error');
        }
      });
    });
  } catch (err) {
    body.innerHTML = `<div class="ea-card"><p style="color:var(--ea-danger);">${escapeHtml(err.message)}</p></div>`;
  }
}

export async function renderSupportQueueSection(body) {
  body.innerHTML = `<div class="loading-container"><div class="spinner"></div><p>Loading Support Tickets Queue...</p></div>`;
  try {
    const tickets = await getAdminSupportTickets();
    const canManage = hasPermission('support.manage');
    body.innerHTML = `
      <div class="ea-card">
        <h3 style="margin-top:0;">Support Tickets &amp; Escalations (${tickets.length})</h3>
        <div class="ea-table-wrap">
          <table class="ea-table">
            <thead><tr><th>Ticket</th><th>Customer</th><th>Category / Priority</th><th>Description</th><th>Assigned To</th><th>Status</th><th>Action</th></tr></thead>
            <tbody>
              ${tickets.map((t) => `
                <tr>
                  <td><strong>${escapeHtml(t.ticket_id)}</strong><br><small>${escapeHtml(t.order_id || 'General')}</small></td>
                  <td>${escapeHtml(t.customer_name)}<br><small>${escapeHtml(t.customer_id)}</small></td>
                  <td>${escapeHtml(t.category)}<br><span class="badge ${t.priority === 'High' || t.priority === 'Critical' ? 'badge-danger' : 'badge-accent'}">${escapeHtml(t.priority)}</span></td>
                  <td style="max-width:260px;">${escapeHtml(t.description)}</td>
                  <td>
                    ${canManage ? `<input class="ea-search-input ea-tkt-assignee" data-id="${escapeAttr(t.ticket_id)}" value="${escapeAttr(t.assigned_to)}" style="width:130px;">` : escapeHtml(t.assigned_to)}
                  </td>
                  <td>
                    ${canManage ? `
                      <select class="ea-select ea-tkt-status" data-id="${escapeAttr(t.ticket_id)}">
                        ${['Open', 'In Progress', 'Escalated', 'Resolved'].map((s) => `<option value="${s}" ${t.status === s ? 'selected' : ''}>${s}</option>`).join('')}
                      </select>` : escapeHtml(t.status)}
                  </td>
                  <td>
                    ${canManage ? `<button class="btn btn-primary btn-sm ea-tkt-save" data-id="${escapeAttr(t.ticket_id)}">Save</button>` : '—'}
                  </td>
                </tr>`).join('')}
            </tbody>
          </table>
        </div>
      </div>`;

    body.querySelectorAll('.ea-tkt-save').forEach((btn) => {
      btn.addEventListener('click', async () => {
        const tid = btn.dataset.id;
        const assignee = body.querySelector(`.ea-tkt-assignee[data-id="${tid}"]`)?.value || '';
        const st = body.querySelector(`.ea-tkt-status[data-id="${tid}"]`)?.value || 'Open';
        try {
          await updateAdminSupportTicket(tid, { assigned_to: assignee, status: st });
          showToast(`Ticket ${tid} updated.`, 'success');
          await renderSupportQueueSection(body);
        } catch (err) {
          showToast(err.message, 'error');
        }
      });
    });
  } catch (err) {
    body.innerHTML = `<div class="ea-card"><p style="color:var(--ea-danger);">${escapeHtml(err.message)}</p></div>`;
  }
}

export async function renderNotificationsApprovalsSection(body) {
  body.innerHTML = `<div class="loading-container"><div class="spinner"></div><p>Loading Alerts &amp; Approvals...</p></div>`;
  try {
    const [notifs, approvals] = await Promise.all([
      getAdminNotifications(),
      hasPermission('notifications.manage') ? getAdminApprovals().catch(() => []) : Promise.resolve([]),
    ]);

    body.innerHTML = `
      <div class="ea-card">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;">
          <h3 style="margin:0;">Internal Notifications (${notifs.unread_count} unread)</h3>
          <button id="ea-mark-all-read" class="btn btn-secondary btn-sm">Mark All Read</button>
        </div>
        <div style="display:flex;flex-direction:column;gap:8px;">
          ${notifs.items.length ? notifs.items.map((n) => `
            <div style="border:1px solid var(--ea-border);padding:10px 12px;border-radius:10px;background:${n.is_read ? 'var(--ea-surface)' : 'var(--ea-primary-soft)'};display:flex;justify-content:space-between;gap:10px;align-items:center;">
              <div>
                <strong>${escapeHtml(n.title)}</strong> <span class="badge badge-accent">${escapeHtml(n.category)}</span>
                <p style="margin:4px 0 0;font-size:0.83rem;color:var(--ea-muted);">${escapeHtml(n.message)}</p>
              </div>
              ${!n.is_read ? `<button class="btn btn-secondary btn-sm ea-notif-read" data-id="${escapeAttr(n.notification_id)}">Mark Read</button>` : '<small>Read</small>'}
            </div>`).join('') : '<p>No alerts.</p>'}
        </div>
      </div>

      <div class="ea-card">
        <h3 style="margin-top:0;">Operational Approval Queue (${approvals.length})</h3>
        <div class="ea-table-wrap">
          <table class="ea-table">
            <thead><tr><th>ID</th><th>Type</th><th>Target</th><th>Summary</th><th>Status</th><th>Decision</th></tr></thead>
            <tbody>
              ${approvals.length ? approvals.map((a) => `
                <tr>
                  <td><code>${escapeHtml(a.approval_id)}</code></td>
                  <td>${escapeHtml(a.request_type)}</td>
                  <td>${escapeHtml(a.target_id)}</td>
                  <td>${escapeHtml(a.summary)}</td>
                  <td><span class="badge ${a.status === 'Approved' ? 'badge-success' : a.status === 'Rejected' ? 'badge-danger' : 'badge-warning'}">${escapeHtml(a.status)}</span></td>
                  <td>
                    ${a.status === 'Pending' ? `
                      <button class="btn btn-primary btn-sm ea-apr-btn" data-id="${escapeAttr(a.approval_id)}" data-st="Approved">Approve</button>
                      <button class="btn btn-danger btn-sm ea-apr-btn" data-id="${escapeAttr(a.approval_id)}" data-st="Rejected">Reject</button>` : escapeHtml(a.reviewed_by || 'Decided')}
                  </td>
                </tr>`).join('') : '<tr><td colspan="6">No pending approvals.</td></tr>'}
            </tbody>
          </table>
        </div>
      </div>`;

    document.getElementById('ea-mark-all-read')?.addEventListener('click', async () => {
      await markAllAdminNotificationsRead();
      showToast('All notifications marked read.', 'success');
      await renderNotificationsApprovalsSection(body);
    });

    body.querySelectorAll('.ea-notif-read').forEach((btn) => {
      btn.addEventListener('click', async () => {
        await markAdminNotificationRead(btn.dataset.id);
        await renderNotificationsApprovalsSection(body);
      });
    });

    body.querySelectorAll('.ea-apr-btn').forEach((btn) => {
      btn.addEventListener('click', async () => {
        try {
          await decideAdminApproval(btn.dataset.id, btn.dataset.st);
          showToast(`Approval ${btn.dataset.id} -> ${btn.dataset.st}`, 'success');
          await renderNotificationsApprovalsSection(body);
        } catch (err) {
          showToast(err.message, 'error');
        }
      });
    });
  } catch (err) {
    body.innerHTML = `<div class="ea-card"><p style="color:var(--ea-danger);">${escapeHtml(err.message)}</p></div>`;
  }
}

export async function renderAuditLogsSettingsSection(body, mode = 'audit-logs') {
  body.innerHTML = `<div class="loading-container"><div class="spinner"></div><p>Loading Security &amp; Governance...</p></div>`;
  try {
    if (mode === 'settings') {
      const st = await getAdminSettingsOverview();
      body.innerHTML = `
        <div class="ea-card">
          <h3 style="margin-top:0;">Platform Security &amp; Runtime Posture</h3>
          <p style="font-size:0.84rem;color:var(--ea-muted);">Secrets, JWT keys, API keys, and DB connection strings are never displayed.</p>
          <div class="ea-kpi-grid" style="margin-top:12px;">
            <div class="ea-kpi-card"><span class="ea-kpi-label">Environment Mode</span><div class="ea-kpi-value">${escapeHtml(st.environment)}</div><span class="ea-kpi-sub">Legacy header auth: ${st.legacy_header_auth_allowed ? 'Dev Compat' : 'Blocked'}</span></div>
            <div class="ea-kpi-card"><span class="ea-kpi-label">Database Dialect</span><div class="ea-kpi-value">${escapeHtml(st.database_dialect)}</div><span class="ea-kpi-sub">SQLAlchemy ORM + Pooling</span></div>
            <div class="ea-kpi-card"><span class="ea-kpi-label">Gemini AI Model</span><div class="ea-kpi-value">${escapeHtml(st.gemini_model)}</div><span class="ea-kpi-sub">Configured: ${st.gemini_configured ? 'Yes' : 'Fallback only'}</span></div>
            <div class="ea-kpi-card"><span class="ea-kpi-label">Payment &amp; WhatsApp</span><div class="ea-kpi-value">COD + Demo</div><span class="ea-kpi-sub">WhatsApp live: ${st.kipps_whatsapp_enabled ? 'Enabled' : 'Disabled (Future)'}</span></div>
          </div>
        </div>`;
      return;
    }

    const logs = await getAdminSecurityAuditLogs();
    body.innerHTML = `
      <div class="ea-card">
        <h3 style="margin-top:0;">Centralized Security Audit Trail (${logs.security_events.length})</h3>
        <div class="ea-table-wrap">
          <table class="ea-table">
            <thead><tr><th>Time</th><th>Actor</th><th>Module</th><th>Action</th><th>Target</th><th>Detail</th></tr></thead>
            <tbody>
              ${logs.security_events.length ? logs.security_events.map((ev) => `
                <tr>
                  <td>${ev.created_at ? new Date(ev.created_at).toLocaleString('en-IN') : '—'}</td>
                  <td><strong>${escapeHtml(ev.actor_customer_id || 'System')}</strong><br><small>${escapeHtml(ev.actor_email || '')}</small></td>
                  <td><span class="badge badge-accent">${escapeHtml(ev.module)}</span></td>
                  <td><code>${escapeHtml(ev.action)}</code></td>
                  <td>${escapeHtml(ev.target_type || '')} ${escapeHtml(ev.target_id || '')}</td>
                  <td style="max-width:260px;"><small>${escapeHtml(ev.detail || '—')}</small></td>
                </tr>`).join('') : '<tr><td colspan="6">No security events logged yet.</td></tr>'}
            </tbody>
          </table>
        </div>
      </div>

      <div class="ea-card">
        <h3 style="margin-top:0;">AI &amp; API Observability Logs</h3>
        <div class="ea-table-wrap">
          <table class="ea-table">
            <thead><tr><th>Function / Intent</th><th>Success</th><th>Escalation</th><th>Latency</th><th>Timestamp</th></tr></thead>
            <tbody>
              ${logs.api_audit_events.map((a) => `
                <tr>
                  <td><strong>${escapeHtml(a.intent || a.function_called)}</strong><br><small>${escapeHtml(a.function_called)}</small></td>
                  <td><span class="badge ${a.success ? 'badge-success' : 'badge-danger'}">${a.success ? 'OK' : 'Error'}</span></td>
                  <td>${a.escalation ? 'Human' : 'AI'}</td>
                  <td>${escapeHtml(String(a.response_time_ms))} ms</td>
                  <td>${a.timestamp ? new Date(a.timestamp).toLocaleString('en-IN') : '—'}</td>
                </tr>`).join('')}
            </tbody>
          </table>
        </div>
      </div>`;
  } catch (err) {
    body.innerHTML = `<div class="ea-card"><p style="color:var(--ea-danger);">${escapeHtml(err.message)}</p></div>`;
  }
}
