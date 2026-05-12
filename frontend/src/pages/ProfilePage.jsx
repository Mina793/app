import React from 'react';
import Profile from '../components/Profile';

const ProfilePage = ({ user }) => {
  return (
    <div className="profile-page">
      <h1>Your Profile</h1>
      <Profile user={user} />
    </div>
  );
};

export default ProfilePage;