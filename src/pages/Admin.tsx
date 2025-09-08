import { useEffect, useState } from "react";

interface FormData {
  name: string;
  email: string;
  phone: string;
}

export default function Admin() {
  const [submissions, setSubmissions] = useState<FormData[]>([]);

  useEffect(() => {
    const data = localStorage.getItem("formSubmissions");
    if (data) {
      setSubmissions(JSON.parse(data));
    }
  }, []);

  return (
    <div className="min-h-screen p-6 bg-gray-100">
      <h2 className="text-3xl font-bold mb-6">Painel Administrativo</h2>
      {submissions.length === 0 ? (
        <p>Nenhum dado enviado ainda.</p>
      ) : (
        <table className="w-full bg-white shadow rounded overflow-hidden">
          <thead className="bg-gray-200">
            <tr>
              <th className="text-left p-3">Nome</th>
              <th className="text-left p-3">Email</th>
              <th className="text-left p-3">Telefone</th>
            </tr>
          </thead>
          <tbody>
            {submissions.map((s, idx) => (
              <tr key={idx} className="border-t">
                <td className="p-3">{s.name}</td>
                <td className="p-3">{s.email}</td>
                <td className="p-3">{s.phone}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}
