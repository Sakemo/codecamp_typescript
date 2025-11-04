let nextUserId = 0;
type User = {
  id?: number;
  username: string;
  role: "member" | "contributor" | "admin";
};
type PartialUser = Partial<User>;

const users: User[] = [
  { id: nextUserId++, username: "jonh_doe", role: "member" },
  { id: nextUserId++, username: "jane_smith", role: "contributor" },
  { id: nextUserId++, username: "alice_jones", role: "admin" },
  { id: nextUserId++, username: "charlie_brown", role: "member" },
];

function updateUser(id: number, updates: PartialUser): User | undefined {
    const selectedUser: User | undefined = users.find(user => user.id === id);
    if (!selectedUser){
        console.error(`${selectedUser} not found`)
        return;
    }
    Object.assign(selectedUser, updates);
    return users[id];
}


function addNewUser(newUser: Omit<User, "id">): User {
    let newUserObject: User = {
        id: nextUserId++,
        ...newUser
    }
    users.push(newUserObject);
    return newUserObject;
}

addNewUser({ username: "joe_schmoe", role: "member" })
console.log(users)