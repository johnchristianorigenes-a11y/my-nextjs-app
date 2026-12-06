
export default function ProfilePage() {
  return (
    <main className="page-container">
      <h1>My Profile</h1>

      <img
        src="/profile.png"
        alt="John Christian Origenes"
        style={{
          width: "150px",
          height: "150px",
          objectFit: "cover",
          borderRadius: "50%"
        }}
      />

      <h2>John Christian Origenes</h2>
      <p>BSIT Student</p>
      <p>Holy Cross of Davao College</p>

      <a href="/">Back to Home</a>
    </main>
  );
}
