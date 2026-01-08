import React, { useState } from 'react';
import { Users as UsersIcon, UserCheck, UserPlus, UserX, Search, Plus, Edit2, Trash2 } from 'lucide-react';
import StatCard from '../components/StatCard';
import CRUDModal from '../components/CRUDModal';

export default function Users({ users, setUsers }) {
  const [searchQuery, setSearchQuery] = useState('');
  const [modalOpen, setModalOpen] = useState(false);
  const [editMode, setEditMode] = useState(false);
  const [currentUser, setCurrentUser] = useState({ id: '', name: '', email: '', role: 'Customer', status: 'Active' });

  // Dynamic statistics calculations
  const totalUsers = users.length;
  const newUsersTodayCount = 243 + (users.length - 5); // Base mock + dynamic addition count
  const activeUsersCount = users.filter(u => u.status === 'Active').length;
  const activeRate = activeUsersCount / totalUsers;
  const activePercentText = `${(activeRate * 100).toFixed(0)}%`;

  // Search filter
  const filteredUsers = users.filter(u => 
    u.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
    u.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
    u.role.toLowerCase().includes(searchQuery.toLowerCase())
  );

  // Trigger Add Modal
  const handleAddClick = () => {
    setEditMode(false);
    setCurrentUser({ id: '', name: '', email: '', role: 'Customer', status: 'Active' });
    setModalOpen(true);
  };

  // Trigger Edit Modal
  const handleEditClick = (user) => {
    setEditMode(true);
    setCurrentUser({ ...user });
    setModalOpen(true);
  };

  // Delete User
  const handleDeleteClick = (id) => {
    if (window.confirm('Are you sure you want to delete this user?')) {
      setUsers(users.filter(u => u.id !== id));
    }
  };

  // Toggle user status active/inactive on click
  const handleStatusToggle = (user) => {
    const nextStatus = user.status === 'Active' ? 'Inactive' : 'Active';
    setUsers(users.map(u => u.id === user.id ? { ...u, status: nextStatus } : u));
  };

  // Handle Form Change
  const handleFormChange = (e) => {
    const { name, value } = e.target;
    setCurrentUser(prev => ({ ...prev, [name]: value }));
  };

  // Handle Form Submit
  const handleFormSubmit = (e) => {
    e.preventDefault();
    if (!currentUser.name || !currentUser.email) return;

    if (editMode) {
      // Update
      setUsers(users.map(u => u.id === currentUser.id ? { ...currentUser } : u));
    } else {
      // Create
      const newUser = {
        id: Date.now().toString(),
        name: currentUser.name,
        email: currentUser.email,
        role: currentUser.role,
        status: currentUser.status
      };
      setUsers([newUser, ...users]);
    }
    setModalOpen(false);
  };

  return (
    <div className="page-container">
      {/* KPI stats */}
      <div className="kpi-grid">
        <StatCard title="Total Users" value={totalUsers.toLocaleString()} change={15.4} isPositive={true} icon={UsersIcon} changeText="registered accounts" />
        <StatCard title="New Today" value={newUsersTodayCount} change={24.3} isPositive={true} icon={UserPlus} changeText="registrations today" />
        <StatCard title="Active Users" value={activeUsersCount.toLocaleString()} change={8.7} isPositive={true} icon={UserCheck} changeText={`active rate: ${activePercentText}`} />
        <StatCard title="Churn Rate" value="2.4%" change={-0.5} isPositive={false} icon={UserX} changeText="unsubscriptions" />
      </div>

      {/* Users List Table Card */}
      <div className="table-card">
        <div className="table-header-bar">
          <h3 className="table-title">Users</h3>
          <div className="table-actions">
            <div className="search-input-wrapper">
              <Search size={16} />
              <input 
                type="text" 
                placeholder="Search users..." 
                className="search-input"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
            <button className="btn-primary" onClick={handleAddClick}>
              <Plus size={16} />
              <span>Add User</span>
            </button>
          </div>
        </div>

        <div className="table-responsive">
          <table className="custom-table">
            <thead>
              <tr>
                <th>Name</th>
                <th>Email</th>
                <th>Role</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredUsers.length === 0 ? (
                <tr>
                  <td colSpan="5" style={{ textAlign: 'center', color: 'var(--text-secondary)', padding: '30px' }}>
                    No users found matching query.
                  </td>
                </tr>
              ) : (
                filteredUsers.map((user) => {
                  const initial = user.name ? user.name.charAt(0) : '?';
                  // Unique avatar background color based on name length
                  const hue = (user.name.length * 40) % 360;
                  const avatarBg = `hsl(${hue}, 70%, 45%)`;

                  return (
                    <tr key={user.id}>
                      <td>
                        <div className="user-cell">
                          <div className="user-avatar-initial" style={{ backgroundColor: avatarBg }}>
                            {initial}
                          </div>
                          <div>
                            <div style={{ fontWeight: 600 }}>{user.name}</div>
                          </div>
                        </div>
                      </td>
                      <td style={{ color: 'var(--text-secondary)' }}>{user.email}</td>
                      <td>
                        <span className={`badge-role ${user.role.toLowerCase()}`}>
                          {user.role}
                        </span>
                      </td>
                      <td>
                        <button 
                          className={`badge ${user.status.toLowerCase()}`}
                          onClick={() => handleStatusToggle(user)}
                          style={{ background: 'none', cursor: 'pointer', outline: 'none' }}
                          title="Click to toggle status"
                        >
                          {user.status}
                        </button>
                      </td>
                      <td>
                        <div className="action-btn-group">
                          <button 
                            className="action-btn edit" 
                            onClick={() => handleEditClick(user)}
                            aria-label={`Edit ${user.name}`}
                          >
                            <Edit2 size={15} />
                          </button>
                          <button 
                            className="action-btn delete" 
                            onClick={() => handleDeleteClick(user.id)}
                            aria-label={`Delete ${user.name}`}
                          >
                            <Trash2 size={15} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Add/Edit Modal */}
      <CRUDModal 
        isOpen={modalOpen} 
        title={editMode ? 'Edit User' : 'Add New User'} 
        onClose={() => setModalOpen(false)}
      >
        <form onSubmit={handleFormSubmit}>
          <div className="form-group">
            <label className="form-label">Full Name</label>
            <input 
              type="text" 
              name="name" 
              className="form-input" 
              required
              placeholder="e.g. John Doe"
              value={currentUser.name}
              onChange={handleFormChange}
            />
          </div>

          <div className="form-group">
            <label className="form-label">Email Address</label>
            <input 
              type="email" 
              name="email" 
              className="form-input" 
              required
              placeholder="john@example.com"
              value={currentUser.email}
              onChange={handleFormChange}
            />
          </div>

          <div className="form-group" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
            <div>
              <label className="form-label">Role</label>
              <select 
                name="role" 
                className="custom-select" 
                style={{ width: '100%', padding: '12px' }}
                value={currentUser.role}
                onChange={handleFormChange}
              >
                <option value="Customer">Customer</option>
                <option value="Admin">Admin</option>
                <option value="Moderator">Moderator</option>
              </select>
            </div>
            <div>
              <label className="form-label">Status</label>
              <select 
                name="status" 
                className="custom-select" 
                style={{ width: '100%', padding: '12px' }}
                value={currentUser.status}
                onChange={handleFormChange}
              >
                <option value="Active">Active</option>
                <option value="Inactive">Inactive</option>
              </select>
            </div>
          </div>

          <div className="form-actions">
            <button type="button" className="btn-secondary" onClick={() => setModalOpen(false)}>Cancel</button>
            <button type="submit" className="btn-primary">{editMode ? 'Save Changes' : 'Create User'}</button>
          </div>
        </form>
      </CRUDModal>
    </div>
  );
}
