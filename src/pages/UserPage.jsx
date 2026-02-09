function UserPage() {
  const user = JSON.parse(localStorage.getItem("user"));

  return (
    <div className="container page-container">
      <div className="card card-shadow p-4">
        <h3>Welcome, {user.name} 👋</h3>
        <p>Email: {user.email}</p>

        
      </div>
    </div>
  );
}

export default UserPage;
