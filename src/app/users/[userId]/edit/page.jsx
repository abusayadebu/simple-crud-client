import { updateUser } from '@/app/lib/actions';
import { getUserById } from '@/app/lib/data';
import { Button, Input, Label, TextField } from '@heroui/react';
import React from 'react';

const EditPage = async ({ params }) => {
    const { userId } = await params;
    const user = await getUserById(userId);
    console.log('editing user', user);

    const updateUserWrapper = async(FormData)=> {
        'use server'
        return updateUser(userId, FormData)
    }
    return (
        <div className='mt-6'>
            <h2 className='text-center mb-4 text-xl font-medium'>Edit User: {user?.name}</h2>
            <div className='w-1/2 mx-auto'>
                <form action={updateUserWrapper} className="flex flex-col gap-4">
                    <TextField className="w-full" name="name" type="text" defaultValue={user?.name}>
                        <Label>Name</Label>
                        <Input placeholder="Enter your name" />
                    </TextField>
                    <TextField className="w-full" name="email" type="email" defaultValue={user?.email}>
                        <Label>Email</Label>
                        <Input placeholder="Enter your email" />
                    </TextField>
                    <TextField className="w-full" name="role" type="text" defaultValue={user?.role}>
                        <Label>Role</Label>
                        <Input placeholder="Enter your Role" />
                    </TextField>

                    <div>
                        <Button slot="close" variant="secondary">
                            Cancel
                        </Button>
                        <Button type="submit" slot="close">Update User</Button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default EditPage;