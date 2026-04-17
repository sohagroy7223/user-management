// import { use, useState } from "react";

// const Users = ({ userPromise }) => {
//   const inisilageuser = use(userPromise);
//   const [users, setUsers] = useState(inisilageuser);

//   const handelAddUser = (e) => {
//     e.preventDefault();
//     const name = e.target.name.value;
//     const email = e.target.email.value;
//     // console.log(name, email);
//     const newUser = { name, email };

//     // send data to the server

//     fetch("http://localhost:3000/users", {
//       method: "POST",
//       headers: {
//         "content-type": "application/json",
//       },
//       body: JSON.stringify(newUser),
//     })
//       .then((res) => res.json())
//       .then((data) => {
//         console.log("after post", data);
//         const newUsers = [...users, data];
//         setUsers(newUsers);
//         e.target.reset();
//       });
//   };

//   return (
//     <div>
//       <h3>add user</h3>
//       <form onSubmit={handelAddUser}>
//         <input type="text" name="name" />
//         <br />
//         <input type="email" name="email" />
//         <br />
//         <button>add user</button>
//         <br />
//       </form>

//       <div>
//         {users.map((user) => (
//           <p key={user.id}>
//             {user.name}, email: {user.email}
//           </p>
//         ))}
//       </div>
//     </div>
//   );
// };

// export default Users;
