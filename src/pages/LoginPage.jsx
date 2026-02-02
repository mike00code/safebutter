
import React, { useState } from "react";
import { account, databases } from "../lib/appwrite";
import conf from "../conf/conf";
import { ID } from "appwrite";

// const DATABASE_ID = "YOUR_DATABASE_ID";
// const USERS_COLLECTION_ID = "YOUR_USERS_COLLECTION_ID";

const LoginPage = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [username, setUsername] = useState("");
  const [isRegistering, setIsRegistering] = useState(false);

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      await account.createEmailPasswordSession(email, password);
      window.location.href = "/";
    } catch (error) {
      console.error(error);
      alert("Login failed");
    }
  };

  const handleRegister = async (e) => {
  e.preventDefault();

  try {
    // 1️⃣ Create auth user
    const user = await account.create(
      ID.unique(),
      email,
      password,
      username
    );

    // 2️⃣ Create session
    await account.createEmailPasswordSession(email, password);

    // 3️⃣ Create user profile (same ID as auth user)
    await databases.createDocument(
      conf.appwriteDatabaseId,
      conf.appwriteUsersId,
      user.$id, // 👈 important
      {
        username: username,
        email: email,
        noteCount: 0
      }
    );

    // 4️⃣ Redirect
    window.location.href = "/";
  } catch (error) {
    console.error("Registration failed", error);
    alert(error.message || "Registration failed");
  }
};


  return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="w-full max-w-md p-8 space-y-6 bg-white rounded-lg shadow text-gray-700">
        <h2 className="text-2xl font-bold text-center">
          {isRegistering ? "Create an Account" : "Login"}
        </h2>

        <form
          onSubmit={isRegistering ? handleRegister : handleLogin}
          className="space-y-4"
        >
          {isRegistering && (
            <input
              placeholder="Username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              required
              className="w-full px-3 py-2 border rounded"
            />
          )}

          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            className="w-full px-3 py-2 border rounded"
          />

          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            className="w-full px-3 py-2 border rounded"
          />

          <button className="w-full py-2 bg-blue-600 text-white rounded">
            {isRegistering ? "Register" : "Login"}
          </button>
        </form>

        <button
          onClick={() => setIsRegistering(!isRegistering)}
          className="text-sm text-blue-500 w-full text-center"
        >
          {isRegistering ? "Already have an account? Login" : "New here? Register"}
        </button>
      </div>
    </div>
  );
};

export default LoginPage;


// import React, { useState } from "react";
// import { account } from "../lib/appwrite";

// const LoginPage = () => {
//   const [email, setEmail] = useState("");
//   const [password, setPassword] = useState("");
//   const [username, setUserName] = useState('');
//   const [isRegistering, setIsRegistering] = useState(false);

//   const handleLogin = async (e) => {
//     e.preventDefault();
//     try {
//       await account.createEmailPasswordSession(email, password);
//       window.location.href = "/";
//     } catch (error) {
//       alert("Login failed", error);
//     }
//   };

//   const handleRegister = async (e) => {
//     e.preventDefault();
//     try {
//       await account.create('unique()', email, password, username);
//       await handleLogin(e);
//     } catch (error) {
//       console.error('Registration failed', error);
//     }
//     console.alert('Registration Not supported, Login');
//     window.location.href = "/login";
//   };

//   return (
//     <div className="min-h-screen bg-gray-100 dark:bg-gray-900 text-gray-900 dark:text-white flex items-center justify-center ">
//       <div className="w-full max-w-md p-24 space-y-8 bg-white dark:bg-gray-800 rounded-lg shadow-lg">
//         <h2 className="text-2xl font-bold text-center">
//           {isRegistering ? "Create an Account" : "Login to SafeFlow"}
//         </h2>
//         <form
//           onSubmit={isRegistering ? handleRegister : handleLogin}
//           className="space-y-6"
//         >
//           {isRegistering && (
//             <div>
//               <label htmlFor="name" className="text-sm font-medium">Name</label>
//               <input
//                 id="name"
//                 type="text"
//                 value={username}
//                 onChange={(e) => setUserName(e.target.value)}
//                 className="w-full px-3 py-1 mt-1 text-gray-800 dark:text-gray-200 bg-gray-200 dark:bg-gray-700 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
//                 required
//               />
//             </div>
//           )}

//           {isRegistering ? (
//             <div className="text-center py-6">
//               New signups are not available
//             </div>
//           ) : (
//             <>
//               <div>
//                 <label htmlFor="email" className="text-sm font-medium py-8">
//                   Email
//                 </label>
//                 <input
//                   id="email"
//                   type="email"
//                   value={email}
//                   onChange={(e) => setEmail(e.target.value)}
//                   className="w-full px-3 py-1 mt-1 text-gray-800 dark:text-gray-200 bg-gray-200 dark:bg-gray-700 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
//                   required
//                 />
//               </div>
//               <div>
//                 <label htmlFor="password" className="text-sm font-medium">
//                   Password
//                 </label>
//                 <input
//                   id="password"
//                   type="password"
//                   value={password}
//                   onChange={(e) => setPassword(e.target.value)}
//                   className="w-full px-3 py-1 mt-1 text-gray-800 dark:text-gray-200 bg-gray-200 dark:bg-gray-700 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
//                   required
//                 />
//               </div>
//             </>
//           )}

//           <button
//             type="submit"
//             className="w-full py-3 font-semibold text-white bg-blue-600 rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
//           >
//             {isRegistering ? "Register" : "Login"}
//           </button>
//         </form>
//         <p className="text-sm text-center">
//           {isRegistering
//             ? "Already have an account?"
//             : "Don't have an account?"}{" "}
//           <button
//             onClick={() => setIsRegistering(!isRegistering)}
//             className="font-medium text-blue-500 dark:text-blue-400 "
//           >
//             {isRegistering ? "Login" : "Register"}
//           </button>
//         </p>
//       </div>
//     </div>
//   );
// };

// export default LoginPage;
