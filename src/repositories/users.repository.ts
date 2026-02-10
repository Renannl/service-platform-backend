type User = {
    id: string;
    name: string;
    email: string;
    password: string;
};

const users: User[] = []

function findByEmail(email: string){
    return users.find(user => user.email === email);
}

function create(user: User){
    users.push(user);
    return user;
}

export default {findByEmail, create}