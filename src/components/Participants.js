function Participants() {
  const data = JSON.parse(localStorage.getItem("participants")) || [];

  return (
    <div className="card">
      <h2>Registered Participants</h2>

      <table>
        <thead>
          <tr>
            <th>Name</th>
            <th>Age</th>
            <th>Gender</th>
            <th>Camp</th>
          </tr>
        </thead>
        <tbody>
          {data.map((p, i) => (
            <tr key={i}>
              <td>{p.name}</td>
              <td>{p.age}</td>
              <td>{p.gender}</td>
              <td>{p.camp}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default Participants;
