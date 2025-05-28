import { useEffect, useState } from "react";

function ConfirmAccount() {
  const [message, setMessage] = useState("Validation en cours...");
  const [error, setError] = useState(false);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const token = params.get("token");

    if (!token) {
      setMessage("Token de confirmation manquant.");
      setError(true);
      return;
    }

    // Appel à l'API pour confirmer le compte
    fetch(`http://localhost:8080/api/auth/confirm?token=${token}`)
      .then(async (response) => {
        if (response.ok) {
          const text = await response.text();
          setMessage(text);
        } else {
          const text = await response.text();
          setMessage(text || "Token invalide ou expiré.");
          setError(true);
        }
      })
      .catch(() => {
        setMessage("Erreur réseau lors de la confirmation.");
        setError(true);
      });
  }, []);

  return (
    <div>
      <h2>Confirmation de compte</h2>
      <p style={{ color: error ? "red" : "green" }}>{message}</p>
    </div>
  );
}

export default ConfirmAccount;
