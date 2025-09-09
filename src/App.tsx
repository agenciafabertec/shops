import { useState } from "react";
import shopLogo from "./assets/SHOP.png";
import Navbar from "./components/Navbar";

interface FormData {
  name: string;
  email: string;
  phone: string;
}

// Base da API via env (dev: http://127.0.0.1:8000 | prod: Render)
const API_BASE = import.meta.env.VITE_API_BASE_URL || "https://shops-backend-4od5.onrender.com";

export default function App() {
  const [form, setForm] = useState<FormData>({ name: "", email: "", phone: "" });
  const [submitting, setSubmitting] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (submitting) return;
    setSubmitting(true);

    try {
      const res = await fetch(`${API_BASE}/api/submit/`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const json = await res.json().catch(() => ({}));

      if (!res.ok || json.ok !== true) {
        throw new Error(json.error || "Falha ao enviar");
      }

      alert("Dados enviados! Em breve você receberá um e-mail.");
      setForm({ name: "", email: "", phone: "" });
    } catch (_err) {
      // Opcional: fallback para localStorage
      const previous = JSON.parse(localStorage.getItem("formSubmissions") || "[]");
      localStorage.setItem("formSubmissions", JSON.stringify([...previous, form]));
      alert("Sem conexão com o servidor. Salvamos localmente por enquanto.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <>
      <Navbar />
      <div className="pt-24 min-h-screen flex items-center justify-center bg-gray-100 p-4">
        <div className="bg-white w-full max-w-sm rounded-lg shadow-md p-6 border-t-4 border-red-500">
          <div className="flex justify-center mb-4">
            <img src={shopLogo} alt="Logo Shop" className="h-20 sm:h-48 md:h-60 object-contain" />
          </div>

          <h1 className="text-2xl font-semibold text-center mb-6">Verificar Minha Encomenda</h1>

          <form onSubmit={handleSubmit} className="space-y-4">
            <input
              type="text" name="name" placeholder="Nome completo" value={form.name}
              onChange={handleChange} required
              className="w-full border border-gray-300 rounded px-4 py-2 focus:outline-none focus:ring-2 focus:ring-red-500"
            />
            <input
              type="email" name="email" placeholder="Email" value={form.email}
              onChange={handleChange} required
              className="w-full border border-gray-300 rounded px-4 py-2 focus:outline-none focus:ring-2 focus:ring-red-500"
            />
            <input
              type="tel" name="phone" placeholder="Telefone" value={form.phone}
              onChange={handleChange} required
              className="w-full border border-gray-300 rounded px-4 py-2 focus:outline-none focus:ring-2 focus:ring-red-500"
            />

            <button
              type="submit" disabled={submitting}
              className={`w-full text-white font-bold py-2 rounded transition ${
                submitting ? "bg-red-300 cursor-not-allowed" : "bg-red-500 hover:bg-red-600"
              }`}
            >
              {submitting ? "ENVIANDO..." : "BUSCAR"}
            </button>
          </form>

          <p className="text-xs text-center mt-4 text-gray-600">
            Ao se inscrever, você concorda com os nossos{" "}
            <span className="text-red-600 font-medium cursor-pointer hover:underline">Termos de serviço</span> &{" "}
            <span className="text-red-600 font-medium cursor-pointer hover:underline">Política de privacidade</span>
          </p>

          <p className="text-center text-sm mt-4 text-gray-600">
            Já tem uma conta?{" "}
            <span className="text-red-600 font-semibold cursor-pointer hover:underline">Entrar</span>
          </p>
        </div>
      </div>
    </>
  );
}
