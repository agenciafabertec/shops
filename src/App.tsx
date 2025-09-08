import { useState } from "react";
import shopLogo from "./assets/SHOP.png";
import Navbar from "./components/Navbar";

interface FormData {
  name: string;
  email: string;
  phone: string;
}

export default function App() {
  const [form, setForm] = useState<FormData>({
    name: "",
    email: "",
    phone: "",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const previous = JSON.parse(localStorage.getItem("formSubmissions") || "[]");
    localStorage.setItem("formSubmissions", JSON.stringify([...previous, form]));

    alert("Dados encontrados em breve enviaremos um email para você!");
    setForm({ name: "", email: "", phone: "" });
  };

  return (
    <>
      <Navbar />
      <div className="pt-24 min-h-screen flex items-center justify-center bg-gray-100 p-4">
        <div className="bg-white w-full max-w-sm rounded-lg shadow-md p-6 border-t-4 border-red-500">
          
          {/* LOGO */}
          <div className="flex justify-center mb-4">
            <img
              src={shopLogo}
              alt="Logo Shop"
              className="h-20 sm:h-48 md:h-60 object-contain"
            />
          </div>

          {/* TÍTULO */}
          <h1 className="text-2xl font-semibold text-center mb-6">
            Verificar Minha Encomenda
          </h1>

          {/* FORMULÁRIO */}
          <form onSubmit={handleSubmit} className="space-y-4">
            <input
              type="text"
              name="name"
              placeholder="Nome completo"
              value={form.name}
              onChange={handleChange}
              required
              className="w-full border border-gray-300 rounded px-4 py-2 focus:outline-none focus:ring-2 focus:ring-red-500"
            />
            <input
              type="email"
              name="email"
              placeholder="Email"
              value={form.email}
              onChange={handleChange}
              required
              className="w-full border border-gray-300 rounded px-4 py-2 focus:outline-none focus:ring-2 focus:ring-red-500"
            />
            <input
              type="tel"
              name="phone"
              placeholder="Telefone"
              value={form.phone}
              onChange={handleChange}
              required
              className="w-full border border-gray-300 rounded px-4 py-2 focus:outline-none focus:ring-2 focus:ring-red-500"
            />

            <button
              type="submit"
              className="w-full bg-red-500 hover:bg-red-600 text-white font-bold py-2 rounded transition"
            >
              BUSCAR
            </button>
          </form>

          {/* TERMOS */}
          <p className="text-xs text-center mt-4 text-gray-600">
            Ao se inscrever, você concorda com os nossos{" "}
            <span className="text-red-600 font-medium cursor-pointer hover:underline">
              Termos de serviço
            </span>{" "}
            &{" "}
            <span className="text-red-600 font-medium cursor-pointer hover:underline">
              Política de privacidade
            </span>
          </p>

          <p className="text-center text-sm mt-4 text-gray-600">
            Já tem uma conta?{" "}
            <span className="text-red-600 font-semibold cursor-pointer hover:underline">
              Entrar
            </span>
          </p>
        </div>
      </div>
    </>
  );
}
