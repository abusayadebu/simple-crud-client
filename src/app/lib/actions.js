import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";


// post or insert user action
export const createUser = async(FormData) => {
    'use server';

    const newUser = Object.fromEntries(FormData.entries())
    console.log('new user data', newUser);

    const res = await fetch('http://localhost:5000/users', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(newUser)
    });
    const data = await res.json();
    console.log('data after post', data);

    if(data.insertedId){
        revalidatePath('/users')
    }

    return data;
}

// update User
export const updateUser = async (userId, FormData)=> {
    'use server'
    const updatedUser = Object.fromEntries(FormData.entries())

    const res = await fetch(`http://localhost:5000/users/${userId}`, {
        method: 'PATCH',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(updatedUser)
    });
    const data = await res.json();
    console.log('after update data', data);

    if(data.modifiedCount > 0){
        revalidatePath('/users');
        redirect('/users')
    }

}





// delete action
export const deleteUser = async(userId) => {
    'use server';

    const res = await fetch(`http://localhost:5000/users/${userId}`, {
        method: 'DELETE'
    })
    const data = await res.json();
    console.log('after delete', data);

    if(data.deletedCount > 0){
        revalidatePath('/users')
    }
    // revalidate data
    return data; 
}