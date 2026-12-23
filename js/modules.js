// Stable IDs and copy keys only. Each future module owns its own records/view.
export const modules = [
  { id: 'home', key: 'home', icon: 'home' },
  { id: 'tasks', key: 'tasks', icon: 'tasks', items: 3 },
  { id: 'focus', key: 'focus', icon: 'focus', items: 3 },
  { id: 'wishlist', key: 'wishlist', icon: 'wishlist', items: 3 },
  { id: 'bucket-list', key: 'bucketList', icon: 'bucket', items: 3 },
  { id: 'prayer', key: 'prayer', icon: 'prayer', items: 0 },
  { id: 'motivation', key: 'motivation', icon: 'motivation', items: 2 },
];

export function findModule(id) { return modules.find(module => module.id === id); }
