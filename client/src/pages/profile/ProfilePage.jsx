import React, { useEffect, useState } from 'react';
import classes from './ProfilePage.module.css';

const ProfilePage = () => {
  const [user, setUser] = useState(null);
  const [bio, setBio] = useState('');
  const [profileImage, setProfileImage] = useState(null);
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const storedUser = localStorage.getItem('user');
    if (storedUser) {
      const parsedUser = JSON.parse(storedUser);
      setUser(parsedUser);
      setBio(parsedUser.bio || '');
    }
  }, []);

  const handleFileChange = (e) => {
    setProfileImage(e.target.files[0]);
  };

  const handleBioChange = (e) => {
    setBio(e.target.value);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage('');

    try {
      const data = new FormData();
      data.append('bio', bio);
      if (profileImage) data.append('profilePhoto', profileImage);

      const token = localStorage.getItem('token');
      if (!token) throw new Error('Unauthorized: Please login first.');

      const res = await fetch('http://localhost:2025/api/users/profile', {
        method: 'PATCH',
        headers: {
          Authorization: `Bearer ${token}`,
        },
        body: data,
      });

      let result;
      try {
        result = await res.json();
      } catch {
        throw new Error('Server response is not valid JSON');
      }

      if (!res.ok) throw new Error(result.message || `HTTP error! status: ${res.status}`);

      setMessage('✅ Profile updated successfully!');
      // Update local storage
      localStorage.setItem('user', JSON.stringify(result.user));
      setUser(result.user);
    } catch (err) {
      setMessage('❌ ' + err.message);
    } finally {
      setLoading(false);
    }
  };

  if (!user) return <p className={classes.loading}>Loading profile...</p>;

  return (
    <div className={classes.container}>
      <h1>{user.fullName}'s Profile</h1>
      <img
        src={user.profilePhoto}
        alt={`${user.fullName}'s profile`}
        className={classes.profileImage}
      />

      <form onSubmit={handleSubmit} className={classes.form}>
        <div className={classes.formGroup}>
          <label>Update Bio:</label>
          <textarea
            value={bio}
            onChange={handleBioChange}
            placeholder="Write something about yourself..."
            className={classes.textarea}
          />
        </div>

        <div className={classes.formGroup}>
          <label>Upload Profile Picture:</label>
          <input type="file" accept="image/*" onChange={handleFileChange} />
        </div>

        <button type="submit" className={classes.button} disabled={loading}>
          {loading ? 'Updating...' : 'Update Profile'}
        </button>
      </form>

      {message && <p className={classes.message}>{message}</p>}
    </div>
  );
};

export default ProfilePage;
