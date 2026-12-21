const HomePage = async () => {
  "use cache";
  const res = await fetch("http://localhost:3000/api/hello");
  const data = await res.json();

  if (!res.ok || !data.success) {
    return (
      <main>
        <h1>Users</h1>
        <p>Failed to load users.</p>
      </main>
    );
  }

  return (
    <main>
      <h1>Users</h1>
      <p>Total users: {data.total}</p>
      <ul>
        {data.data.map(
          (user: { id: number; name: string; email: string; age: number }) => (
            <li key={user.id}>
              <h2>{user.name}</h2>
              <p>{user.email}</p>
              <p>Age: {user.age}</p>
            </li>
          ),
        )}
      </ul>
    </main>
  );
};
export default HomePage;
