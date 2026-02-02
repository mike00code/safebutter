import React, { useEffect, useState } from "react";
import { account, databases } from "../lib/appwrite";
import conf from "../conf/conf";
import { FaCheck } from "react-icons/fa";

const UserModal = ({ onClose }) => {
  const [authUser, setAuthUser] = useState(null);
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [profileUpdate, setProfileUpdate] = useState(null);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [oldPassword, setOldPassword] = useState("");

  const handleUpdateName = async (e) => {
    e.preventDefault();
    try {
      const user = await account.get();
      await account.updateName(name);
      await databases.updateDocument(
        conf.appwriteDatabaseId,
        conf.appwriteUsersId,
        user.$id,
        { username: name },
      );
      alert("Name updated successfully!");
    } catch (error) {
      console.error("Failed to update name", error);
      alert("Failed to update name");
    }
  };
  const handleUpdateEmail = async (e) => {
    e.preventDefault();
    try {
      const user = await account.get();
      await account.updateEmail(email, oldPassword);
      await databases.updateDocument(
        conf.appwriteDatabaseId,
        conf.appwriteUsersId,
        user.$id,
        { email },
      );
      alert("Email updated successfully!");
    } catch (error) {
      console.error("Failed to update email", error);
      alert("Failed to update email. Check your password.");
    }
  };
  const handleUpdatePassword = async (e) => {
    e.preventDefault();
    try {
      await account.updatePassword(password, oldPassword);
      alert("Password updated successfully!");
    } catch (error) {
      console.error("Failed to update password", error);
      alert("Failed to update password. Check your old password.");
    }
  };

  useEffect(() => {
    const loadUser = async () => {
      try {
        const user = await account.get();
        const profileDoc = await databases.getDocument(
          conf.appwriteDatabaseId,
          conf.appwriteUsersId,
          user.$id,
        );

        setAuthUser(user);
        setProfile(profileDoc);
        setName(user.username);
        setEmail(user.email);
      } catch (err) {
        console.error("Failed to load user", err);
      } finally {
        setLoading(false);
      }
    };

    loadUser();
  }, []);

  if (loading) return null; // or spinner

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-xl p-6 w-full max-w-lg text-gray-900 dark:text-white ">
        <h2 className="text-2xl font-bold mb-4 text-center">User Profile</h2>

        <div className="mb-4 p-3 text-center">
          <p>
            <span className="font-semibold">Name:</span> {authUser.name}
          </p>
          <p>
            <span className="font-semibold">Email:</span> {authUser.email}
          </p>
          <p>
            <span className="font-semibold">Number of notes:</span>{" "}
            {profile.noteCount}
          </p>

        </div>
          <button
            onClick={()=>setProfileUpdate(!profileUpdate)}
            className="px-2 py-1 bg-gray-200 dark:bg-gray-600 rounded-md mb-3"
          >
            Update Profile
          </button>
        {profileUpdate && (
          <div className="space-y-6">
            <form onSubmit={handleUpdateName}>
              <label className="block font-semibold">Update Name</label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full px-3 py-2 mt-1 text-gray-800 dark:text-gray-200 bg-gray-200 dark:bg-gray-700 rounded-md"
              />
              <button
                type="submit"
                className="mt-2 px-1 py-1 bg-blue-600 text-white rounded-md hover:bg-blue-800"
              >
                  <FaCheck size={12} />
              </button>
            </form>

            <form onSubmit={handleUpdateEmail}>
              <label className="block font-semibold">Update Email</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-3 py-2 mt-1 text-gray-800 dark:text-gray-200 bg-gray-200 dark:bg-gray-700 rounded-md"
              />
              <input
                type="password"
                placeholder="Current Password"
                value={oldPassword}
                onChange={(e) => setOldPassword(e.target.value)}
                className="w-full px-3 py-2 mt-1 text-gray-800 dark:text-gray-200 bg-gray-200 dark:bg-gray-700 rounded-md"
              />
              <button
                type="submit"
                className="mt-2 px-1 py-1 bg-blue-600 text-white rounded-md hover:bg-blue-800"
              >
                  <FaCheck size={12} />
              </button>
            </form>

            <form onSubmit={handleUpdatePassword} >
              <label className="block font-semibold">Update Password</label>
              <input
                type="password"
                placeholder="New Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full px-3 py-2 mt-1 text-gray-800 dark:text-gray-200 bg-gray-200 dark:bg-gray-700 rounded-md"
              />
              <input
                type="password"
                placeholder="Current Password"
                value={oldPassword}
                onChange={(e) => setOldPassword(e.target.value)}
                className="w-full px-3 py-2 mt-1 text-gray-800 dark:text-gray-200 bg-gray-200 dark:bg-gray-700 rounded-md"
              />
              <button
                type="submit"
                className="mt-2 px-1 py-1 bg-blue-600 text-white rounded-md hover:bg-blue-800"
              >
                  <FaCheck size={12} />
              </button>
            </form>
          </div>
        )}

        <div className="flex justify-end mt-6">
          <button
            onClick={onClose}
            className="px-4 py-2 bg-gray-200 dark:bg-gray-600 rounded-md"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
};

export default UserModal;
