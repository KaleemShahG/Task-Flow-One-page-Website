export default function Navbar() {
  return (
    <nav style={styles.navbar}>
      <div style={styles.center}>
        <h1 style={styles.logo}>TaskFlow</h1>
        <h2 style={styles.subtitle}>
          TaskFlow helps you organize work, collaborate with your team, and boost productivity with ease.
        </h2>
      </div>
      <a href="#get-started" style={styles.btn}>Get Started</a>
    </nav>
  );
}

const styles = {
  navbar: {
    display: "flex",
    justifyContent: "center",
    alignItems: "flex-start",
    flexDirection: "column",
    padding: "60px 24px 40px 24px", // Padding zyada ki
    background: "#01184bff",
    color: "#fff",
    position: "flex",
    top: 0,
    left: 0,
    right: 0,
    zIndex: 50,
    width: "100%",
  },
  center: {
    width: "100%",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: "20px",
  },
  logo: {
    fontSize: "40px",
    fontWeight: 800,
    letterSpacing: "2px",
    marginBottom: "10px",
    fontFamily: "Segoe UI, Arial, sans-serif",
  },
  subtitle: {
    fontSize: "20px",
    fontWeight: 500,
    color: "#60a5fa",
    textAlign: "center",
    fontFamily: "Segoe UI, Arial, sans-serif",
    maxWidth: "600px",
    marginBottom: "0",
  },
  btn: {
    background: "#2563eb",
    color: "#fff",
    padding: "12px 24px",
    borderRadius: "8px",
    textDecoration: "none",
    fontWeight: 600,
    fontSize: "18px",
    alignSelf: "center",
    marginTop: "20px",
  },
};
