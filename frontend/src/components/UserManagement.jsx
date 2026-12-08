
import { useEffect, useState } from 'react'
import API from '../services/api'

function UserManagement({ currentUser }) {
    const [users, setUsers] = useState([])
    const [loading, setLoading] = useState(true)
    const [updatingId, setUpdatingId] = useState(null)
    const [error, setError] = useState('')
    const [message, setMessage] = useState('')

    const fetchUsers = async () => {
        try {
            setError('')
            const response = await API.get('/users/')
            setUsers(response.data)
        } catch (err) {
            setError(err.response?.data?.detail || 'Unable to load users')
        } finally {
            setLoading(false)
        }
    }

    useEffect(() => {
        fetchUsers()
    }, [])

    const handleRoleChange = async (user) => {
        const newRole = user.role === 'admin' ? 'member' : 'admin'

        const confirmed = window.confirm(
            `Are you sure you want to change ${user.name}'s role to ${newRole}?`
        )

        if (!confirmed) return

        try {
            setUpdatingId(user.id)
            setError('')
            setMessage('')

            const response = await API.patch(`/users/${user.id}/role`, {
                role: newRole
            })

            setUsers(previousUsers =>
                previousUsers.map(item =>
                    item.id === user.id ? response.data : item
                )
            )

            setMessage(`${user.name}'s role updated to ${newRole}.`)
        } catch (err) {
            setError(err.response?.data?.detail || 'Unable to update user role')
        } finally {
            setUpdatingId(null)
        }
    }

    if (loading) {
        return <div className="user-management-page">Loading users...</div>
    }

    return (
        <div className="user-management-page">
            <div className="page-heading">
                <h1>User Management</h1>
                <p>View users and manage their administrative access.</p>
            </div>

            <div className="user-management-summary">
                <div className="user-summary-card">
                    <h3>Total Users</h3>
                    <h2>{users.length}</h2>
                </div>

                <div className="user-summary-card">
                    <h3>Administrators</h3>
                    <h2>{users.filter(user => user.role === 'admin').length}</h2>
                </div>

                <div className="user-summary-card">
                    <h3>Members</h3>
                    <h2>{users.filter(user => user.role === 'member').length}</h2>
                </div>
            </div>

            {error && <p className="user-error">{error}</p>}
            {message && <p className="user-success">{message}</p>}

            <div className="user-table-container">
                <h2>Registered Users</h2>

                {users.length === 0 ? (
                    <p>No users found.</p>
                ) : (
                    <table className="user-table">
                        <thead>
                            <tr>
                                <th>ID</th>
                                <th>Name</th>
                                <th>Email</th>
                                <th>Role</th>
                                <th>Action</th>
                            </tr>
                        </thead>

                        <tbody>
                            {users.map(user => (
                                <tr key={user.id}>
                                    <td>{user.id}</td>
                                    <td>{user.name}</td>
                                    <td>{user.email}</td>
                                    <td>
                                        <span className={`user-role ${user.role}`}>
                                            {user.role}
                                        </span>
                                    </td>
                                    <td>
                                        {user.id === currentUser.id ? (
                                            <span className="current-user-label">
                                                Your account
                                            </span>
                                        ) : (
                                            <button
                                                className={user.role === 'admin'
                                                    ? 'remove-admin-btn'
                                                    : 'make-admin-btn'}
                                                onClick={() => handleRoleChange(user)}
                                                disabled={updatingId === user.id}
                                            >
                                                {updatingId === user.id
                                                    ? 'Updating...'
                                                    : user.role === 'admin'
                                                        ? 'Remove Admin'
                                                        : 'Make Admin'}
                                            </button>
                                        )}
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                )}
            </div>
        </div>
    )
}

export default UserManagement
