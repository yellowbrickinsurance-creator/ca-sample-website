import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { INITIAL_DATA } from '../data/seedData';

const STORAGE_KEY = 'ybs_ca_template_v2';

const AppContext = createContext(null);

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return INITIAL_DATA;
    const parsed = JSON.parse(raw);
    return { ...INITIAL_DATA, ...parsed };
  } catch {
    return INITIAL_DATA;
  }
}

export function AppProvider({ children }) {
  const [data, setData] = useState(loadState);
  const [adminUser, setAdminUser] = useState(() => {
    try {
      const saved = sessionStorage.getItem('akmehta_admin_session');
      return saved ? JSON.parse(saved) : null;
    } catch {
      return null;
    }
  });
  const [darkMode, setDarkMode] = useState(false);
  const [toasts, setToasts] = useState([]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    } catch {
      // ignore storage quota issues
    }
  }, [data]);

  const addToast = useCallback((message, type = 'success') => {
    const id = Date.now() + Math.random();
    setToasts((prev) => [...prev, { id, message, type }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 3600);
  }, []);

  const logAction = useCallback(
    (action, module, detail) => {
      const actor = adminUser || { name: 'Website Visitor', role: 'Public' };
      const now = new Date();
      const timestamp = now.toLocaleString('en-IN', {
        year: 'numeric',
        month: '2-digit',
        day: '2-digit',
        hour: '2-digit',
        minute: '2-digit',
      });
      setData((prev) => ({
        ...prev,
        auditLogs: [
          {
            id: 'log-' + Date.now(),
            timestamp,
            user: actor.name,
            role: actor.role,
            action,
            module,
            detail,
          },
          ...prev.auditLogs.slice(0, 49),
        ],
      }));
    },
    [adminUser]
  );

  // Format current timestamp helper
  const getNowStamp = () => {
    const now = new Date();
    const yyyy = now.getFullYear();
    const mm = String(now.getMonth() + 1).padStart(2, '0');
    const dd = String(now.getDate()).padStart(2, '0');
    const time = now.toLocaleTimeString('en-IN', {
      hour: '2-digit',
      minute: '2-digit',
      hour12: true,
    });
    return `${yyyy}-${mm}-${dd} ${time.toUpperCase()}`;
  };

  // Auth helpers
  const completeAdminSignIn = (matched) => {
    const nowStamp = getNowStamp();
    const updatedUser = { ...matched, lastLogin: nowStamp };
    setAdminUser(updatedUser);
    sessionStorage.setItem('akmehta_admin_session', JSON.stringify(updatedUser));
    setData((prev) => ({
      ...prev,
      adminUsers: prev.adminUsers.map((u) =>
        u.id === matched.id ? { ...u, lastLogin: nowStamp } : u
      ),
      auditLogs: [
        {
          id: 'log-' + Date.now(),
          timestamp: nowStamp,
          user: matched.name,
          role: matched.role,
          action: 'Admin Sign In',
          module: 'RBAC Auth',
          detail: `${matched.email} signed in (${matched.role})`,
        },
        ...prev.auditLogs.slice(0, 49),
      ],
    }));
    addToast(`Signed in as ${matched.name} (${matched.role})`, 'success');
    return updatedUser;
  };

  const loginAdmin = (roleName = 'Super Admin') => {
    const matched =
      data.adminUsers.find((u) => u.role === roleName) || data.adminUsers[0];
    return completeAdminSignIn(matched);
  };

  const getDefaultRolePassword = (role) => {
    if (role === 'Super Admin') return 'Admin@123';
    if (role === 'Partner') return 'Partner@123';
    if (role === 'Staff / Article') return 'Staff@123';
    return 'Editor@123';
  };

  const loginAdminByEmail = (email, password) => {
    const cleaned = (email || '').trim().toLowerCase();
    const matched = data.adminUsers.find((u) => u.email.toLowerCase() === cleaned);
    if (!matched) {
      addToast('Invalid email or password. Access denied.', 'error');
      return null;
    }
    const expectedPass = matched.password || getDefaultRolePassword(matched.role);
    if ((password || '') !== expectedPass) {
      addToast('Incorrect fixed password. Contact Super Admin if you need assistance.', 'error');
      return null;
    }
    return completeAdminSignIn(matched);
  };

  const saveAdminUser = (user) => {
    setData((prev) => {
      const exists = prev.adminUsers.some((u) => u.id === user.id);
      const adminUsers = exists
        ? prev.adminUsers.map((u) => (u.id === user.id ? user : u))
        : [
            ...prev.adminUsers,
            {
              ...user,
              id: 'usr-' + Date.now(),
              password: user.password || getDefaultRolePassword(user.role),
              status: 'Active',
              lastLogin: 'Not logged in yet',
            },
          ];
      return { ...prev, adminUsers };
    });
    logAction('Updated Admin Team', 'RBAC Users', `Saved ${user.name} (${user.role})`);
    addToast(`Team user "${user.name}" (${user.role}) saved with fixed password`);
  };

  const deleteAdminUser = (id) => {
    setData((prev) => ({
      ...prev,
      adminUsers: prev.adminUsers.filter((u) => u.id !== id),
    }));
    logAction('Removed Admin User', 'RBAC Users', `Removed user ${id}`);
    addToast('Admin user removed', 'info');
  };

  const logoutAdmin = () => {
    setAdminUser(null);
    sessionStorage.removeItem('akmehta_admin_session');
    addToast('Signed out of Admin Panel', 'info');
  };

  // Site Settings
  const updateSiteSettings = (partial) => {
    setData((prev) => ({
      ...prev,
      siteSettings: { ...prev.siteSettings, ...partial },
    }));
    logAction('Updated Settings', 'Site Settings', 'Modified firm branding / configuration');
    addToast('Website settings saved and synced live');
  };

  const incrementProfileDownload = () => {
    setData((prev) => ({
      ...prev,
      siteSettings: {
        ...prev.siteSettings,
        profileDownloadsCount: (prev.siteSettings.profileDownloadsCount || 0) + 1,
      },
    }));
  };

  // Services CRUD
  const saveService = (service) => {
    setData((prev) => {
      const exists = prev.services.some((s) => s.id === service.id);
      const services = exists
        ? prev.services.map((s) => (s.id === service.id ? service : s))
        : [{ ...service, id: 'srv-' + Date.now() }, ...prev.services];
      return { ...prev, services };
    });
    logAction('Saved Service', 'Website CMS', `Updated service "${service.title}"`);
    addToast(`Service "${service.title}" saved`);
  };

  const deleteService = (id) => {
    setData((prev) => ({
      ...prev,
      services: prev.services.filter((s) => s.id !== id),
    }));
    logAction('Deleted Service', 'Website CMS', `Removed service ID ${id}`);
    addToast('Service deleted', 'info');
  };

  // Team CRUD
  const saveTeamMember = (member) => {
    setData((prev) => {
      const exists = prev.team.some((t) => t.id === member.id);
      const team = exists
        ? prev.team.map((t) => (t.id === member.id ? member : t))
        : [...prev.team, { ...member, id: 'tm-' + Date.now() }];
      return { ...prev, team };
    });
    logAction('Saved Team Member', 'Website CMS', `Updated profile for ${member.name}`);
    addToast(`Team profile for ${member.name} saved`);
  };

  const deleteTeamMember = (id) => {
    setData((prev) => ({
      ...prev,
      team: prev.team.filter((t) => t.id !== id),
    }));
    logAction('Deleted Team Member', 'Website CMS', `Removed team member ${id}`);
    addToast('Team member removed', 'info');
  };

  // Due Dates CRUD
  const saveDueDate = (item) => {
    setData((prev) => {
      const exists = prev.dueDates.some((d) => d.id === item.id);
      const dueDates = exists
        ? prev.dueDates.map((d) => (d.id === item.id ? item : d))
        : [{ ...item, id: 'dd-' + Date.now() }, ...prev.dueDates];
      return { ...prev, dueDates };
    });
    logAction('Saved Compliance Date', 'Compliance Calendar', `Saved "${item.title}"`);
    addToast('Compliance due date saved & synced');
  };

  const deleteDueDate = (id) => {
    setData((prev) => ({
      ...prev,
      dueDates: prev.dueDates.filter((d) => d.id !== id),
    }));
    logAction('Deleted Compliance Date', 'Compliance Calendar', `Removed due date ${id}`);
    addToast('Due date removed', 'info');
  };

  // Regulatory Updates CRUD
  const saveRegulatoryUpdate = (item) => {
    setData((prev) => {
      const exists = prev.regulatoryUpdates.some((r) => r.id === item.id);
      const regulatoryUpdates = exists
        ? prev.regulatoryUpdates.map((r) => (r.id === item.id ? item : r))
        : [{ ...item, id: 'ru-' + Date.now() }, ...prev.regulatoryUpdates];
      return { ...prev, regulatoryUpdates };
    });
    logAction('Published Update', 'Knowledge Bank', `Saved "${item.title}"`);
    addToast('Regulatory update saved');
  };

  const deleteRegulatoryUpdate = (id) => {
    setData((prev) => ({
      ...prev,
      regulatoryUpdates: prev.regulatoryUpdates.filter((r) => r.id !== id),
    }));
    addToast('Regulatory update deleted', 'info');
  };

  // Articles / Newsletters CRUD
  const saveArticle = (article) => {
    setData((prev) => {
      const exists = prev.articles.some((a) => a.id === article.id);
      const articles = exists
        ? prev.articles.map((a) => (a.id === article.id ? article : a))
        : [{ ...article, id: 'art-' + Date.now() }, ...prev.articles];
      return { ...prev, articles };
    });
    logAction('Saved Article', 'Knowledge Bank', `Saved "${article.title}" (${article.status})`);
    addToast(`Article "${article.title}" saved`);
  };

  const deleteArticle = (id) => {
    setData((prev) => ({
      ...prev,
      articles: prev.articles.filter((a) => a.id !== id),
    }));
    addToast('Article removed', 'info');
  };

  // Leads CRM
  const addLead = (leadInput) => {
    const newLead = {
      id: 'LD-' + (1043 + data.leads.length),
      status: 'New',
      assignedTo: 'CA Ashok Kumar Mehta',
      createdAt: new Date().toISOString().slice(0, 10),
      followUpDate: '',
      notes: [],
      ...leadInput,
    };
    setData((prev) => ({ ...prev, leads: [newLead, ...prev.leads] }));
    logAction('New Inquiry Received', 'Leads CRM', `${newLead.name} (${newLead.service})`);
    addToast('Your inquiry has been submitted. Our partner desk will reach out shortly!');
    return newLead;
  };

  const updateLead = (updated) => {
    setData((prev) => ({
      ...prev,
      leads: prev.leads.map((l) => (l.id === updated.id ? updated : l)),
    }));
    logAction('Updated Lead', 'Leads CRM', `${updated.id} → ${updated.status}`);
    addToast(`Lead ${updated.id} updated`);
  };

  const deleteLead = (id) => {
    setData((prev) => ({
      ...prev,
      leads: prev.leads.filter((l) => l.id !== id),
    }));
    addToast('Lead archived/deleted', 'info');
  };

  // Clients & Vault
  const saveClient = (client) => {
    setData((prev) => {
      const exists = prev.clients.some((c) => c.id === client.id);
      const clients = exists
        ? prev.clients.map((c) => (c.id === client.id ? client : c))
        : [
            {
              ...client,
              id: 'CL-' + (205 + prev.clients.length),
              password: client.password || 'client123',
              phone: client.phone || '',
              documents: client.documents || [],
              requests: client.requests || [],
            },
            ...prev.clients,
          ];
      return { ...prev, clients };
    });
    logAction('Saved Client', 'Client Vault', `Updated client ${client.name}`);
    addToast(`Client "${client.name}" saved`);
  };

  const updateClientPassword = (clientId, newPassword) => {
    setData((prev) => ({
      ...prev,
      clients: prev.clients.map((c) =>
        c.id === clientId ? { ...c, password: newPassword } : c
      ),
    }));
    logAction('Password Updated', 'Client Vault', `Client ${clientId} updated portal password`);
    addToast('Client portal password updated successfully');
  };

  const addClientDocument = (clientId, doc) => {
    setData((prev) => ({
      ...prev,
      clients: prev.clients.map((c) =>
        c.id === clientId
          ? {
              ...c,
              documents: [
                {
                  ...doc,
                  id: 'doc-' + Date.now(),
                  uploadedAt: new Date().toISOString().slice(0, 10),
                  status: 'Shared with Client',
                },
                ...c.documents,
              ],
            }
          : c
      ),
    }));
    logAction('Uploaded Client Document', 'Client Vault', `Shared ${doc.name}`);
    addToast(`Document "${doc.name}" uploaded & shared to client vault`);
  };

  const deleteClientDocument = (clientId, docId) => {
    setData((prev) => ({
      ...prev,
      clients: prev.clients.map((c) =>
        c.id === clientId
          ? { ...c, documents: c.documents.filter((d) => d.id !== docId) }
          : c
      ),
    }));
    logAction('Removed Client Document', 'Client Vault', `Removed document ${docId}`);
    addToast('Document removed from client vault', 'info');
  };

  const addClientRequest = (clientId, reqItem) => {
    setData((prev) => ({
      ...prev,
      clients: prev.clients.map((c) =>
        c.id === clientId
          ? {
              ...c,
              requests: [
                { id: 'req-' + Date.now(), status: 'Pending', ...reqItem },
                ...c.requests,
              ],
            }
          : c
      ),
    }));
    addToast('Document request added to client checklist');
  };

  const toggleClientRequestStatus = (clientId, reqId) => {
    setData((prev) => ({
      ...prev,
      clients: prev.clients.map((c) =>
        c.id === clientId
          ? {
              ...c,
              requests: c.requests.map((r) =>
                r.id === reqId
                  ? { ...r, status: r.status === 'Pending' ? 'Received' : 'Pending' }
                  : r
              ),
            }
          : c
      ),
    }));
  };

  // Careers & ATS
  const saveJobOpening = (job) => {
    setData((prev) => {
      const exists = prev.jobOpenings.some((j) => j.id === job.id);
      const jobOpenings = exists
        ? prev.jobOpenings.map((j) => (j.id === job.id ? job : j))
        : [{ ...job, id: 'job-' + Date.now() }, ...prev.jobOpenings];
      return { ...prev, jobOpenings };
    });
    logAction('Saved Job Opening', 'Careers ATS', `Updated "${job.title}"`);
    addToast(`Opening "${job.title}" saved`);
  };

  const deleteJobOpening = (id) => {
    setData((prev) => ({
      ...prev,
      jobOpenings: prev.jobOpenings.filter((j) => j.id !== id),
    }));
    addToast('Job opening removed', 'info');
  };

  const addApplication = (appInput) => {
    const newApp = {
      id: 'APP-' + (304 + data.applications.length),
      appliedAt: new Date().toISOString().slice(0, 10),
      stage: 'New',
      notes: '',
      ...appInput,
    };
    setData((prev) => ({
      ...prev,
      applications: [newApp, ...prev.applications],
    }));
    logAction('New Job Application', 'Careers ATS', `${newApp.name} applied for ${newApp.role}`);
    addToast('Application submitted successfully! Our HR team will contact you.');
  };

  const updateApplication = (updated) => {
    setData((prev) => ({
      ...prev,
      applications: prev.applications.map((a) => (a.id === updated.id ? updated : a)),
    }));
    logAction('Updated Application', 'Careers ATS', `${updated.name} → ${updated.stage}`);
    addToast(`Application ${updated.id} moved to ${updated.stage}`);
  };

  // Reset demo data
  const resetDemoData = () => {
    localStorage.removeItem(STORAGE_KEY);
    setData(INITIAL_DATA);
    addToast('All demo data reset to default showcase state', 'info');
  };

  const value = {
    data,
    adminUser,
    darkMode,
    setDarkMode,
    toasts,
    addToast,
    loginAdmin,
    loginAdminByEmail,
    saveAdminUser,
    deleteAdminUser,
    logoutAdmin,
    updateSiteSettings,
    incrementProfileDownload,
    saveService,
    deleteService,
    saveTeamMember,
    deleteTeamMember,
    saveDueDate,
    deleteDueDate,
    saveRegulatoryUpdate,
    deleteRegulatoryUpdate,
    saveArticle,
    deleteArticle,
    addLead,
    updateLead,
    deleteLead,
    saveClient,
    updateClientPassword,
    addClientDocument,
    deleteClientDocument,
    addClientRequest,
    toggleClientRequestStatus,
    saveJobOpening,
    deleteJobOpening,
    addApplication,
    updateApplication,
    resetDemoData,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used inside AppProvider');
  return ctx;
}
