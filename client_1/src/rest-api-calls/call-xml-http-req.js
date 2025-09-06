import React, { useEffect, useState } from 'react';

const UsersTableXML = () => {
    const [users, setUsers] = useState([]);
    const [error, setError] = useState('');

    useEffect(() => {
        const xhr = new XMLHttpRequest();
        xhr.open('GET', 'https://jsonplaceholder.typicode.com/users');
        xhr.responseType = 'json';

        xhr.onload = () => {
            if (xhr.status === 200) {
                setUsers(xhr.response);
            } else {
                setError(`Error: ${xhr.status} ${xhr.statusText}`);
            }
        };

        xhr.onerror = () => {
            setError('Network error occurred.');
        };

        xhr.send();
    }, []);

    if (error) {
        return <div>{error}</div>;
    }

    return (
        <table border="1" cellPadding="5">
            <thead>
                <tr>
                    <th>ID</th>
                    <th>Name</th>
                    <th>Username</th>
                    <th>Email</th>
                </tr>
            </thead>
            <tbody>
                {users.map(user => (
                    <tr key={user.id}>
                        <td>{user.id}</td>
                        <td>{user.name}</td>
                        <td>{user.username}</td>
                        <td>{user.email}</td>
                    </tr>
                ))}
            </tbody>
        </table>
    );
};

export default UsersTableXML;