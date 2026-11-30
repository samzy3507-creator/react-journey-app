function StatusBadge({ isActive }) {
  return (
    <p className={isActive ? "status-active" : "status-inactive"}>
      {isActive ? "Active" : "Inactive"}
    </p>
  );
}

export default StatusBadge;
