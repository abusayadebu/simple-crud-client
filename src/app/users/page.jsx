import React from 'react';
import { getUsers } from '../lib/data';
import UsersTable from '../components/UsersTable';
import { createUser, deleteUser } from '../lib/actions';
import AddUserModal from '../components/AddUserModal';

const UsersPage = async() => {
    const users = await getUsers();
    return (
        <div className='w-11/12 mx-auto mt-6'>
            <div className='flex justify-between items-center mb-4'>
                <h2>User Management: {users.length}</h2>
                <AddUserModal createUserAction={createUser}></AddUserModal>
            </div>

            <UsersTable users={users} deleteUserAction={deleteUser}></UsersTable>
        </div>
    );
};

export default UsersPage;