// Keys match RepairStatus in the backend.
export const STATUSES = {
  RECEIVED: { label: 'Request received', short: 'New' },
  CONTACTED: { label: 'We’ve contacted you', short: 'Contacted' },
  IN_PROGRESS: { label: 'Repair in progress', short: 'In progress' },
  READY: { label: 'Repair ready', short: 'Ready' },
  COMPLETED: { label: 'Completed', short: 'Completed' },
  CANCELLED: { label: 'Cancelled', short: 'Cancelled' },
};

// The normal path, used to show a customer what comes next.
export const STEPS = ['RECEIVED', 'CONTACTED', 'IN_PROGRESS', 'READY', 'COMPLETED'];

export const formatDate = (value) =>
  new Date(value).toLocaleString('en-IN', { day: 'numeric', month: 'short', hour: 'numeric', minute: '2-digit' });
